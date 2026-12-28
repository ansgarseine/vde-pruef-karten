import { cards, phases } from './cards.js';
import { guideChapters } from './leitfaden.js';

const STORAGE_KEY = 'pruefkarten-progress-v1';
const THEME_KEY = 'pruefkarten-theme-v1';
const phaseClass = { G: 'foundation', B: 'inspect', E: 'test', M: 'measure', P: 'protocol' };
const cardById = new Map(cards.map((card) => [card.id, card]));
const elements = {
  grid: document.querySelector('#card-grid'),
  search: document.querySelector('#search-input'),
  filters: document.querySelector('#phase-filters'),
  status: document.querySelector('#status-filter'),
  empty: document.querySelector('#empty-state'),
  resultCount: document.querySelector('#results-count'),
  progressLabel: document.querySelector('#progress-label'),
  progressPercent: document.querySelector('#progress-percent'),
  progressBar: document.querySelector('#progress-bar'),
  dialog: document.querySelector('#card-dialog'),
  quiz: document.querySelector('#quiz-panel'),
  assistant: document.querySelector('#assistant-content'),
  guideNav: document.querySelector('#guide-chapter-nav'),
  guide: document.querySelector('#guide-content')
};

function loadProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return new Set(Array.isArray(stored) ? stored.filter((id) => cardById.has(id)) : []);
  } catch {
    return new Set();
  }
}

const learned = loadProgress();
let activePhase = 'all';
let activeCard = null;
let quizIndex = 0;
let quizScore = 0;
let quizAnswer = null;

const ASSISTANT_STORAGE_KEY = 'pruefkarten-assistant-v1';
const assistantPhases = [
  ['setup', 'Anlage'],
  ['dead', 'Spannungsfrei'],
  ['test', 'Erproben'],
  ['live', 'Unter Spannung'],
  ['report', 'Protokoll']
];
const currentOptions = [6, 10, 13, 16, 20, 25, 32, 40, 50, 63];

function createAssistantCircuit(number) {
  return {
    id: `c-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    room: '', number: String(number), curve: 'B', current: '16', line: '', rcd: 'yes',
    rpe: '', riso: '', rcdTest: '', phaseSequence: '', zs: '', tripTime: '',
    residualCurrent: '', touchVoltage: '', assessment: 'open'
  };
}

function newAssistantState() {
  return {
    phase: 'setup', activeCircuit: 0,
    meta: { client: '', object: '', inspector: '', date: new Date().toLocaleDateString('sv-SE'), system: 'TN-C-S', meter: '' },
    inspectionComplete: false,
    circuits: [createAssistantCircuit(1)]
  };
}

function loadAssistantState() {
  try {
    const saved = JSON.parse(localStorage.getItem(ASSISTANT_STORAGE_KEY) || 'null');
    if (saved && typeof saved === 'object' && saved.meta && Array.isArray(saved.circuits)) {
      const fresh = newAssistantState();
      return {
        ...fresh,
        ...saved,
        phase: assistantPhases.some(([key]) => key === saved.phase) ? saved.phase : 'setup',
        meta: { ...fresh.meta, ...saved.meta },
        circuits: saved.circuits.map((circuit, index) => ({ ...createAssistantCircuit(index + 1), ...circuit })),
        inspectionComplete: Boolean(saved.inspectionComplete)
      };
    }
  } catch {}
  return newAssistantState();
}

let assistantState = loadAssistantState();

function saveAssistantState() {
  try { localStorage.setItem(ASSISTANT_STORAGE_KEY, JSON.stringify(assistantState)); } catch {}
}

function parseAssistantNumber(value) {
  const normalized = String(value ?? '').trim().replace(',', '.');
  if (!normalized) return Number.NaN;
  return Number(normalized);
}

function formatAssistantNumber(value, digits = 2) {
  return Number.isFinite(value) ? new Intl.NumberFormat('de-DE', { maximumFractionDigits: digits }).format(value) : '–';
}

function calculateCircuitZs(circuit) {
  const factor = { B: 5, C: 10, D: 20 }[circuit.curve] || 5;
  const ratedCurrent = Number(circuit.current) || 16;
  const tripCurrent = factor * ratedCurrent;
  const theoretical = 230 / tripCurrent;
  const allowed = theoretical * 2 / 3;
  const measured = parseAssistantNumber(circuit.zs);
  const status = !Number.isFinite(measured) || measured <= 0 ? 'open' : measured <= allowed ? 'pass' : measured <= theoretical ? 'warn' : 'fail';
  return { factor, ratedCurrent, tripCurrent, theoretical, allowed, measured, faultCurrent: measured > 0 ? 230 / measured : Number.NaN, status };
}

function circuitAssessment(circuit) {
  const zs = calculateCircuitZs(circuit);
  const insulation = parseAssistantNumber(circuit.riso);
  if (circuit.assessment === 'defect' || zs.status === 'fail' || (Number.isFinite(insulation) && insulation < 1)) return { text: 'Mangel', className: 'defect' };
  if (zs.status === 'warn') return { text: 'Grenzbereich', className: 'warn' };
  if (circuit.assessment === 'pass') return { text: 'Bestanden', className: 'pass' };
  return { text: 'Offen', className: 'open' };
}

function assistantCircuitName(circuit) {
  const room = circuit.room.trim() || 'Raum nicht benannt';
  return `${room} · Stromkreis ${circuit.number || '–'}`;
}

function assistantPhaseNavigation() {
  return `<div class="assistant-overview" aria-label="Prüfablauf">${assistantPhases.map(([key, label], index) => `<button class="assistant-step-chip" type="button" data-assistant-phase="${key}" ${assistantState.phase === key ? 'aria-current="step"' : ''}><span>${String(index + 1).padStart(2, '0')}</span>${label}</button>`).join('')}</div>`;
}

function assistantField(label, name, value, type = 'text', options = null, wide = false) {
  const wideClass = wide ? ' wide' : '';
  if (options) {
    return `<label class="assistant-field${wideClass}">${label}<select data-meta="${name}">${options.map(([option, text]) => `<option value="${escapeHtml(option)}" ${String(value) === String(option) ? 'selected' : ''}>${escapeHtml(text)}</option>`).join('')}</select></label>`;
  }
  const inputType = type === 'date' ? 'date' : 'text';
  return `<label class="assistant-field${wideClass}">${label}<input type="${inputType}" data-meta="${name}" value="${escapeHtml(value)}" ${type === 'date' ? '' : 'autocomplete="off"'}></label>`;
}

function renderCircuitSetup(circuit, index) {
  const status = circuitAssessment(circuit);
  return `<article class="assistant-circuit" data-circuit-card="${escapeHtml(circuit.id)}">
    <div class="assistant-circuit-top"><div><span class="card-id">STROMKREIS ${String(index + 1).padStart(2, '0')}</span><strong>${escapeHtml(assistantCircuitName(circuit))}</strong><div class="assistant-result ${status.className}">${status.text}</div></div><button class="secondary-button" type="button" data-assistant-action="remove-circuit" data-circuit-id="${escapeHtml(circuit.id)}" aria-label="${escapeHtml(assistantCircuitName(circuit))} entfernen">Entfernen</button></div>
    <div class="assistant-circuit-grid">
      <label class="assistant-field">Raumname<input data-circuit-field="room" data-circuit-id="${escapeHtml(circuit.id)}" value="${escapeHtml(circuit.room)}" placeholder="z. B. Küche" autocomplete="off"></label>
      <label class="assistant-field">Stromkreis-Nr.<input data-circuit-field="number" data-circuit-id="${escapeHtml(circuit.id)}" value="${escapeHtml(circuit.number)}" inputmode="numeric" autocomplete="off"></label>
      <label class="assistant-field">LS-Charakteristik<select data-circuit-field="curve" data-circuit-id="${escapeHtml(circuit.id)}">${['B', 'C', 'D'].map((curve) => `<option ${circuit.curve === curve ? 'selected' : ''}>${curve}</option>`).join('')}</select></label>
      <label class="assistant-field">Nennstrom In<select data-circuit-field="current" data-circuit-id="${escapeHtml(circuit.id)}">${currentOptions.map((value) => `<option value="${value}" ${Number(circuit.current) === value ? 'selected' : ''}>${value} A</option>`).join('')}</select></label>
      <label class="assistant-field wide">Leitung / Querschnitt<input data-circuit-field="line" data-circuit-id="${escapeHtml(circuit.id)}" value="${escapeHtml(circuit.line)}" placeholder="z. B. NYM-J 3 × 2,5 mm²" autocomplete="off"></label>
      <label class="assistant-field">RCD vorhanden<select data-circuit-field="rcd" data-circuit-id="${escapeHtml(circuit.id)}"><option value="yes" ${circuit.rcd === 'yes' ? 'selected' : ''}>Ja</option><option value="no" ${circuit.rcd === 'no' ? 'selected' : ''}>Nein</option></select></label>
      <label class="assistant-field">Abschlussbewertung<select class="assistant-status-select" data-circuit-field="assessment" data-circuit-id="${escapeHtml(circuit.id)}"><option value="open" ${circuit.assessment === 'open' ? 'selected' : ''}>Noch offen</option><option value="pass" ${circuit.assessment === 'pass' ? 'selected' : ''}>Bestanden</option><option value="defect" ${circuit.assessment === 'defect' ? 'selected' : ''}>Mangel</option></select></label>
    </div>
  </article>`;
}

function renderAssistantSetup() {
  const meta = assistantState.meta;
  return `<section class="assistant-section">
    <div class="assistant-section-heading"><div><h2>Anlage und Auftrag</h2><p>Angaben und Messwerte werden automatisch auf diesem Gerät gespeichert.</p></div><button class="secondary-button" type="button" data-assistant-action="reset">Neue Prüfung starten / Zurücksetzen</button></div>
    <div class="assistant-meta-grid">
      ${assistantField('Auftraggeber', 'client', meta.client)}
      ${assistantField('Prüfer / Elektrofachkraft', 'inspector', meta.inspector)}
      ${assistantField('Objekt / Adresse', 'object', meta.object, 'text', null, true)}
      ${assistantField('Prüfdatum', 'date', meta.date, 'date')}
      ${assistantField('Netzsystem', 'system', meta.system, 'select', [['TN-C-S', 'TN-C-S'], ['TN-S', 'TN-S'], ['TT', 'TT']])}
      ${assistantField('Messgerät / Geräte-ID', 'meter', meta.meter)}
    </div>
  </section>
  <section class="assistant-section">
    <div class="assistant-section-heading"><div><h2>Räume und Stromkreise</h2><p>${assistantState.circuits.length} ${assistantState.circuits.length === 1 ? 'Stromkreis angelegt' : 'Stromkreise angelegt'}</p></div><button class="secondary-button" type="button" data-assistant-action="add-circuit">+ Raum / Stromkreis hinzufügen</button></div>
    <div class="assistant-circuits">${assistantState.circuits.length ? assistantState.circuits.map(renderCircuitSetup).join('') : '<p class="empty-state">Noch keine Stromkreise angelegt.</p>'}</div>
    <div class="assistant-actions"><button class="primary-button" type="button" data-assistant-action="start" ${assistantState.circuits.length ? '' : 'disabled'}>Mess-Assistent starten</button></div>
  </section>
  <p class="assistant-disclaimer">Bewertungen unterstützen die Dokumentation, ersetzen aber nicht die fachliche Beurteilung der vollständigen Anlage nach aktueller Normausgabe.</p>`;
}

function currentAssistantCircuit() {
  return assistantState.circuits[assistantState.activeCircuit] || assistantState.circuits[0];
}

function assistantCircuitNavigator() {
  const circuit = currentAssistantCircuit();
  const index = assistantState.activeCircuit;
  const label = circuit ? assistantCircuitName(circuit) : 'Kein Stromkreis angelegt';
  const prevDisabled = index <= 0 ? 'disabled' : '';
  const next = index < assistantState.circuits.length - 1
    ? `<button class="primary-button" type="button" data-assistant-action="next-circuit">Nächster Stromkreis</button>`
    : `<button class="primary-button" type="button" data-assistant-action="next-phase">${assistantState.phase === 'live' ? 'Zum Prüfprotokoll' : 'Nächste Prüfphase'}</button>`;
  return `<div class="assistant-circuit-progress"><span>${escapeHtml(label)}</span><span>${index + 1} / ${assistantState.circuits.length}</span></div>
    <div class="assistant-actions"><button class="secondary-button" type="button" data-assistant-action="previous-circuit" ${prevDisabled}>Vorheriger Stromkreis</button>${next}</div>`;
}

function assistantMeasurementField(label, field, value, unit, circuit, hint) {
  return `<label class="assistant-field"><span>${label} · ${unit}</span><input type="text" inputmode="decimal" autocomplete="off" placeholder="Messwert" data-circuit-field="${field}" data-circuit-id="${escapeHtml(circuit.id)}" value="${escapeHtml(value)}"><small>${hint}</small></label>`;
}

function renderAssistantDeadPhase(circuit) {
  return `<section class="assistant-section">
    <div class="assistant-section-heading"><div><h2>Phase 1 · Spannungsfrei messen</h2><p>Erst Besichtigung, dann Schutzleiter- und Isolationsmessung.</p></div></div>
    <label class="assistant-check"><input type="checkbox" data-assistant-check="inspection" ${assistantState.inspectionComplete ? 'checked' : ''}><span>Besichtigen abgeschlossen und dokumentiert</span></label>
    <aside class="assistant-help assistant-warning"><strong>Sicher arbeiten</strong>Freischalten, gegen Wiedereinschalten sichern und Spannungsfreiheit allpolig feststellen. Erden und kurzschließen, soweit erforderlich; benachbarte aktive Teile sichern.</aside>
    <div class="assistant-circuit-progress"><span>${escapeHtml(assistantCircuitName(circuit))}</span><span>${assistantState.activeCircuit + 1} / ${assistantState.circuits.length}</span></div>
    <div class="assistant-measurements">
      ${assistantMeasurementField('Schutzleiterwiderstand RPE', 'rpe', circuit.rpe, 'Ω', circuit, 'Zwischen PE-Bezugspunkt und geprüftem Kontakt; Messleitungen nullen.')}
      ${assistantMeasurementField('Isolationswiderstand RISO', 'riso', circuit.riso, 'MΩ', circuit, 'Übliche Stromkreise: 500 V DC, mindestens 1,0 MΩ; Ausnahmen prüfen.')}
    </div>
    <aside class="assistant-help"><strong>Kurzhilfe · Wo anklemmen?</strong>RPE niederohmig vom PE-/HES-Bezug zum entferntesten Schutzkontakt bzw. Gehäuse messen. Für RISO den freigeschalteten, vorbereiteten Stromkreis nach gewähltem Prüfverfahren messen; empfindliche Elektronik/SPD vorher berücksichtigen. RPE hat keinen pauschalen Ω-Grenzwert: Leitungslänge, Querschnitt und Messaufbau bewerten.</aside>
    ${assistantCircuitNavigator()}
  </section>`;
}

function renderAssistantTestPhase(circuit) {
  const rcdOptions = circuit.rcd === 'yes'
    ? [['', 'Bitte auswählen'], ['ok', 'Prüftaste löst aus'], ['fail', 'Prüftaste löst nicht aus']]
    : [['na', 'Kein RCD vorhanden']];
  return `<section class="assistant-section">
    <div class="assistant-section-heading"><div><h2>Phase 2 · Einschalten und Erproben</h2><p>Erst nach Abschluss der spannungsfreien Prüfungen und sicherem Arbeitsbereich.</p></div></div>
    <aside class="assistant-help assistant-warning"><strong>Sicher einschalten</strong>Werkzeuge und Personen aus dem Gefahrenbereich, Abdeckungen montieren und vor dem Zuschalten warnen. Bei Auffälligkeit sofort freischalten.</aside>
    <div class="assistant-circuit-progress"><span>${escapeHtml(assistantCircuitName(circuit))}</span><span>${assistantState.activeCircuit + 1} / ${assistantState.circuits.length}</span></div>
    <div class="assistant-meta-grid">
      <label class="assistant-field">RCD-Prüftaste<select data-circuit-field="rcdTest" data-circuit-id="${escapeHtml(circuit.id)}">${rcdOptions.map(([value, label]) => `<option value="${value}" ${circuit.rcdTest === value ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
      <label class="assistant-field">Drehfeld<select data-circuit-field="phaseSequence" data-circuit-id="${escapeHtml(circuit.id)}"><option value="">Bitte auswählen</option><option value="right" ${circuit.phaseSequence === 'right' ? 'selected' : ''}>Rechtsdrehfeld</option><option value="left" ${circuit.phaseSequence === 'left' ? 'selected' : ''}>Linksdrehfeld</option><option value="na" ${circuit.phaseSequence === 'na' ? 'selected' : ''}>Nicht zutreffend</option></select></label>
    </div>
    <aside class="assistant-help"><strong>Kurzhilfe · Was ist damit geprüft?</strong>Die Prüftaste kontrolliert den internen Auslösemechanismus, ersetzt aber keine RCD-Messung. Drehfeld mit geeignetem Prüfgerät am Drehstromanschluss messen; Vorgabe des angeschlossenen Betriebsmittels beachten.</aside>
    ${assistantCircuitNavigator()}
  </section>`;
}

function renderAssistantLivePhase(circuit) {
  const result = calculateCircuitZs(circuit);
  const resultText = result.status === 'open' ? 'Zs eingeben' : result.status === 'pass' ? 'Bestanden · unter 2/3-Praxiswert' : result.status === 'warn' ? 'Grenzbereich · fachlich prüfen' : 'Über theoretischem Zs,max';
  const rcdFields = circuit.rcd === 'yes' ? `<div class="assistant-measurements">
    ${assistantMeasurementField('RCD-Auslösezeit tA', 'tripTime', circuit.tripTime, 'ms', circuit, 'Mit passender Prüfstromform und RCD-Typ erfassen.')}
    ${assistantMeasurementField('Auslösestrom IΔ', 'residualCurrent', circuit.residualCurrent, 'mA', circuit, 'Rampenmessung; Grenzbereich hängt vom RCD-Typ ab.')}
    ${assistantMeasurementField('Berührungsspannung UB', 'touchVoltage', circuit.touchVoltage, 'V', circuit, 'Zusammen mit Schutzmaßnahme und Einsatzort beurteilen.')}
  </div>` : '<p class="field-hint">Für diesen Stromkreis ist kein RCD eingetragen.</p>';
  return `<section class="assistant-section">
    <div class="assistant-section-heading"><div><h2>Phase 3 · Unter Spannung messen</h2><p>Abschaltbedingungen und RCD-Prüfung mit geeignetem Installationstester nachweisen.</p></div></div>
    <aside class="assistant-help assistant-warning"><strong>Gefahr · aktive Messung</strong>Nur mit passendem CAT-Messgerät und geeigneten Prüfspitzen. Bereich sichern, Messgerät prüfen und Herstelleranleitung befolgen.</aside>
    <div class="assistant-circuit-progress"><span>${escapeHtml(assistantCircuitName(circuit))}</span><span>${assistantState.activeCircuit + 1} / ${assistantState.circuits.length}</span></div>
    <div class="assistant-measurements">
      ${assistantMeasurementField('Schleifenimpedanz Zs', 'zs', circuit.zs, 'Ω', circuit, 'Am ungünstigsten Punkt des Stromkreises messen.')}
      <div><span class="field-hint">Ia = ${result.factor} × In = ${formatAssistantNumber(result.tripCurrent, 0)} A · Zs,max ${formatAssistantNumber(result.theoretical)} Ω · 2/3-Praxiswert ${formatAssistantNumber(result.allowed)} Ω</span><div class="assistant-result ${result.status}" data-assistant-live-result="${escapeHtml(circuit.id)}">${resultText}${result.measured > 0 ? ` · Ik ≈ ${formatAssistantNumber(result.faultCurrent)} A` : ''}</div></div>
    </div>
    <aside class="assistant-help"><strong>Kurzhilfe · Grenzwert und RCD</strong>Orientierungsrechnung mit 230 V gegen Erde. B/C/D-Faktoren 5/10/20; der 2/3-Faktor ist ein konservativer Praxiswert, kein universeller Normgrenzwert. TT-Systeme und RCD-Schutz gesondert bewerten. RCD-Zeit-/Stromwerte nach RCD-Typ, Prüfstromform, Norm und Hersteller beurteilen.</aside>
    ${rcdFields}
    <label class="assistant-field" style="margin-top:12px">Fachliche Gesamtbewertung des Stromkreises<select class="assistant-status-select" data-circuit-field="assessment" data-circuit-id="${escapeHtml(circuit.id)}"><option value="open" ${circuit.assessment === 'open' ? 'selected' : ''}>Noch offen / nicht bewertet</option><option value="pass" ${circuit.assessment === 'pass' ? 'selected' : ''}>Bestanden</option><option value="defect" ${circuit.assessment === 'defect' ? 'selected' : ''}>Mangel festgestellt</option></select><small>Die automatische Zs-/RISO-Warnung bleibt unabhängig von dieser Auswahl sichtbar.</small></label>
    ${assistantCircuitNavigator()}
  </section>`;
}

function renderAssistantReport() {
  const rows = assistantState.circuits.map((circuit) => {
    const zs = calculateCircuitZs(circuit);
    const status = circuitAssessment(circuit);
    const rcdLabel = circuit.rcd === 'yes' ? 'Ja' : 'Nein';
    const rcdTest = circuit.rcd === 'no' ? 'RCD n. v.' : circuit.rcdTest === 'ok' ? 'Taste i. O.' : circuit.rcdTest === 'fail' ? 'Taste Mangel' : 'Taste offen';
    const phase = circuit.phaseSequence === 'right' ? 'Drehfeld rechts' : circuit.phaseSequence === 'left' ? 'Drehfeld links' : circuit.phaseSequence === 'na' ? 'Drehfeld n. a.' : 'Drehfeld offen';
    return `<tr><td>${escapeHtml(circuit.number)}</td><td>${escapeHtml(circuit.room || '–')}</td><td>${escapeHtml(circuit.line || '–')}</td><td>${escapeHtml(`${circuit.curve}${circuit.current}`)}</td><td>${rcdLabel}</td><td>${escapeHtml(circuit.rpe || '–')}</td><td>${escapeHtml(circuit.riso || '–')}</td><td>${escapeHtml(circuit.zs || '–')}</td><td>${formatAssistantNumber(zs.faultCurrent)}</td><td>${escapeHtml(circuit.tripTime || '–')}</td><td>${escapeHtml(circuit.residualCurrent || '–')}</td><td>${escapeHtml(circuit.touchVoltage || '–')}</td><td>${escapeHtml(`${rcdTest} · ${phase}`)}</td><td><span class="assistant-result ${status.className}">${status.text}</span></td></tr>`;
  }).join('');
  const meta = assistantState.meta;
  return `<section class="assistant-section">
    <div class="assistant-section-heading"><div><h2>Prüfprotokoll</h2><p>${assistantState.circuits.length} Stromkreise · ${escapeHtml(meta.date || 'kein Datum')}</p></div><button class="secondary-button" type="button" data-assistant-action="back-live">Messwerte bearbeiten</button></div>
    <div class="assistant-meta-grid assistant-report-meta"><div><span class="card-id">AUFTRAGGEBER</span><strong>${escapeHtml(meta.client || '–')}</strong></div><div><span class="card-id">OBJEKT</span><strong>${escapeHtml(meta.object || '–')}</strong></div><div><span class="card-id">PRÜFER</span><strong>${escapeHtml(meta.inspector || '–')}</strong></div><div><span class="card-id">NETZSYSTEM / MESSGERÄT</span><strong>${escapeHtml(meta.system)} · ${escapeHtml(meta.meter || '–')}</strong></div><div><span class="card-id">BESICHTIGUNG</span><strong>${assistantState.inspectionComplete ? 'Abgeschlossen' : 'Noch offen'}</strong></div></div>
    <div class="assistant-table-wrap"><table class="assistant-table"><thead><tr><th>Nr.</th><th>Raum</th><th>Leitung</th><th>LS</th><th>RCD</th><th>RPE Ω</th><th>RISO MΩ</th><th>Zs Ω</th><th>Ik A</th><th>tA ms</th><th>IΔ mA</th><th>UB V</th><th>Erproben</th><th>Status</th></tr></thead><tbody>${rows || '<tr><td colspan="14">Keine Stromkreise angelegt.</td></tr>'}</tbody></table></div>
    <div class="assistant-signatures"><div class="assistant-signature">Ort, Datum</div><div class="assistant-signature">Unterschrift Prüfer / Elektrofachkraft</div></div>
    <p class="assistant-disclaimer">Dokumentationshilfe zur Erstprüfung nach DIN VDE 0100-600. Kein offizielles ZVEH-Formular und kein Ersatz für die fachliche Bewertung oder die aktuelle Normausgabe. Messwerte und Schutzmaßnahmen müssen vor Ort vollständig geprüft werden.</p>
    <button class="primary-button assistant-download" type="button" data-assistant-action="export-pdf">Prüfprotokoll als PDF herunterladen</button>
  </section>`;
}

function renderAssistant() {
  saveAssistantState();
  const circuit = currentAssistantCircuit();
  let content;
  if (assistantState.phase === 'setup') content = renderAssistantSetup();
  else if (!assistantState.circuits.length) content = `<section class="assistant-section"><p class="empty-state">Lege zuerst mindestens einen Stromkreis an.</p><button class="primary-button" type="button" data-assistant-phase="setup">Zur Anlage</button></section>`;
  else if (assistantState.phase === 'dead') content = renderAssistantDeadPhase(circuit);
  else if (assistantState.phase === 'test') content = renderAssistantTestPhase(circuit);
  else if (assistantState.phase === 'live') content = renderAssistantLivePhase(circuit);
  else content = renderAssistantReport();
  elements.assistant.innerHTML = `${assistantPhaseNavigation()}${content}`;
}

function updateAssistantFromField(event) {
  const target = event.target;
  if (target.dataset.meta) {
    assistantState.meta[target.dataset.meta] = target.value;
    saveAssistantState();
    return;
  }
  if (target.dataset.circuitField) {
    const circuit = assistantState.circuits.find((entry) => entry.id === target.dataset.circuitId);
    if (!circuit) return;
    circuit[target.dataset.circuitField] = target.value;
    saveAssistantState();
    if (['zs', 'riso', 'assessment'].includes(target.dataset.circuitField)) updateAssistantZsPreview(circuit.id);
    return;
  }
  if (target.dataset.assistantCheck === 'inspection') {
    assistantState.inspectionComplete = target.checked;
    saveAssistantState();
  }
}

function handleAssistantAction(event) {
  const phaseButton = event.target.closest('[data-assistant-phase]');
  if (phaseButton) {
    assistantState.phase = phaseButton.dataset.assistantPhase;
    assistantState.activeCircuit = Math.min(assistantState.activeCircuit, Math.max(assistantState.circuits.length - 1, 0));
    renderAssistant();
    return;
  }
  const button = event.target.closest('[data-assistant-action]');
  if (!button) return;
  const action = button.dataset.assistantAction;
  if (action === 'add-circuit') {
    assistantState.circuits.push(createAssistantCircuit(assistantState.circuits.length + 1));
  } else if (action === 'remove-circuit') {
    assistantState.circuits = assistantState.circuits.filter((circuit) => circuit.id !== button.dataset.circuitId);
    assistantState.activeCircuit = Math.min(assistantState.activeCircuit, Math.max(assistantState.circuits.length - 1, 0));
  } else if (action === 'reset') {
    if (!confirm('Alle Daten der aktuellen Prüfung auf diesem Gerät löschen und eine neue Prüfung starten?')) return;
    assistantState = newAssistantState();
  } else if (action === 'start') {
    if (!assistantState.circuits.length) return;
    assistantState.phase = 'dead';
    assistantState.activeCircuit = 0;
  } else if (action === 'next-circuit') {
    assistantState.activeCircuit = Math.min(assistantState.activeCircuit + 1, assistantState.circuits.length - 1);
  } else if (action === 'previous-circuit') {
    assistantState.activeCircuit = Math.max(assistantState.activeCircuit - 1, 0);
  } else if (action === 'next-phase') {
    if (assistantState.phase === 'dead' && !assistantState.inspectionComplete) {
      alert('Bitte zuerst die Besichtigung bestätigen.');
      return;
    }
    const index = assistantPhases.findIndex(([key]) => key === assistantState.phase);
    assistantState.phase = assistantPhases[Math.min(index + 1, assistantPhases.length - 1)][0];
    assistantState.activeCircuit = 0;
  } else if (action === 'back-live') {
    assistantState.phase = 'live';
    assistantState.activeCircuit = 0;
  } else if (action === 'export-pdf') {
    exportAssistantPdf();
    return;
  }
  renderAssistant();
}

function updateAssistantZsPreview(circuitId) {
  const circuit = assistantState.circuits.find((entry) => entry.id === circuitId);
  const card = elements.assistant.querySelector(`[data-circuit-card="${CSS.escape(circuitId)}"]`);
  if (!circuit) return;
  const status = circuitAssessment(circuit);
  if (card) {
    const badge = card.querySelector('.assistant-result');
    badge.className = `assistant-result ${status.className}`;
    badge.textContent = status.text;
  }
  const zs = calculateCircuitZs(circuit);
  const label = zs.status === 'open' ? 'Zs eingeben' : zs.status === 'pass' ? 'Bestanden · unter 2/3-Praxiswert' : zs.status === 'warn' ? 'Grenzbereich · fachlich prüfen' : 'Über theoretischem Zs,max';
  const liveBadge = elements.assistant.querySelector(`[data-assistant-live-result="${CSS.escape(circuitId)}"]`);
  if (liveBadge) {
    liveBadge.className = `assistant-result ${zs.status}`;
    liveBadge.textContent = `${label}${zs.measured > 0 ? ` · Ik ≈ ${formatAssistantNumber(zs.faultCurrent)} A` : ''}`;
  }
}

function exportAssistantPdf() {
  const JsPDF = window.jspdf?.jsPDF;
  if (!JsPDF) {
    alert('Der PDF-Export ist noch nicht geladen. Bitte einmal online öffnen, damit die PDF-Bibliotheken gespeichert werden, und erneut versuchen.');
    return;
  }
  const doc = new JsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  if (typeof doc.autoTable !== 'function') {
    alert('Die PDF-Tabellenfunktion ist nicht verfügbar. Bitte die App einmal online neu laden und erneut versuchen.');
    return;
  }
  const meta = assistantState.meta;
  doc.setFontSize(16);
  doc.text('Pruefprotokoll – Erstpruefung elektrischer Anlagen', 10, 14);
  doc.setFontSize(9);
  doc.text(`Pruefung nach DIN VDE 0100-600 · Datum: ${meta.date || '–'} · Netzsystem: ${meta.system || '–'}`, 10, 21);
  doc.text(`Auftraggeber: ${meta.client || '–'} · Objekt: ${meta.object || '–'}`, 10, 27);
  doc.text(`Pruefer: ${meta.inspector || '–'} · Messgeraet: ${meta.meter || '–'}`, 10, 33);
  doc.text(`Besichtigung: ${assistantState.inspectionComplete ? 'abgeschlossen' : 'offen'} · Stromkreise: ${assistantState.circuits.length}`, 10, 39);
  const body = assistantState.circuits.map((circuit) => {
    const zs = calculateCircuitZs(circuit);
    const rcdTest = circuit.rcd === 'no' ? 'RCD n. v.' : circuit.rcdTest === 'ok' ? 'Taste i. O.' : circuit.rcdTest === 'fail' ? 'Taste Mangel' : 'Taste offen';
    const phase = circuit.phaseSequence === 'right' ? 'Drehfeld rechts' : circuit.phaseSequence === 'left' ? 'Drehfeld links' : circuit.phaseSequence === 'na' ? 'Drehfeld n. a.' : 'Drehfeld offen';
    return [circuit.number || '–', circuit.room || '–', circuit.line || '–', `${circuit.curve}${circuit.current}`, circuit.rcd === 'yes' ? 'Ja' : 'Nein', circuit.rpe || '–', circuit.riso || '–', circuit.zs || '–', formatAssistantNumber(zs.faultCurrent), circuit.tripTime || '–', circuit.residualCurrent || '–', circuit.touchVoltage || '–', `${rcdTest} / ${phase}`, circuitAssessment(circuit).text];
  });
  doc.autoTable({
    startY: 44,
    head: [['Nr.', 'Raum', 'Leitung / Querschnitt', 'LS', 'RCD', 'RPE Ω', 'RISO MΩ', 'Zs Ω', 'Ik A', 'tA ms', 'IΔ mA', 'UB V', 'Erproben', 'Status']],
    body,
    theme: 'grid',
    margin: { left: 10, right: 10 },
    styles: { fontSize: 7, cellPadding: 1.5, overflow: 'linebreak' },
    headStyles: { fillColor: [31, 81, 71], textColor: 255 },
    didParseCell(data) {
      if (data.section === 'body' && data.column.index === 13) {
        const value = data.cell.raw;
        data.cell.styles.textColor = value === 'Mangel' ? [169, 54, 44] : value === 'Bestanden' ? [38, 116, 77] : value === 'Grenzbereich' ? [154, 106, 0] : [80, 90, 85];
      }
    }
  });
  let signatureY = (doc.lastAutoTable?.finalY || 38) + 14;
  if (signatureY > 174) {
    doc.addPage();
    signatureY = 35;
  }
  doc.setFontSize(9);
  doc.line(16, signatureY + 12, 90, signatureY + 12);
  doc.line(112, signatureY + 12, 202, signatureY + 12);
  doc.text('Ort, Datum', 16, signatureY + 17);
  doc.text('Unterschrift Pruefer / Elektrofachkraft', 112, signatureY + 17);
  const pageCount = doc.internal.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    doc.setFontSize(7);
    doc.text('Dokumentationshilfe – kein offizielles ZVEH-Formular; fachliche Bewertung und aktuelle Normausgabe beachten.', 10, 203);
    doc.text(`Seite ${page} / ${pageCount}`, 285, 203, { align: 'right' });
  }
  const safeName = (meta.object || 'Pruefung').normalize('NFKD').replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'Pruefung';
  doc.save(`Pruefprotokoll-${safeName}-${meta.date || 'ohne-Datum'}.pdf`);
  const downloadButton = elements.assistant.querySelector('[data-assistant-action="export-pdf"]');
  if (downloadButton) downloadButton.textContent = 'PDF-Export gestartet';
}

const quizQuestions = [
  ['M05', 'RISO zeigt 0,45 MΩ bei einer üblichen 230/400-V-Endstromkreisprüfung. Was ist der nächste Schritt?', ['Bestanden, da der Wert über 0,1 MΩ liegt.', 'Nicht bestanden: Stromkreis sicher freischalten, Ursache suchen und nach zulässiger Prüfspannung erneut messen.', 'Prüfspannung auf 1000 V erhöhen.'], 1, 'Für übliche Stromkreise bis 500 V gilt regelmäßig mindestens 1,0 MΩ bei 500 V DC. Betriebsmittel und Prüfbedingungen vor einer Wiederholungsmessung prüfen.'],
  ['M12', 'Ein C16-Leitungsschutzschalter hat Zs = 1,25 Ω. Besteht er nach der vereinfachten Praxisrechnung?', ['Ja, Zs,max beträgt 2,30 Ω.', 'Nein, der 2/3-Praxiswert beträgt rund 0,96 Ω; die vollständige Abschaltbedingung muss dennoch normgerecht bewertet werden.', 'Ja, weil der Ik über 100 A liegt.'], 1, 'Bei C16 ist Ia vereinfacht 10 × 16 A = 160 A. 230/160 = 1,44 Ω theoretisch; 2/3 davon sind etwa 0,96 Ω. Der Praxiswert ist eine Orientierung, keine pauschale Normregel.'],
  ['M15', 'Ein allgemeiner, nicht verzögerter RCD löst bei 1×IΔn nach 340 ms aus. Was bedeutet das?', ['Das ist immer in Ordnung.', 'Das liegt über dem häufig angesetzten 300-ms-Prüfwert; Typ, Prüfprofil und Herstellerangaben prüfen und Ergebnis bewerten.', 'RCDs müssen bei 1×IΔn exakt nach 40 ms auslösen.'], 1, 'Für viele nicht verzögerte RCD gelten bei 1×IΔn höchstens 300 ms. Selektive und besondere Typen können andere Kriterien haben.'],
  ['G02', 'Vor einer Messung am Verteiler: Der Hauptschalter steht auf AUS. Ist die Anlage damit sicher spannungsfrei?', ['Ja, AUS bedeutet immer spannungsfrei.', 'Nein. Gegen Wiedereinschalten sichern und allpolig mit geeignetem zweipoligem Spannungsprüfer feststellen.', 'Ja, wenn die Kontrollleuchte aus ist.'], 1, 'Die fünf Sicherheitsregeln verlangen das Feststellen der Spannungsfreiheit. Schalterstellung und Kontrollleuchten sind kein sicherer Nachweis.'],
  ['M14', 'Ein RCD löst bei der Prüfung mit 0,5×IΔn aus. Was ist zu tun?', ['Ergebnis als bestanden dokumentieren.', 'Prüfaufbau, RCD-Typ und Prüfstromform kontrollieren; bei bestätigtem Ergebnis RCD als auffällig bewerten.', 'Messung ignorieren, die Prüftaste genügt.'], 1, 'Bei vielen allgemeinen RCD darf 0,5×IΔn nicht zur Auslösung führen. Typ und Messprofil müssen passen.'],
  ['B09', 'An einer Wallbox ist ein RCD Typ A eingebaut. Welche Information fehlt für die Bewertung?', ['Die Farbe der Wallbox.', 'Ob eine geeignete 6-mA-DC-Fehlerstromerkennung integriert ist bzw. welcher RCD laut Hersteller gefordert wird.', 'Die Länge des Ladekabels.'], 1, 'Glatte Gleichfehlerströme können einen Typ-A-RCD beeinträchtigen. Herstelleranforderungen und integrierte DC-Erkennung sind zu prüfen.'],
  ['M01', 'Der RPE-Messwert schwankt stark, nachdem das Messgerät auf Null abgeglichen wurde. Was ist wahrscheinlich?', ['Ein sicherer Nachweis für einen Fehler im PE.', 'Schlechter Kontakt der Prüfspitze oder Bewegung an der Messstelle; Kontakt herstellen und Messung wiederholen.', 'RPE wird immer unter Spannung gemessen.'], 1, 'Kontakt- und Leitungswiderstände beeinflussen die Niederohmmessung. Nullabgleich und Prüfkontakt gehören zur Messqualität.'],
  ['M06', 'Ein angeschlossenes Steuergerät verträgt keine 500-V-Isolationsmessung. Wie gehst du vor?', ['Trotzdem mit 500 V messen.', 'Herstellerangabe beachten, Gerät abtrennen oder ein zulässiges alternatives Verfahren mit passender Prüfspannung anwenden.', 'PE für die Messung dauerhaft entfernen.'], 1, 'Empfindliche Elektronik kann beschädigt werden. Prüfspannung und Messkombination müssen norm- und herstellerkonform gewählt werden.'],
  ['E02', 'Die RCD-Prüftaste löst aus. Ist damit die Schutzmaßnahme vollständig nachgewiesen?', ['Ja, weitere Prüfung ist unnötig.', 'Nein. Die Prüftaste prüft den internen Mechanismus; Auslösezeit/-strom und Schutzmaßnahme sind separat zu prüfen.', 'Nur wenn der RCD Typ B ist.'], 1, 'Die Taste ersetzt keine Messung des RCD und keine Bewertung des Schutzwegs.'],
  ['G04', 'Im TN-C-Abschnitt ist der PEN unterbrochen oder locker. Warum ist das besonders kritisch?', ['Weil nur die Beleuchtung ausfallen kann.', 'Gehäuse können gefährliche Spannung annehmen; PEN niemals schalten oder absichern und Anlage fachgerecht beurteilen.', 'Weil dann der N automatisch geerdet wird.'], 1, 'Der PEN führt Schutz- und Betriebsstrom. Eine Unterbrechung kann lebensgefährliche Potentialverschiebungen verursachen.'],
  ['M17', 'Im TT-System gilt als Grundbeziehung für den RCD-Schutz:', ['RA × IΔn ≤ zulässige Berührungsspannung.', 'Zs muss immer kleiner als 0,1 Ω sein.', 'Ik = IΔn × 230 V.'], 0, 'Die Erdungsanlage ist zusammen mit dem RCD und der zulässigen Berührungsspannung zu bewerten; häufig gilt 50 V AC, Sonderbereiche können abweichen.'],
  ['M11', 'Dein Installationstester hat eine „No Trip“-Funktion. Was weist sie nach?', ['Die Auslösezeit des RCD.', 'Eine Zs-Messung mit reduzierter Wahrscheinlichkeit, den RCD auszulösen; die RCD-Prüfung bleibt separat.', 'Die Isolationsfestigkeit des RCD.'], 1, 'RCD-schonende Zs-Messung und RCD-Messung sind unterschiedliche Prüfungen.'],
  ['B06', 'Welche Aussage zur grün-gelben Ader ist richtig?', ['Sie darf bei Bedarf als Außenleiter verwendet werden.', 'Sie ist dem Schutzleiter vorbehalten; die Farbe beweist aber nicht, dass die Anlage spannungsfrei ist.', 'Sie ist immer der Neutralleiter.'], 1, 'Schutzleiter sind grün-gelb gekennzeichnet. Eine Leiterkennzeichnung ersetzt nie die Prüfung.'],
  ['M19', 'Ein Spannungsmessgerät zeigt 230 V zwischen L und N. Was ist dadurch noch nicht bewiesen?', ['Dass genau 230 V angezeigt werden.', 'Dass PE durchgängig ist, das Drehfeld stimmt und die Abschaltbedingungen erfüllt sind.', 'Dass zwischen L und N Spannung besteht.'], 1, 'Einzelne Spannungsmessungen ersetzen weder Schutzleiter-, RCD- noch Zs-Prüfung.'],
  ['E06', 'Bei einer Steckdose schaltet ein einpoliger Schalter den Neutralleiter statt des Außenleiters. Wie bewertest du das?', ['Korrekt, wenn die Lampe ausgeht.', 'Mangel: Die Schaltstelle muss den Außenleiter unterbrechen; Zuordnung und Polarität prüfen.', 'Unkritisch, wenn ein RCD vorhanden ist.'], 1, 'Die Funktion allein reicht nicht; die richtige Polarität und Leiterzuordnung sind zu prüfen.'],
  ['M03', 'Der Potentialausgleichsmesswert ist ungewöhnlich niedrig, obwohl ein Leiter lose aussieht. Was kann das erklären?', ['Messgeräte können keine niedrigen Werte anzeigen.', 'Parallele leitfähige Wege können den Messstrom führen und eine unterbrochene Einzelverbindung verdecken.', 'Ein niedriger Wert beweist immer korrekte Klemmung.'], 1, 'Parallelpfade berücksichtigen und Anschlussstellen besichtigen; ein einzelner Messwert kann irreführend sein.'],
  ['B14', 'Für PV-Anlage und Wallbox liegt nur ein alter Plan vor. Was ist der richtige nächste Schritt?', ['Nach Plan prüfen und Abweichungen ignorieren.', 'Tatsächlichen Aufbau, aktuelle Herstellerangaben und Schutzkonzept feststellen; Abweichungen dokumentieren.', 'Alle RCD durch Typ B ersetzen.'], 1, 'Besondere Anlagen benötigen eine Prüfung des realen Schutzkonzepts. Typwahl erfolgt nicht pauschal.'],
  ['P08', 'Bei der Prüfung fällt ein gefährlicher Mangel auf. Was gehört in den Abschluss?', ['Mangel nur mündlich nennen.', 'Ort, Risiko und betroffene Stromkreise dokumentieren, Maßnahme/Nachprüfung festhalten und keine unbedingte Freigabe erteilen.', 'Mangel als erledigt markieren, damit die Anlage genutzt werden kann.'], 1, 'Gefährliche Mängel müssen nachvollziehbar dokumentiert und vor Freigabe behoben bzw. fachlich bewertet werden.']
];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...learned])); } catch {}
}

function renderFilters() {
  const options = [{ key: 'all', name: 'Alle', count: cards.length }, ...phases.map((phase) => ({ ...phase, count: cards.filter((card) => card.phaseKey === phase.key).length }))];
  elements.filters.innerHTML = options.map((phase) => `<button class="filter-chip" type="button" data-phase="${phase.key}" aria-pressed="${activePhase === phase.key}">${phase.name}<span class="count">${phase.count}</span></button>`).join('');
}

function renderProgress() {
  const total = cards.length;
  const count = learned.size;
  const percent = Math.round((count / total) * 100);
  elements.progressLabel.textContent = `${count} von ${total} Karten gelernt`;
  elements.progressPercent.textContent = `${percent} %`;
  elements.progressBar.setAttribute('aria-valuenow', String(count));
  elements.progressBar.querySelector('span').style.width = `${percent}%`;
}

function renderCards() {
  const term = elements.search.value.trim().toLocaleLowerCase('de');
  const status = elements.status.value;
  const visible = cards.filter((card) => {
    const matchesPhase = activePhase === 'all' || card.phaseKey === activePhase;
    const matchesStatus = status === 'all' || (status === 'done' ? learned.has(card.id) : !learned.has(card.id));
    const searchable = [card.id, card.phase, card.title, card.summary, ...card.steps, card.limit, card.pitfall, card.protocolField].join(' ').toLocaleLowerCase('de');
    return matchesPhase && matchesStatus && (!term || searchable.includes(term));
  });
  elements.grid.innerHTML = visible.map((card) => `<button class="learning-card phase-${phaseClass[card.phaseKey]}${learned.has(card.id) ? ' is-done' : ''}" type="button" data-card-id="${card.id}" aria-label="${card.id}: ${escapeHtml(card.title)}${learned.has(card.id) ? ', gelernt' : ''}">
    <span class="card-meta"><span class="card-id">${card.id}</span><span class="phase-tag">${escapeHtml(card.phase)}</span></span>
    <strong>${escapeHtml(card.title)}</strong><span class="card-summary">${escapeHtml(card.summary)}</span>
  </button>`).join('');
  elements.empty.hidden = visible.length > 0;
  elements.resultCount.textContent = `${visible.length} ${visible.length === 1 ? 'Karte' : 'Karten'}`;
}

function openCard(cardId) {
  const card = cardById.get(cardId);
  if (!card) return;
  activeCard = card;
  const dialog = elements.dialog;
  dialog.className = `card-dialog phase-${phaseClass[card.phaseKey]}`;
  dialog.querySelector('#dialog-phase').textContent = `${card.id} · ${card.phase}`;
  dialog.querySelector('#dialog-title').textContent = card.title;
  dialog.querySelector('#dialog-summary').textContent = card.summary;
  dialog.querySelector('#dialog-steps').innerHTML = card.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('');
  dialog.querySelector('#dialog-limit').innerHTML = `<strong>Grenzwert / Prüfbezug</strong>${escapeHtml(card.limit)}`;
  dialog.querySelector('#dialog-pitfall').textContent = card.pitfall;
  dialog.querySelector('#dialog-protocol').textContent = card.protocolField;
  dialog.querySelector('#dialog-diagram').innerHTML = card.diagramSvg || '';
  const markButton = dialog.querySelector('#mark-card');
  markButton.textContent = learned.has(card.id) ? 'Als offen markieren' : 'Als gelernt/geprüft markieren';
  if (!dialog.open) dialog.showModal();
}

function updateMarkButton() {
  if (!activeCard) return;
  const markButton = elements.dialog.querySelector('#mark-card');
  const isDone = learned.has(activeCard.id);
  markButton.textContent = isDone ? 'Als offen markieren' : 'Als gelernt/geprüft markieren';
  saveProgress();
  renderProgress();
  renderCards();
}

function setView(viewName) {
  document.querySelectorAll('.view').forEach((view) => {
    const isActive = view.id === `view-${viewName}`;
    view.hidden = !isActive;
    view.classList.toggle('active', isActive);
  });
  document.querySelectorAll('.nav-item').forEach((button) => {
    const isActive = button.dataset.view === viewName;
    button.classList.toggle('active', isActive);
    if (isActive) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  if (viewName === 'quiz' && !elements.quiz.dataset.started) startQuiz();
  if (viewName === 'assistant') renderAssistant();
  if (viewName === 'guide') renderGuide();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderGuide() {
  elements.guideNav.innerHTML = guideChapters.map((chapter) => `<a href="#guide-chapter-${chapter.id}" class="guide-chapter-link">${chapter.number}. ${escapeHtml(chapter.shortTitle)}</a>`).join('');
  elements.guide.innerHTML = guideChapters.map((chapter) => `<article class="guide-chapter" id="guide-chapter-${chapter.id}">
    <header class="guide-chapter-header"><p class="eyebrow">${escapeHtml(chapter.norm)}</p><h2>${escapeHtml(chapter.title)}</h2><p>${escapeHtml(chapter.lead)}</p></header>
    <section class="guide-reading"><h3><span>01</span> Lesen</h3>${chapter.reading.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}</section>
    <section class="guide-seeing"><h3><span>02</span> Sehen</h3><figure class="guide-figure">${chapter.diagram}<figcaption>${escapeHtml(chapter.diagramCaption)}</figcaption></figure></section>
    <section class="guide-practice"><h3><span>03</span> Anwenden</h3><p>${escapeHtml(chapter.practice.context)}</p><div class="guide-calculation">${chapter.practice.calculation.map((line) => `<p>${escapeHtml(line)}</p>`).join('')}</div><p>${escapeHtml(chapter.practice.conclusion)}</p></section>
    <section class="guide-questions"><h3>Wiederholungsfragen</h3>${chapter.questions.map((item, index) => `<details class="guide-question"><summary>${index + 1}. ${escapeHtml(item.question)}</summary><div class="guide-answer"><p>${escapeHtml(item.answer)}</p><p class="guide-norm-reference"><strong>Normbezug:</strong> ${escapeHtml(item.norm)}</p></div></details>`).join('')}</section>
  </article>`).join('');
}

function updateCalculator() {
  const curve = document.querySelector('input[name="curve"]:checked').value;
  const factor = { B: 5, C: 10, D: 20 }[curve];
  const ratedCurrent = Number(document.querySelector('#rated-current').value);
  const measuredInput = document.querySelector('#measured-zs').value.trim().replace(',', '.');
  const measured = measuredInput ? Number(measuredInput) : Number.NaN;
  const tripCurrent = factor * ratedCurrent;
  const theoretical = 230 / tripCurrent;
  const allowed = theoretical * 2 / 3;
  const format = (value, maximumFractionDigits = 2) => new Intl.NumberFormat('de-DE', { maximumFractionDigits }).format(value);
  document.querySelector('#zs-allowed').innerHTML = `${format(allowed)} <small>Ω</small>`;
  document.querySelector('#zs-theoretical').textContent = `${format(theoretical)} Ω`;
  document.querySelector('#trip-current').textContent = `${format(tripCurrent)} A`;
  const status = document.querySelector('#result-status');
  status.className = 'result-status neutral';
  let message = 'Messwert eingeben';
  let faultCurrent = '– A';
  if (Number.isFinite(measured) && measured > 0) {
    faultCurrent = `${format(230 / measured)} A`;
    if (measured <= allowed) {
      status.classList.add('pass');
      message = 'Bestanden · unter Praxiswert';
    } else if (measured <= theoretical) {
      status.classList.add('warn');
      message = 'Grenzbereich · fachlich prüfen';
    } else {
      status.classList.add('fail');
      message = 'Nicht bestanden · über Theoriegrenze';
    }
  } else if (document.querySelector('#measured-zs').value) {
    message = 'Gültigen Wert größer 0 eingeben';
  }
  document.querySelector('#result-message').textContent = message;
  document.querySelector('#fault-current').textContent = faultCurrent;
}

function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizAnswer = null;
  elements.quiz.dataset.started = 'true';
  renderQuiz();
}

function renderQuiz() {
  if (quizIndex >= quizQuestions.length) {
    elements.quiz.innerHTML = `<div class="quiz-final"><p class="eyebrow">QUIZ BEENDET</p><strong>${quizScore} von ${quizQuestions.length} richtig</strong><p class="intro">${quizScore === quizQuestions.length ? 'Sicher durch die Prüfung.' : 'Geh die verknüpften Karten noch einmal durch und festige die Grundlagen.'}</p><div class="quiz-controls" style="justify-content:center"><button class="primary-button" type="button" data-quiz-restart>Quiz neu starten</button></div></div>`;
    return;
  }
  const [cardId, question, options, correctIndex, explanation] = quizQuestions[quizIndex];
  const card = cardById.get(cardId);
  const isAnswered = quizAnswer !== null;
  const isCorrect = quizAnswer === correctIndex;
  elements.quiz.innerHTML = `<div class="quiz-top"><span>FRAGE ${quizIndex + 1} / ${quizQuestions.length}</span><span>${quizScore} richtig</span></div>
    <div class="quiz-progress" aria-label="Quizfortschritt"><span style="width:${((quizIndex + 1) / quizQuestions.length) * 100}%"></span></div>
    <p class="quiz-question">${escapeHtml(question)}</p>
    <div class="answer-list">${options.map((option, index) => {
      const stateClass = !isAnswered ? '' : index === correctIndex ? ' correct' : index === quizAnswer ? ' incorrect' : '';
      return `<button class="answer-option${stateClass}" type="button" data-answer="${index}" ${isAnswered ? 'disabled' : ''}>${escapeHtml(option)}</button>`;
    }).join('')}</div>
    ${isAnswered ? `<div class="quiz-feedback"><strong>${isCorrect ? 'Richtig.' : 'Noch nicht.'} ${escapeHtml(card.id)} · ${escapeHtml(card.title)}</strong>${escapeHtml(explanation)}<div class="quiz-controls"><button class="text-button" type="button" data-open-related="${card.id}">Passende Lernkarte öffnen</button><button class="primary-button" type="button" data-quiz-next>${quizIndex === quizQuestions.length - 1 ? 'Ergebnis anzeigen' : 'Nächste Frage'}</button></div></div>` : ''}`;
}

elements.filters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-phase]');
  if (!button) return;
  activePhase = button.dataset.phase;
  renderFilters();
  renderCards();
});
elements.search.addEventListener('input', renderCards);
elements.status.addEventListener('change', renderCards);
elements.grid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-card-id]');
  if (button) openCard(button.dataset.cardId);
});
elements.dialog.querySelector('#dialog-close').addEventListener('click', () => elements.dialog.close());
elements.dialog.querySelector('#mark-card').addEventListener('click', () => {
  if (!activeCard) return;
  if (learned.has(activeCard.id)) learned.delete(activeCard.id);
  else learned.add(activeCard.id);
  updateMarkButton();
});
document.querySelectorAll('.nav-item').forEach((button) => button.addEventListener('click', () => setView(button.dataset.view)));
document.querySelector('#zs-form').addEventListener('input', updateCalculator);
document.querySelector('#zs-form').addEventListener('change', updateCalculator);
elements.quiz.addEventListener('click', (event) => {
  const answerButton = event.target.closest('[data-answer]');
  if (answerButton && quizAnswer === null) {
    quizAnswer = Number(answerButton.dataset.answer);
    if (quizAnswer === quizQuestions[quizIndex][3]) quizScore += 1;
    renderQuiz();
    return;
  }
  if (event.target.closest('[data-quiz-next]')) {
    quizIndex += 1;
    quizAnswer = null;
    renderQuiz();
    return;
  }
  if (event.target.closest('[data-quiz-restart]')) startQuiz();
  const related = event.target.closest('[data-open-related]');
  if (related) {
    setView('browser');
    openCard(related.dataset.openRelated);
  }
});
elements.assistant.addEventListener('input', updateAssistantFromField);
elements.assistant.addEventListener('change', updateAssistantFromField);
elements.assistant.addEventListener('click', handleAssistantAction);
document.querySelector('#theme-toggle').addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  try { localStorage.setItem(THEME_KEY, nextTheme); } catch {}
});
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) && !elements.dialog.open) {
    event.preventDefault();
    setView('browser');
    elements.search.focus();
  }
});

try {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'dark' || savedTheme === 'light') document.documentElement.dataset.theme = savedTheme;
} catch {}

const connectionStatus = document.querySelector('#connection-status');
function updateConnectionStatus() {
  const offline = !navigator.onLine;
  const controlled = Boolean(navigator.serviceWorker?.controller);
  connectionStatus.classList.toggle('is-offline', offline);
  connectionStatus.lastChild.textContent = offline ? (controlled ? ' Offline-Modus' : ' Offline nicht verfügbar') : (controlled ? ' Offline bereit' : ' Cache wird vorbereitet');
}
window.addEventListener('online', updateConnectionStatus);
window.addEventListener('offline', updateConnectionStatus);
navigator.serviceWorker?.addEventListener('controllerchange', updateConnectionStatus);

renderFilters();
renderCards();
renderProgress();
updateCalculator();
updateConnectionStatus();
renderAssistant();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
    connectionStatus.title = 'Offline-Installation benötigt HTTPS und einen erreichbaren Service Worker.';
  }));
}