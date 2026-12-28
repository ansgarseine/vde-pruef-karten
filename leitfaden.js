export const guideChapters = [
  {
    id: '1',
    number: '1',
    shortTitle: 'Grundbegriffe & Netze',
    title: 'Teil 100 & 200: Grundsätze, Begriffe und Netzsysteme',
    norm: 'DIN VDE 0100-100 · DIN VDE 0100-200',
    lead: 'Wer Schutzmaßnahmen beurteilen will, muss zuerst verstehen, wie Quelle, Erde und Körper miteinander verbunden sind. Die Netzform legt den Rahmen für den Fehlerstromweg fest.',
    reading: [
      'Eine Niederspannungsanlage ist nicht einfach eine Leitung mit 230 Volt. Sie ist ein zusammenhängendes System aus Energiequelle, aktiven Leitern, Schutzleitern, Erdungsanlage und Betriebsmitteln. Die Netzform beschreibt, wie der geerdete Punkt der Stromquelle und die Körper elektrischer Betriebsmittel mit Erde verbunden sind. Sie entscheidet damit wesentlich darüber, auf welchem Weg ein Körperschlussstrom zurück zur Quelle fließt und welches Schutzorgan zuverlässig abschalten kann.',
      'Die Buchstaben sind eine Kurzbeschreibung dieses Aufbaus. Das erste Zeichen bezeichnet die Beziehung der Stromquelle zur Erde: T bedeutet, dass ein Punkt der Quelle direkt geerdet ist; I bedeutet, dass aktive Teile von Erde isoliert sind oder nur über eine hohe Impedanz mit Erde verbunden werden. Das zweite Zeichen beschreibt die Körper der Betriebsmittel: T steht für eine eigene Verbindung dieser Körper zur Erde, N für ihre Verbindung mit dem geerdeten Punkt des Versorgungsnetzes. Zusätzliche Buchstaben beschreiben die Leiterfunktion: C bedeutet, dass Schutz- und Neutralfunktion in einem PEN-Leiter kombiniert sind; S bedeutet, dass Schutzleiter PE und Neutralleiter N getrennt geführt werden.',
      'Im TN-S-System werden PE und N vom Versorgungspunkt an getrennt geführt. Im TN-C-System übernimmt der PEN beide Funktionen; das ist eine besondere, sorgfältig begrenzte Netzkonfiguration und keine Erlaubnis, PE und N in einer Endanlage nach Belieben zusammenzulegen. Ein TN-C-S-System beginnt typischerweise mit einem PEN-Abschnitt und wird an einem festgelegten Punkt in PE und N aufgeteilt. Im Hausanschluss- oder Zählerbereich muss die Aufteilung eindeutig, normgerecht und dauerhaft nachvollziehbar sein. Hinter diesem Punkt werden PE und N nicht erneut verbunden. Der PE darf nicht geschaltet oder abgesichert werden; ein PEN darf nicht unterbrochen werden.',
      'Im TT-System ist der Sternpunkt des Transformators über den Betriebserder RB geerdet. Die Körper der Kundenanlage sind dagegen mit einem eigenen Anlagenerder RA verbunden. Ein Fehlerstrom vom Außenleiter zum Gehäuse fließt deshalb über PE, Anlagenerder, Erdreich und Betriebserder zur Quelle zurück. Dieser Weg hat meist eine deutlich höhere Impedanz als eine metallische TN-Fehlerschleife. Deshalb wird der Fehlerschutz im TT-System üblicherweise mit Fehlerstrom-Schutzeinrichtungen sichergestellt und über die Erdungsbedingung bewertet. Beim IT-System gibt es keine direkte niederohmige Erdung eines aktiven Quellpunkts. Ein erster Isolationsfehler führt daher nicht zwingend zur sofortigen Abschaltung; Isolationsüberwachung, Alarmierung und die sichere Beherrschung eines möglichen zweiten Fehlers sind Teil des Schutzkonzepts.',
      'RB und RA dürfen nicht verwechselt werden. RB gehört zur Erdung des Versorgungsnetzes und liegt normalerweise im Verantwortungsbereich des Netzbetreibers. RA steht für den Erdungswiderstand der Anlage bzw. der mit dem Schutzsystem verbundenen Erdungsanlage. In der Praxis ist die Erdung nicht nur eine Zahl: Anschlussstellen, Leiterführung, Korrosionsschutz, Potentialausgleich und die tatsächliche Einbeziehung der berührbaren leitfähigen Teile gehören zur Gesamtbetrachtung. Ein niedriger Erdungswiderstand allein beweist weder einen wirksamen RCD noch die vollständige Schutzmaßnahme.'
    ],
    diagramCaption: 'Vergleich der Rückwege bei einem Körperschluss: TN-C-S über den PEN bis zur Aufteilung, TT über den Anlagenerder und das Erdreich.',
    diagram: `<svg viewBox="0 0 600 320" role="img" aria-labelledby="net-title net-desc" xmlns="http://www.w3.org/2000/svg">
      <title id="net-title">TN-C-S- und TT-Netzsystem im Vergleich</title><desc id="net-desc">Links TN-C-S mit PEN-Aufteilung an der Haupterdungsschiene in PE und N. Rechts TT mit Betriebserder am Transformator und getrenntem Anlagenerder am Gebäude.</desc>
      <rect width="600" height="320" rx="12" fill="#f2f5f2"/>
      <rect x="10" y="10" width="284" height="300" rx="10" fill="#ffffff" stroke="#cbd7d0"/>
      <rect x="306" y="10" width="284" height="300" rx="10" fill="#ffffff" stroke="#cbd7d0"/>
      <text x="24" y="34" fill="#1e4638" font-size="16" font-weight="700">TN-C-S</text>
      <text x="320" y="34" fill="#1e4638" font-size="16" font-weight="700">TT</text>
      <rect x="26" y="54" width="74" height="62" rx="6" fill="#e9eef8" stroke="#4973a7" stroke-width="2"/>
      <text x="63" y="77" text-anchor="middle" fill="#263b53" font-size="11" font-weight="700">Trafo</text><text x="63" y="95" text-anchor="middle" fill="#263b53" font-size="10">Sternpunkt</text>
      <path d="M63 116v22h110" fill="none" stroke="#596773" stroke-width="6"/><text x="100" y="132" fill="#34434d" font-size="10" font-weight="700">PEN</text>
      <rect x="170" y="119" width="12" height="38" rx="3" fill="#d5a834"/><text x="190" y="144" fill="#6b5315" font-size="10" font-weight="700">HES / PAS</text>
      <path d="M176 139h58v-30h36M176 139h58v58h36" fill="none" stroke="#31834f" stroke-width="4"/><text x="245" y="101" fill="#276d42" font-size="10" font-weight="700">PE</text>
      <path d="M176 139v91h94" fill="none" stroke="#3978bc" stroke-width="4"/><text x="244" y="247" fill="#32679e" font-size="10" font-weight="700">N</text>
      <rect x="224" y="70" width="48" height="42" rx="4" fill="#f4f6f7" stroke="#84919a"/><text x="248" y="87" text-anchor="middle" fill="#39474e" font-size="9">Ver-</text><text x="248" y="100" text-anchor="middle" fill="#39474e" font-size="9">braucher</text>
      <path d="M272 91h10v50" fill="none" stroke="#c34a3d" stroke-width="3"/><path d="M272 210h10v-69" fill="none" stroke="#31834f" stroke-width="3"/><text x="234" y="173" fill="#a43b32" font-size="9">Fehlerstrom</text>
      <path d="M63 116v119h-18v19m-12 0h24m-20 7h16m-12 7h8" fill="none" stroke="#9b7630" stroke-width="2"/><text x="23" y="286" fill="#765b24" font-size="9">Erder Quelle</text>
      <rect x="322" y="54" width="72" height="62" rx="6" fill="#e9eef8" stroke="#4973a7" stroke-width="2"/>
      <text x="358" y="77" text-anchor="middle" fill="#263b53" font-size="11" font-weight="700">Trafo</text><text x="358" y="95" text-anchor="middle" fill="#263b53" font-size="10">Sternpunkt</text>
      <path d="M358 116v21h49v-24h151M358 116v114h192" fill="none" stroke="#3978bc" stroke-width="3"/><text x="410" y="128" fill="#32679e" font-size="9">RB · Betriebserder</text>
      <path d="M385 137v-20h166" fill="none" stroke="#c34a3d" stroke-width="3"/><text x="454" y="109" fill="#a43b32" font-size="9">L</text><text x="518" y="224" fill="#32679e" font-size="9">N</text>
      <rect x="494" y="69" width="55" height="43" rx="4" fill="#f4f6f7" stroke="#84919a"/><text x="521" y="86" text-anchor="middle" fill="#39474e" font-size="9">RCD +</text><text x="521" y="99" text-anchor="middle" fill="#39474e" font-size="9">Verbraucher</text>
      <path d="M550 91h21v52" fill="none" stroke="#c34a3d" stroke-width="3"/>
      <rect x="401" y="119" width="12" height="38" rx="3" fill="#d5a834"/><text x="419" y="145" fill="#6b5315" font-size="9" font-weight="700">HES</text>
      <path d="M407 157v51h144" fill="none" stroke="#31834f" stroke-width="4"/><text x="419" y="197" fill="#276d42" font-size="9">PE</text>
      <path d="M551 143v65h-15v25m-13 0h26m-21 7h16m-12 7h8" fill="none" stroke="#9b7630" stroke-width="2"/><text x="487" y="274" fill="#765b24" font-size="9">RA · Anlagenerder</text>
      <path d="M550 143h22v37h-26v30" fill="none" stroke="#bd5a43" stroke-width="3" stroke-dasharray="5 4"/><text x="466" y="165" fill="#a43b32" font-size="9">Fehlerstrom</text>
      <text x="24" y="300" fill="#52625a" font-size="9">PEN-Aufteilung: PE und N danach getrennt</text><text x="320" y="300" fill="#52625a" font-size="9">Rückweg durch Erdreich; RCD meist entscheidend</text>
    </svg>`,
    practice: {
      context: 'Im TT-System muss die Erdungsbedingung den Schutz durch die RCD-Auslösung unterstützen. Für die vereinfachte Betrachtung gilt bei Wechselspannung: IΔn × RA ≤ UL. Wir verwenden hier UL = 50 V als konventionellen Grenzwert; für besondere Bereiche können strengere Werte gelten.',
      calculation: [
        '30-mA-RCD: RA,max = 50 V / 0,030 A = 1 666,7 Ω ≈ 1,67 kΩ.',
        '300-mA-RCD: RA,max = 50 V / 0,300 A = 166,7 Ω ≈ 167 Ω.',
        'Plausibilitätsprobe: 0,030 A × 1 666,7 Ω ≈ 50 V; 0,300 A × 166,7 Ω ≈ 50 V.'
      ],
      conclusion: 'Das sind rechnerische Obergrenzen der vereinfachten Bedingung, keine sinnvollen Zielwerte für einen Erder. In der realen Anlage wirken Erdungs- und Schutzleiterwiderstände, RCD-Toleranzen, Fehlerstromform, Abschaltzeit und mögliche Sonderbedingungen mit. Planung und Messung müssen den aktuellen Normtext und die Anlage berücksichtigen.'
    },
    questions: [
      { question: 'Was bedeuten die Buchstaben C und S in TN-C-S?', answer: 'C bezeichnet die kombinierte Schutz- und Neutralfunktion im PEN; S beschreibt die getrennte Führung von PE und N. Im TN-C-S-System folgt auf einen PEN-Abschnitt eine festgelegte Aufteilung. Danach dürfen PE und N nicht wieder verbunden werden.', norm: 'DIN VDE 0100-200, Begriffe zu PE, N und PEN; DIN VDE 0100-100, Netzsysteme.' },
      { question: 'Warum wird im TT-System häufig ein RCD für den Fehlerschutz benötigt?', answer: 'Der Fehlerstromkreis verläuft über PE, Anlagenerder, Erdreich und Betriebserder. Diese Schleife ist oft zu hochohmig, um einen Überstromschutz schnell genug auszulösen. Der RCD erkennt die Differenz der hin- und zurückfließenden Ströme und schaltet entsprechend dem Schutzkonzept ab.', norm: 'DIN VDE 0100-410, automatische Abschaltung; DIN VDE 0100-540, Erdungsanlagen.' },
      { question: 'Wie groß ist die rechnerische RA-Obergrenze bei 30 mA und UL = 50 V?', answer: 'RA ≤ UL / IΔn = 50 V / 0,030 A = rund 1 667 Ω. Dieser Rechenwert ist kein empfohlener Sollwert und ersetzt weder Messung noch vollständige Schutzmaßnahmenbewertung.', norm: 'DIN VDE 0100-410, Bedingung für TT-Systeme; UL nach Anwendungsbereich und gültiger Normausgabe.' }
    ]
  },
  {
    id: '2',
    number: '2',
    shortTitle: 'Schutz & RCD',
    title: 'Teil 410: Schutz gegen elektrischen Schlag und 30-mA-RCD',
    norm: 'DIN VDE 0100-410 · Schutz gegen elektrischen Schlag',
    lead: 'Die Schutzmaßnahme entsteht aus mehreren aufeinander abgestimmten Ebenen. Ein RCD ergänzt Basisschutz und Fehlerschutz, ersetzt sie aber nicht.',
    reading: [
      'Der Schutz gegen elektrischen Schlag wird in der Norm als Schutzkonzept mit mehreren Schutzebenen gedacht. Basisschutz schützt gegen direktes Berühren aktiver Teile im fehlerfreien Betrieb, etwa durch Isolierung oder geeignete Abdeckungen. Fehlerschutz schützt, wenn durch einen Isolationsfehler ein Körper Spannung annimmt. In üblichen Anlagen geschieht das durch automatische Abschaltung der Stromversorgung in der vorgeschriebenen Zeit. Schutzleiter und Potentialausgleich schaffen dafür einen definierten Fehlerstromweg; Schutzorgan, Netzform und Leitungsimpedanz müssen zusammenpassen.',
      'Ein Fehlerstrom-Schutzschalter (RCD) vergleicht die Ströme, die durch alle aktiven Leiter eines Stromkreises fließen. Im Normalbetrieb ist ihre vektorielle Summe annähernd null. Fließt ein Teil des Stroms über PE, Erde oder einen Menschen zurück, entsteht eine Differenz. Überschreitet sie den Auslöseschwellwert, entriegelt der Auslöser die Kontakte. Der RCD ist deshalb ein wichtiger Schutz gegen bestimmte Fehlerströme, aber kein Ersatz für Überstromschutz, Basisisolierung, Schutzleiter oder fachgerechte Installation. Ein RCD mit IΔn ≤ 30 mA wird als zusätzlicher Schutz verwendet, wenn die Norm dies fordert; er darf nicht als Rechtfertigung für unsicheres Arbeiten oder Berühren aktiver Teile verstanden werden.',
      'Die Anforderungen der DIN VDE 0100-410 umfassen unter anderem Steckdosenstromkreise bis einschließlich 32 A, die für die Benutzung durch Laien und zur allgemeinen Verwendung vorgesehen sind, sowie bestimmte Stromkreise für ortsveränderliche Betriebsmittel im Außenbereich bis 32 A. Für Wechselstrom-Beleuchtungsstromkreise in Wohnungen ist zusätzlicher RCD-Schutz ebenfalls vorgesehen. Die genaue Reichweite, zulässige Ausnahmen und Übergangsregeln hängen vom Stromkreis, der Nutzung und der geltenden Normausgabe ab. Daher wird in der Planung nicht aus der Gewohnheit heraus entschieden: Verwendungszweck und einschlägige Klausel werden nachvollziehbar zugeordnet.',
      'Die maximalen Abschaltzeiten aus Tabelle 41.1 hängen unter anderem von U0, Netzsystem und Stromkreisart ab. Für bestimmte Endstromkreise bis 32 A bei U0 = 230 V werden typischerweise 0,4 s im TN-System und 0,2 s im TT-System angesetzt. Diese Werte sind keine universellen Grenzwerte für jeden Stromkreis und jedes Schutzorgan. Bei Verteilungsstromkreisen oder anderen Spannungen gelten andere Bedingungen. Gemessen wird mit einem zum RCD-Typ und zur Fehlerstromform passenden Installationstester; Auslösezeit, Auslösestrom und Prüftaste beantworten unterschiedliche Fragen.',
      'Mehrere RCDs aufzuteilen ist sowohl eine Verfügbarkeits- als auch eine Bemessungsfrage. Elektronische Netzteile und Geräte besitzen betriebsbedingte Ableitströme. Ihre Summe kann ungewollte Auslösungen begünstigen, obwohl kein einzelner Verbraucher defekt ist. Eine verbreitete Planungsregel ist, den erwarteten dauernden Ableitstrom deutlich unter dem Nennfehlerstrom des RCD zu halten; als Projektierungsorientierung wird häufig höchstens etwa 30 % von IΔn angesetzt. DIN 18015-1 wird in der Wohnungsplanung außerdem mit einer Begrenzung auf höchstens sechs einphasige Endstromkreise je RCD in Verbindung gebracht. Das betrifft die Zuordnung zu den einzelnen Fehlerstrom-Schutzeinrichtungen: Bei üblichen einphasigen Abgängen ist das typischerweise ein zweipoliger RCD, bei mehrphasig versorgten Gruppen ein vierpoliger RCD; maßgeblich sind Stromkreisaufbau, Herstellerangaben und die konkrete Projektregel. Die genaue Anforderung ist an der aktuellen Ausgabe und dem Anwendungsfall zu prüfen. Empfindliche Verbraucher und wichtige Stromkreise werden sinnvoll verteilt, statt viele Räume an einen einzigen RCD zu hängen.'
    ],
    diagramCaption: 'Alle aktiven Leiter laufen durch den Summenstromwandler. Ein Fehlerstrom über PE/Erde verlässt diesen Kreis und erzeugt die Auslösedifferenz.',
    diagram: `<svg viewBox="0 0 600 320" role="img" aria-labelledby="rcd-title rcd-desc" xmlns="http://www.w3.org/2000/svg">
      <title id="rcd-title">Funktionsprinzip eines vierpoligen RCD</title><desc id="rcd-desc">L1, L2, L3 und N führen durch einen Summenstromwandler. Ein Fehlerstrom fließt vom Gehäuse über PE und Erde zurück. Prüftaste und Prüfwiderstand erzeugen einen künstlichen Differenzstrom.</desc>
      <rect width="600" height="320" rx="12" fill="#f2f5f2"/>
      <rect x="20" y="34" width="178" height="232" rx="10" fill="#ffffff" stroke="#87958e" stroke-width="2"/>
      <text x="109" y="58" text-anchor="middle" fill="#1e4638" font-size="15" font-weight="700">RCD · 4-polig</text>
      <rect x="69" y="83" width="80" height="98" rx="38" fill="#e8eef5" stroke="#4271a2" stroke-width="3"/>
      <text x="109" y="137" text-anchor="middle" fill="#244362" font-size="11" font-weight="700">Summen-</text><text x="109" y="152" text-anchor="middle" fill="#244362" font-size="11" font-weight="700">stromwandler</text>
      <path d="M44 74v160M60 74v160M76 74v24M92 74v24M108 74v24M124 74v24" stroke="#687781" stroke-width="2"/>
      <text x="39" y="68" fill="#ae4436" font-size="10" font-weight="700">L1</text><text x="57" y="68" fill="#c27a2d" font-size="10" font-weight="700">L2</text><text x="73" y="68" fill="#435ca1" font-size="10" font-weight="700">L3</text><text x="90" y="68" fill="#3678b9" font-size="10" font-weight="700">N</text>
      <rect x="70" y="203" width="78" height="42" rx="6" fill="#e8f3eb" stroke="#368053" stroke-width="2"/>
      <text x="109" y="220" text-anchor="middle" fill="#276941" font-size="10" font-weight="700">Auslöser</text><text x="109" y="234" text-anchor="middle" fill="#276941" font-size="9">+ Kontakte</text>
      <path d="M198 110h78M198 130h78M198 150h78M198 170h78" stroke-width="3" fill="none"/><path d="M198 110h78" stroke="#ae4436" stroke-width="3"/><path d="M198 130h78" stroke="#c27a2d" stroke-width="3"/><path d="M198 150h78" stroke="#435ca1" stroke-width="3"/><path d="M198 170h78" stroke="#3678b9" stroke-width="3"/>
      <rect x="276" y="87" width="118" height="112" rx="8" fill="#ffffff" stroke="#82918a" stroke-width="2"/>
      <text x="335" y="111" text-anchor="middle" fill="#1e4638" font-size="12" font-weight="700">Verbraucher</text><rect x="307" y="125" width="56" height="44" rx="5" fill="#f4f6f7" stroke="#9ba8a1"/><text x="335" y="143" text-anchor="middle" fill="#44524b" font-size="9">Gehäuse-</text><text x="335" y="156" text-anchor="middle" fill="#44524b" font-size="9">fehler</text>
      <path d="M394 142h33v47h48" fill="none" stroke="#32804e" stroke-width="4"/><text x="407" y="205" fill="#286a41" font-size="10" font-weight="700">PE</text>
      <path d="M475 189v34m-18 0h36m-30 8h24m-18 8h12" fill="none" stroke="#9c7630" stroke-width="2"/><text x="458" y="258" fill="#765b24" font-size="10">Erde</text>
      <path d="M427 189v-45h-33" fill="none" stroke="#bd5140" stroke-width="3" stroke-dasharray="6 4"/><text x="415" y="132" fill="#a13e31" font-size="9">IΔ über PE</text>
      <rect x="232" y="226" width="110" height="50" rx="6" fill="#fff7df" stroke="#c3932d" stroke-width="2"/>
      <text x="287" y="244" text-anchor="middle" fill="#765b24" font-size="10" font-weight="700">Prüftaste</text><circle cx="258" cy="260" r="5" fill="#d59b24"/><path d="M263 260h20l9-10 10 20 9-10h18" fill="none" stroke="#a77b20" stroke-width="2"/><text x="291" y="290" text-anchor="middle" fill="#765b24" font-size="9">Prüfwiderstand</text>
      <path d="M342 250h30v-36h-74v-15" fill="none" stroke="#ba8a25" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="20" y="300" fill="#52625a" font-size="10">Normalbetrieb: Summe der aktiven Leiterströme ≈ 0</text><text x="345" y="300" fill="#52625a" font-size="10">Fehler: Differenzstrom erzeugt Auslösesignal</text>
    </svg>`,
    practice: {
      context: 'Eine Wohnung hat elf einphasige Endstromkreise. Für dieses Beispiel wird die übliche Planungsgrenze von höchstens sechs solchen Stromkreisen je RCD angesetzt. Zusätzlich werden die erwarteten Betriebsableitströme abgeschätzt; IΔn beträgt 30 mA.',
      calculation: [
        'RCD 1: Stromkreise 1–6, geschätzte Ableitströme 0,8 + 0,7 + 1,1 + 1,0 + 0,9 + 0,7 = 5,2 mA.',
        'RCD 2: Stromkreise 7–11, geschätzte Ableitströme 0,9 + 0,8 + 1,2 + 0,7 + 0,7 = 4,3 mA.',
        'Orientierungswert je RCD: 0,30 × IΔn = 0,30 × 30 mA = 9 mA. Beide Summen liegen darunter; zusätzlich bleiben je RCD höchstens sechs Stromkreise zugeordnet.'
      ],
      conclusion: 'In der Planung werden Stromkreise mit hohen oder wechselnden Ableitströmen getrennt und wichtige Verbraucher so verteilt, dass ein Fehler nicht unnötig viele Bereiche abschaltet. Die Ableitstromwerte sind hier Beispielannahmen, keine pauschalen Gerätewerte. Die konkrete Zuordnung und die Sechs-Stromkreis-Regel sind gegen DIN 18015-1 in der für das Projekt gültigen Ausgabe zu prüfen; RCD-Prüfung und Schutzmaßnahmenbewertung erfolgen anschließend messtechnisch.'
    },
    questions: [
      { question: 'Welche Aufgabe hat der Summenstromwandler im RCD?', answer: 'Er erfasst alle aktiven Leiter gemeinsam und bildet ihre momentane Stromsumme. Im fehlerfreien Betrieb ist diese Summe annähernd null. Ein Stromanteil, der außerhalb der aktiven Leiter über PE oder Erde zurückfließt, erzeugt eine Differenz, die den Auslöser ansteuert.', norm: 'DIN VDE 0100-410, zusätzlicher Schutz durch RCD; Funktionsprinzip nach Produktnormen der RCD.' },
      { question: 'Welche Abschaltzeiten werden bei U0 = 230 V typischerweise für bestimmte Endstromkreise angesetzt?', answer: 'Für die betreffenden Endstromkreise bis 32 A typischerweise höchstens 0,4 s im TN-System und 0,2 s im TT-System. Stromkreisart, Schutzmaßnahme, Normausgabe und Tabellenbedingungen müssen dazu passen.', norm: 'DIN VDE 0100-410, Tabelle 41.1.' },
      { question: 'Warum werden in der Wohnungsplanung mehrere RCDs statt eines einzigen vorgesehen?', answer: 'Eine Aufteilung begrenzt die Auswirkung einer Auslösung, erleichtert die Fehlerlokalisierung und hilft, Betriebsableitströme zu verteilen. In der Planung werden häufig höchstens sechs einphasige Endstromkreise je RCD angesetzt; den genauen Anwendungsbereich ist mit DIN 18015-1 und der Projektvorgabe abzugleichen.', norm: 'DIN VDE 0100-410; DIN 18015-1 in der gültigen Ausgabe; Herstellerangaben zu Ableitströmen.' }
    ]
  },
  {
    id: '3',
    number: '3',
    shortTitle: 'Überstrom & Überspannung',
    title: 'Teile 420, 430, 443 & 534: Überstrom, AFDD und SPD',
    norm: 'DIN VDE 0100-420 · -430 · -443 · -534',
    lead: 'Leitungsschutz, Fehlerlichtbogenschutz und Überspannungsschutz verfolgen verschiedene Ziele. Erst ihr koordiniertes Zusammenspiel schützt Leiter, Gebäude und angeschlossene Betriebsmittel.',
    reading: [
      'Überlast und Kurzschluss sind zwei unterschiedliche Überstromfälle. Bei einer Überlast fließt in einem grundsätzlich intakten Stromkreis für längere Zeit mehr Strom als für Leiter oder Betriebsmittel vorgesehen ist. Ursachen können zu viele gleichzeitig betriebene Verbraucher, ein ungeeignet dimensionierter Stromkreis oder eine falsche Schutzorganwahl sein. Die Erwärmung wächst mit dem Strom und der Zeit; die Auslegung muss deshalb sicherstellen, dass das Schutzorgan den Leiter vor unzulässiger thermischer Beanspruchung schützt. Ein Kurzschluss entsteht bei einer niederohmigen Verbindung zwischen Punkten unterschiedlicher Spannung. Der Strom steigt sehr stark an und muss schnell abgeschaltet werden; entscheidend sind dabei unter anderem Schleifenimpedanz, Netzinnenimpedanz und Ausschaltvermögen.',
      'Leitungsschutzschalter kombinieren üblicherweise einen thermischen Überlastauslöser und einen elektromagnetischen Schnellauslöser. Die Buchstaben B, C und D beschreiben den Bereich, in dem der magnetische Auslöser anspricht: bei B typischerweise zwischen 3 und 5 × In, bei C zwischen 5 und 10 × In, bei D zwischen 10 und 20 × In. Der Bereich ist keine einzelne feste Auslöseschwelle. Für den Nachweis, dass die magnetische Abschaltung sicher erreicht wird, rechnet man konservativ mit dem oberen Kennlinienfaktor: 5 × In bei B, 10 × In bei C, 20 × In bei D. Dabei müssen die tatsächlich geforderte Abschaltzeit, die Herstellerkennlinie, Umgebungstemperatur und die übrige Schutzkoordination berücksichtigt werden.',
      'Ein AFDD (Fehlerlichtbogen-Schutzeinrichtung, umgangssprachlich oft Brandschutzschalter) erkennt charakteristische Strom- und Spannungsverläufe serieller oder paralleler Fehlerlichtbögen und kann einen Stromkreis abschalten, bevor ein gefährlicher Brand entsteht. Ein Leitungsschutzschalter erkennt nicht jeden solchen Lichtbogen, weil dessen Strom unterhalb seiner Überstromschwelle liegen kann. AFDD sind jedoch keine universelle Ersatzmaßnahme für sichere Leitungsverlegung, korrekte Klemmen, Überstromschutz oder RCD. DIN VDE 0100-420 behandelt den Schutz bei thermischen Auswirkungen und die Auswahl/Anwendung von AFDD in bestimmten Bereichen und Situationen. Ob ein AFDD erforderlich oder sinnvoll ist, wird anhand der aktuellen Normausgabe, der Nutzung, des Brandrisikos und der Projektentscheidung beurteilt.',
      'Überspannungsschutzgeräte (SPD) begrenzen transiente Überspannungen und leiten Stoßströme über einen möglichst kurzen, geeigneten Weg zum Potentialausgleich bzw. zur Erde ab. Typ 1 ist für Blitzteilströme an der Grenze zu äußeren Einflüssen ausgelegt und kommt beispielsweise bei Gebäuden mit äußerem Blitzschutz oder entsprechenden Einspeisebedingungen in Betracht. Typ 2 begrenzt induzierte oder schaltbedingte Überspannungen typischerweise in Haupt- und Unterverteilungen. Typ 3 bietet gerätenahen Feinschutz und wird koordiniert nahe empfindlicher Verbraucher eingesetzt. Die Typen sind keine austauschbaren Qualitätsstufen: Sie haben unterschiedliche Prüfimpulsformen und Aufgaben.',
      'DIN VDE 0100-443 behandelt, wann Schutz gegen transiente Überspannungen erforderlich ist; DIN VDE 0100-534 beschreibt Auswahl und Errichtung der SPDs. Der Schutz ist gestaffelt und energetisch koordiniert: Am Gebäudeeintritt wird ein geeigneter Typ-1- oder Typ-1+2-Kombiableiter vorgesehen, nachgelagert ein Typ 2 und in Verbrauchernähe gegebenenfalls Typ 3. Leitungslängen, Vorsicherung, Kurzschlussfestigkeit, Netzform, Schutzpegel, Anschlussquerschnitt und die Führung des Erdungs-/Potentialausgleichsleiters sind entscheidend. Ein gutes SPD am falschen Ort oder mit langen Anschlussleitungen kann die erwartete Schutzwirkung verfehlen.'
    ],
    diagramCaption: 'Koordinierter SPD-Schutz vom Gebäudeeintritt bis zum Endgerät; Ableitpfade werden kurz und niederimpedant an PE/HES geführt.',
    diagram: `<svg viewBox="0 0 600 320" role="img" aria-labelledby="spd-title spd-desc" xmlns="http://www.w3.org/2000/svg">
      <title id="spd-title">Gestaffelter Überspannungsschutz Typ 1, Typ 2 und Typ 3</title><desc id="spd-desc">Vom HAK und Zählerplatz führt die Leitung über einen Typ-1-plus-2-Kombiableiter zur Unterverteilung mit Typ 2 und weiter zur Steckdose mit Typ 3. Alle SPDs sind über kurze Ableitpfade an PE und Haupterdungsschiene angeschlossen.</desc>
      <rect width="600" height="320" rx="12" fill="#f2f5f2"/>
      <path d="M58 90h484" fill="none" stroke="#bf4b3b" stroke-width="5"/><text x="48" y="75" fill="#a63e32" font-size="10" font-weight="700">L1/L2/L3/N</text>
      <path d="M58 257h484" fill="none" stroke="#368052" stroke-width="5"/><text x="48" y="278" fill="#286b43" font-size="11" font-weight="700">PE / Potentialausgleich</text>
      <rect x="26" y="112" width="94" height="94" rx="7" fill="#ffffff" stroke="#718179" stroke-width="2"/>
      <text x="73" y="135" text-anchor="middle" fill="#263b32" font-size="11" font-weight="700">HAK / Zähler</text><text x="73" y="153" text-anchor="middle" fill="#52625a" font-size="9">Einspeisung</text><path d="M45 171h56M45 181h56" stroke="#9aa7a0" stroke-width="2"/>
      <rect x="149" y="54" width="136" height="150" rx="8" fill="#fff7df" stroke="#c3942e" stroke-width="2"/>
      <text x="217" y="75" text-anchor="middle" fill="#765b24" font-size="12" font-weight="700">Hauptverteilung</text><text x="217" y="94" text-anchor="middle" fill="#765b24" font-size="10">SPD Typ 1 + 2</text>
      <rect x="172" y="110" width="90" height="50" rx="5" fill="#ffffff" stroke="#d5a832" stroke-width="2"/>
      <path d="M187 120v30m18-30v30m18-30v30m18-30v30" stroke="#c5972c" stroke-width="3"/><text x="217" y="175" text-anchor="middle" fill="#765b24" font-size="9">Kombiableiter</text><text x="217" y="187" text-anchor="middle" fill="#765b24" font-size="8">an Sammelschiene</text>
      <path d="M217 160v97" fill="none" stroke="#c5972c" stroke-width="4"/><circle cx="217" cy="257" r="5" fill="#c5972c"/><text x="225" y="235" fill="#765b24" font-size="9">kurzer Anschluss</text>
      <path d="M120 90h29" stroke="#bf4b3b" stroke-width="5"/><path d="M285 90h51" stroke="#bf4b3b" stroke-width="5"/>
      <rect x="336" y="67" width="100" height="139" rx="8" fill="#e9f2f3" stroke="#4a8990" stroke-width="2"/>
      <text x="386" y="87" text-anchor="middle" fill="#286a70" font-size="11" font-weight="700">Unterverteilung</text><text x="386" y="106" text-anchor="middle" fill="#286a70" font-size="10">SPD Typ 2</text>
      <rect x="359" y="120" width="54" height="46" rx="5" fill="#ffffff" stroke="#4a8990" stroke-width="2"/><path d="M373 129v27m13-27v27m13-27v27" stroke="#4a8990" stroke-width="3"/>
      <path d="M386 166v91" fill="none" stroke="#4a8990" stroke-width="4"/><circle cx="386" cy="257" r="5" fill="#4a8990"/>
      <path d="M436 90h55" stroke="#bf4b3b" stroke-width="5"/>
      <rect x="491" y="64" width="91" height="142" rx="8" fill="#edf0fa" stroke="#6475aa" stroke-width="2"/>
      <text x="536" y="84" text-anchor="middle" fill="#465888" font-size="10" font-weight="700">Endstromkreis</text><text x="536" y="101" text-anchor="middle" fill="#465888" font-size="9">Steckdose / Gerät</text>
      <rect x="510" y="119" width="53" height="42" rx="5" fill="#fff" stroke="#6475aa" stroke-width="2"/><text x="536" y="136" text-anchor="middle" fill="#465888" font-size="9">SPD</text><text x="536" y="150" text-anchor="middle" fill="#465888" font-size="9">Typ 3</text>
      <path d="M536 161v96" fill="none" stroke="#6475aa" stroke-width="4"/><circle cx="536" cy="257" r="5" fill="#6475aa"/>
      <path d="M217 257v26h-76m245-26v26m150-26v26h-68" fill="none" stroke="#368052" stroke-width="2" stroke-dasharray="5 4"/>
      <rect x="239" y="285" width="124" height="25" rx="4" fill="#e7eee9" stroke="#7b8b82"/><text x="301" y="302" text-anchor="middle" fill="#31453a" font-size="10" font-weight="700">HES · Erdungsanlage</text>
      <text x="145" y="42" fill="#52625a" font-size="9">Gebäudeeintritt</text><text x="345" y="42" fill="#52625a" font-size="9">Leitungslänge / Koordination</text><text x="488" y="42" fill="#52625a" font-size="9">Gerätenähe</text>
    </svg>`,
    practice: {
      context: 'Für einen Stromkreis mit U0 = 230 V sollen drei LS-Schalter anhand des konservativen oberen magnetischen Kennlinienfaktors beurteilt werden. Gesucht ist der Fehlerstrom Ia, ab dem die Schnellauslösung sicher im magnetischen Bereich liegt.',
      calculation: [
        'B16: Ia = 5 × In = 5 × 16 A = 80 A.',
        'C16: Ia = 10 × In = 10 × 16 A = 160 A.',
        'B32: Ia = 5 × In = 5 × 32 A = 160 A.',
        'Vereinfachte zugehörige Impedanzgrenzen bei 230 V: B16 230/80 = 2,875 Ω; C16 230/160 = 1,4375 Ω; B32 230/160 = 1,4375 Ω.'
      ],
      conclusion: 'Die Rechnung vergleicht den erwarteten Fehlerstrom bzw. die Schleifenimpedanz mit einem vereinfachten Kennlinienwert. Ein realer Nachweis muss die verlangte Abschaltzeit, Leitungserwärmung, Messunsicherheit, Netzspannung und Herstellerkennlinie berücksichtigen. Gleicher Ia bedeutet bei B32 und C16 nicht, dass die Stromkreise gleich ausgelegt sind: Leiterquerschnitt, Verlegeart und Überlastschutz bleiben eigenständige Prüfungen.'
    },
    questions: [
      { question: 'Worin unterscheiden sich Überlast und Kurzschluss?', answer: 'Überlast ist ein länger anhaltender Strom über dem zulässigen Betriebsstrom in einem ansonsten intakten Stromkreis; sie erzeugt vor allem thermische Belastung. Kurzschluss ist eine niederohmige Verbindung zwischen Punkten unterschiedlicher Spannung und kann sehr hohe Ströme hervorrufen, die schnell abgeschaltet werden müssen.', norm: 'DIN VDE 0100-430, Schutz bei Überstrom.' },
      { question: 'Welcher konservative Ia-Wert ergibt sich für einen C16-LS?', answer: 'Für die sichere magnetische Schnellauslösung wird vereinfacht der obere C-Faktor von 10 × In verwendet: Ia = 10 × 16 A = 160 A. Die endgültige Bewertung richtet sich nach Kennlinie, Abschaltzeit und konkretem Gerät.', norm: 'DIN VDE 0100-430; Kennlinie und Produktdatenblatt des Leitungsschutzschalters.' },
      { question: 'Welche Aufgabe haben Typ 1, Typ 2 und Typ 3 SPD in einer Schutzstaffelung?', answer: 'Typ 1 beherrscht Blitzteilströme am Gebäudeeintritt, Typ 2 begrenzt nachgelagerte transiente Überspannungen in Verteilungen und Typ 3 ergänzt den Feinschutz nahe empfindlicher Verbraucher. Auswahl und Koordination hängen von Gebäude, Einspeisung, Leitungswegen und Schutzpegeln ab.', norm: 'DIN VDE 0100-443 und DIN VDE 0100-534; äußeres Blitzschutzsystem zusätzlich nach einschlägigen Blitzschutznormen.' }
    ]
  }
];