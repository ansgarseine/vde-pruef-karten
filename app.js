import { cards, phases } from './cards.js';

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
  quiz: document.querySelector('#quiz-panel')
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
  window.scrollTo({ top: 0, behavior: 'smooth' });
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

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
    connectionStatus.title = 'Offline-Installation benötigt HTTPS und einen erreichbaren Service Worker.';
  }));
}