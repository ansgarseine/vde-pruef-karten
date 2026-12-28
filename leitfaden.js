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
  },
  {
    id: '4',
    number: '4',
    shortTitle: 'Leitungen & Erdung',
    title: 'Teile 520, 540 & DIN 18014: Leitungsanlagen, Strombelastbarkeit, Spannungsfall und Erdung',
    norm: 'DIN VDE 0100-520 · DIN VDE 0100-540 · DIN 18014 · DIN VDE 0298-4',
    lead: 'Eine passende Leitung wird nicht allein nach dem Nennstrom gewählt. Verlegeart, Umgebung, Häufung, Spannungsfall, Schutzmaßnahme und die Einbindung in Erdungs- und Potentialausgleichssystem gehören zusammen.',
    reading: [
      'Die Strombelastbarkeit eines Leiters hängt stark davon ab, wie gut er Wärme an die Umgebung abgeben kann. DIN VDE 0298-4 ordnet typische Installationen Referenz-Verlegearten zu. A1 beschreibt einzelne isolierte Adern in einem Rohr innerhalb einer wärmegedämmten Wand; bei A2 liegt eine mehradrige Leitung im Rohr in dieser wärmegedämmten Umgebung. B1 und B2 stehen vereinfacht für Adern bzw. mehradrige Leitungen in Installationsrohr auf oder in einer üblichen Wand. Bei Verlegeart C wird die Leitung direkt auf einer Wand oder einem Mauerwerk befestigt und kann Wärme meist günstiger abgeben. Die konkrete Zuordnung richtet sich nach dem realen Aufbau, nicht nur nach dem Leitungstyp.',
      'Tabellenwerte gelten nur unter festgelegten Referenzbedingungen. Werden mehrere belastete Stromkreise gebündelt, können sie sich gegenseitig erwärmen; ein Häufungsfaktor reduziert dann die zulässige Strombelastbarkeit. Eine höhere Umgebungstemperatur führt ebenfalls zu einem Korrekturfaktor unter eins. Weitere Einflüsse sind Anzahl belasteter Adern, Dämmstoff, Sonneneinstrahlung, Bodenbedingungen und die tatsächliche Verlegeart. Für die Dimensionierung wird der Bemessungsstrom des Schutzorgans mit der korrigierten Strombelastbarkeit verglichen. Eine Leitung, die einzeln ausreichend wäre, kann in einem voll belegten Rohrbündel unzulässig belastet sein. Deshalb gehören Verlegebedingungen und Korrekturfaktoren in die Berechnung und Dokumentation.',
      'Der Spannungsfall entsteht durch den Widerstand der Leitung und steigt mit Strom und Länge; er sinkt mit größerem Leiterquerschnitt. Für einen einphasigen Stromkreis mit Kupfer kann überschlägig ΔU = 2 × l × I × cos φ / (κ × A) gerechnet werden. Der Faktor 2 berücksichtigt Hin- und Rückleiter, κ ist die Leitfähigkeit und A der Querschnitt. Bei Drehstrom lautet die vereinfachte Beziehung ΔU = √3 × l × I × cos φ / (κ × A). Reaktanz, Betriebstemperatur und reale Lastverhältnisse können eine genauere Betrachtung verlangen. DIN 18015 enthält Planungsanforderungen für Wohngebäude; DIN VDE 0100-520 behandelt die Auswahl und Errichtung von Kabel- und Leitungsanlagen. Häufig werden 3 % für den Spannungsfall innerhalb des Wohnungs-Endstromkreises und 4 % als allgemeiner Planungsrahmen der Niederspannungsinstallation verwendet. Diese Werte beziehen sich nicht zwingend auf denselben Streckenabschnitt; den Geltungsbereich der aktuellen Normausgabe und des Projekts prüfen.',
      'Die Erdungsanlage und der Schutzpotentialausgleich schaffen eine verlässliche Bezugsebene und einen niederimpedanten Weg für Fehler- und Überspannungsströme. Ein Fundamenterder wird in den Beton des Fundaments eingebettet und muss dauerhaft elektrisch durchgängig sowie an zugänglichen Anschlussfahnen mit der Haupterdungsschiene verbunden sein. Bei nicht ausreichend erdfühligem Fundament ist je nach Bauweise ein Ringerder außerhalb des Fundaments erforderlich. DIN 18014 beschreibt Planung, Ausführung, Dokumentation und Prüfung von Erdungsanlagen für Gebäude. Die Maschenweite des Erders soll nach den einschlägigen Vorgaben höchstens 20 m × 20 m betragen; Werkstoff und Korrosionsschutz müssen zur Einbausituation passen. Im Erdreich wird typischerweise nichtrostender Stahl mit geeigneter Werkstoffqualität, zum Beispiel V4A, verwendet. Verbindungen, Betonüberdeckung und Anschlussstellen müssen für die Lebensdauer des Gebäudes geeignet sein.',
      'An der Haupterdungsschiene (HES) treffen die Erdungsanlage, der Schutzpotentialausgleich und die Schutzleiterverbindung zusammen. Hier werden je nach Anlagenaufbau beispielsweise Fundament- oder Ringerder, PE-Anbindung der Verteilung, metallene Versorgungsleitungen und die Erdungs-/Potentialausgleichsverbindung eines Blitzschutzsystems angeschlossen. Hauptpotentialausgleichsleiter müssen mechanisch geschützt, dauerhaft gekennzeichnet und ausreichend dimensioniert sein; für Kupfer gilt als Mindestquerschnitt in den üblichen Fällen 6 mm², zusätzlich greifen Regeln zur Beziehung mit dem größten Schutzleiter und eine obere Begrenzung. Ein Anschluss an die HES macht ein fremdes leitfähiges Teil nicht automatisch erforderlich: erst dessen Funktion und Potentialeintrag beurteilen.'
    ],
    diagramCaption: 'Die HES verbindet Erdungsanlage, PE-Schiene, fremde leitfähige Teile und die Erdungs-/Potentialausgleichsanbindung des Blitzschutzes.',
    diagram: `<svg viewBox="0 0 600 320" role="img" aria-labelledby="hes-title hes-desc" xmlns="http://www.w3.org/2000/svg">
      <title id="hes-title">Schutzpotentialausgleich an der Haupterdungsschiene</title><desc id="hes-desc">Eine zentrale HES ist mit Fundamenterder, PE-Schiene des Verteilers, Wasser- und Heizungsrohren sowie Blitzschutz und Überspannungsschutz verbunden.</desc>
      <rect width="600" height="320" rx="12" fill="#f2f5f2"/>
      <path d="M300 75v190" stroke="#c3942e" stroke-width="12" stroke-linecap="round"/><rect x="250" y="126" width="100" height="60" rx="8" fill="#fff7df" stroke="#c3942e" stroke-width="3"/><text x="300" y="151" text-anchor="middle" fill="#765b24" font-size="14" font-weight="700">HES</text><text x="300" y="170" text-anchor="middle" fill="#765b24" font-size="9">Haupterdungsschiene</text>
      <rect x="30" y="34" width="150" height="74" rx="8" fill="#e9eef8" stroke="#4973a7" stroke-width="2"/><text x="105" y="60" text-anchor="middle" fill="#263b53" font-size="12" font-weight="700">Verteilung</text><text x="105" y="79" text-anchor="middle" fill="#263b53" font-size="10">PE-Schiene</text><path d="M74 87h62" stroke="#368052" stroke-width="5"/>
      <path d="M180 72h70v83" fill="none" stroke="#368052" stroke-width="5"/><text x="190" y="62" fill="#286b43" font-size="10" font-weight="700">PE / Schutzleiter</text>
      <rect x="420" y="32" width="150" height="76" rx="8" fill="#e8f1f3" stroke="#48818a" stroke-width="2"/><text x="495" y="59" text-anchor="middle" fill="#286a70" font-size="12" font-weight="700">Wasser / Heizung</text><text x="495" y="78" text-anchor="middle" fill="#286a70" font-size="10">fremde leitfähige Teile</text><path d="M455 87h80" stroke="#48818a" stroke-width="5"/>
      <path d="M420 72h-70v83" fill="none" stroke="#48818a" stroke-width="5"/><text x="358" y="62" fill="#286a70" font-size="9" font-weight="700">Potentialausgleich</text>
      <rect x="420" y="202" width="150" height="74" rx="8" fill="#f4e9f2" stroke="#92648a" stroke-width="2"/><text x="495" y="229" text-anchor="middle" fill="#704768" font-size="12" font-weight="700">Blitzschutz / SPD</text><text x="495" y="248" text-anchor="middle" fill="#704768" font-size="10">Erdungsanbindung</text>
      <path d="M420 239h-70v-83" fill="none" stroke="#92648a" stroke-width="5"/>
      <rect x="30" y="202" width="150" height="74" rx="8" fill="#e8f3eb" stroke="#368053" stroke-width="2"/><text x="105" y="229" text-anchor="middle" fill="#276941" font-size="12" font-weight="700">Erder</text><text x="105" y="248" text-anchor="middle" fill="#276941" font-size="10">Fundament / Ring</text>
      <path d="M180 239h70v-83" fill="none" stroke="#368053" stroke-width="5"/>
      <path d="M70 291h460" stroke="#8c9a92" stroke-width="2"/><path d="M100 291v12m80-12v12m80-12v12m80-12v12m80-12v12m80-12v12" stroke="#9b7630" stroke-width="3"/>
      <text x="300" y="309" text-anchor="middle" fill="#765b24" font-size="9">Erdungsanlage im Fundament / Erdreich · Anschlüsse dauerhaft und dokumentiert</text>
      <circle cx="300" cy="156" r="8" fill="#c3942e" stroke="#fff" stroke-width="2"/>
    </svg>`,
    practice: {
      context: 'Eine einphasige Kupferzuleitung ist 35 m einfach lang und führt 16 A bei cos φ = 1. Mit κ = 56 m/(Ω·mm²) wird der Spannungsfall zwischen Anfang und Ende überschlägig berechnet. Für die Beispielbewertung nehmen wir 3 % als Planungsziel im Wohnungs-Endstromkreis.',
      calculation: [
        'Formel Einphasenstromkreis: ΔU = 2 × l × I × cos φ / (κ × A); Prozent = ΔU / 230 V × 100.',
        'A = 1,5 mm²: ΔU = 2 × 35 × 16 × 1 / (56 × 1,5) = 13,33 V; ΔU% = 13,33 / 230 × 100 = 5,80 % → über 3 % und auch über 4 %.',
        'A = 2,5 mm²: ΔU = 2 × 35 × 16 / (56 × 2,5) = 8,00 V; ΔU% = 8,00 / 230 × 100 = 3,48 % → über dem 3-%-Planungsziel, aber unter 4 %.',
        'A = 4 mm²: ΔU = 2 × 35 × 16 / (56 × 4) = 5,00 V; ΔU% = 5,00 / 230 × 100 = 2,17 % → unter 3 %.'
      ],
      conclusion: 'Mit den vorgegebenen 35 m, 16 A und 230 V stimmen die oft genannten Werte 3,26 % für 1,5 mm² und 1,96 % für 2,5 mm² rechnerisch nicht überein, wenn l die einfache Leitungslänge bezeichnet und Hin- und Rückleiter vollständig berücksichtigt werden. Aus diesen Eingaben ist 4 mm² der kleinste angebotene Querschnitt, der das 3-%-Ziel erreicht. 2,5 mm² unterschreitet zwar 4 %, ist aber nicht unter 3 %. Vor der endgültigen Auswahl zusätzlich Strombelastbarkeit, Verlegeart, Häufung, Temperatur, Schutzorgan und den tatsächlichen Streckenabschnitt prüfen.'
    },
    questions: [
      { question: 'Warum darf der Tabellenwert einer Verlegeart nicht ohne Korrektur übernommen werden?', answer: 'Tabellenwerte gelten für definierte Referenzbedingungen. Häufung, höhere Umgebungstemperatur, Wärmedämmung und die Anzahl belasteter Adern reduzieren häufig die zulässige Strombelastbarkeit. Die passende Referenz-Verlegeart und alle zutreffenden Korrekturfaktoren müssen berücksichtigt werden.', norm: 'DIN VDE 0298-4; DIN VDE 0100-520.' },
      { question: 'Wie verändert sich der Spannungsfall, wenn der Querschnitt bei gleicher Leitungslänge und gleichem Strom größer wird?', answer: 'Der Spannungsfall sinkt näherungsweise umgekehrt proportional zum Querschnitt: ΔU ist proportional zu 1/A. Eine Verdopplung von A halbiert im vereinfachten Modell den ohmschen Spannungsfall.', norm: 'DIN VDE 0100-520; Leitungswiderstand und Spannungsfall.' },
      { question: 'Welche Anschlüsse treffen typischerweise an der HES zusammen?', answer: 'Die Erdungsanlage, die PE-Anbindung der Installation und erforderliche Hauptpotentialausgleichsleiter zu fremden leitfähigen Teilen; Blitzschutz-/SPD-Anbindungen werden nach dem Schutzkonzept berücksichtigt. Nicht jedes Metallteil wird ohne Funktionsprüfung pauschal angeschlossen.', norm: 'DIN VDE 0100-540; DIN 18014; Blitzschutz- und SPD-Planung nach einschlägigen Normen.' }
    ]
  },
  {
    id: '5',
    number: '5',
    shortTitle: 'Hausanschluss & Verteiler',
    title: 'DIN 18012, 18015, TAB und Teile 460, 530 & 559: Hausanschluss, Zählerplatz und Verteiler',
    norm: 'DIN 18012 · DIN 18015 · VDE-AR-N 4100 · TAB · DIN VDE 0100-460/-530/-559',
    lead: 'Vom Hausanschluss bis zur letzten Steckdose braucht es einen zugänglichen, koordinierten Aufbau für Netzbetreiber, Messung, Schutz und Bedienung.',
    reading: [
      'DIN 18012 beschreibt die baulichen und räumlichen Voraussetzungen für Hausanschlusseinrichtungen in Gebäuden. Hausanschlussraum, Hausanschlusswand oder eine geeignete Anschlussnische müssen zum Gebäude, zur Nutzung und zu den Anforderungen des Netzbetreibers passen. Leitungswege müssen zugänglich und sicher sein; Wasser, Gas, Kommunikation und elektrische Versorgung sind so anzuordnen, dass Betrieb, Wartung und Austausch möglich bleiben. Die genaue Lösung wird früh mit Netzbetreiber, Planer und Installationsbetrieb abgestimmt. Ein technisch guter Zählerschrank hilft wenig, wenn der Raum weder zugänglich noch für die spätere Wärmeabgabe und Bedienung geeignet ist.',
      'Der Zählerplatz wird nach VDE-AR-N 4100 und den Technischen Anschlussbedingungen (TAB) des zuständigen Netzbetreibers errichtet. Der Netzseitige Anschlussraum (NAR) nimmt je nach Vorgabe unter anderem den SLS-Schalter als zentralen Trenn- und Überstromschutz sowie geeignete Überspannungsschutzeinrichtungen auf. Ein SPD Typ 1 oder Typ 1+2 ist nicht pauschal in jedem Schrank identisch vorzusehen; Art, Einbauort, Vorsicherung und Anschluss richten sich nach Netzform, äußerem Blitzschutz, Schutzkonzept, TAB und aktueller Anwendungsregel. Das Zählerfeld beherbergt die Messeinrichtung. Der Raum für Zusatzanwendungen (RfZ) ist für vorgesehene Zusatzgeräte, etwa Kommunikations- oder Steuertechnik, vorgesehen. Der Abschlusspunkt Zählerplatz (APZ) schafft eine definierte Schnittstelle für die Kommunikation. Der Anlagenseitige Anschlussraum (AAR) dient dem anlagenseitigen Anschluss und der vorgesehenen Verteilung; zulässige Gerätebestückung und räumliche Trennung sind nach aktueller Normausgabe zu beachten.',
      'Wohnungsverteiler und Stromkreisaufteilung planen sich nicht nach einer einzigen pauschalen Zahl. DIN 18015 enthält Anforderungen und Ausstattungswerte, die mit Wohnfläche, Ausstattungsgrad, Nutzungswünschen und Projektvertrag zusammenhängen. Für einen Neubau werden Verbraucher deshalb früh in sinnvolle Stromkreise gruppiert: Beleuchtung, allgemeine Steckdosen, Küche, Waschmaschine, Trockner und fest angeschlossene Großverbraucher können eigene Abgänge benötigen. Ein Kommunikationsverteiler beziehungsweise geeigneter Kommunikationsbereich nimmt Router, Patchfeld und Gebäudekommunikation auf und soll mit Stromversorgung sowie Leitungswegen geplant werden. Im elektrischen Verteiler sind Reserveplätze, Beschriftung, Wärmeentwicklung und eine nachvollziehbare Trennung von RCD-Gruppen mitzudenken.',
      'DIN VDE 0100-460 behandelt das Trennen und Schalten. Für Wartung, Notfall und betriebliche Funktionen muss klar sein, welches Gerät welche Leiter trennt und wie gegen Wiedereinschalten gesichert wird. PE und PEN dürfen nicht wie aktive Leiter geschaltet werden. DIN VDE 0100-530 behandelt Auswahl und Errichtung von Schalt- und Steuergeräten sowie deren Koordination mit Schutzorganen. Es reicht nicht, einen Schalter lediglich nach Nennstrom auszusuchen: Bemessung, Gebrauchskategorie, Kurzschlussfestigkeit, Selektivität und Einbauumgebung müssen passen. Kennzeichnungen müssen den Stromkreis und die Funktion eindeutig wiedergeben.',
      'DIN VDE 0100-559 behandelt Leuchten und Beleuchtungsanlagen sowie bestimmte elektrische Betriebsmittel. Leuchtenauslässe, Anschlüsse und Montageorte müssen zum geplanten Betriebsmittel, zur Schutzklasse und zur Umgebung passen. Steckdosenstromkreise werden nach Last, Leiterdimensionierung und Schutzkonzept aufgeteilt; in Küchen und Hauswirtschaftsräumen werden leistungsstarke Geräte nicht gedankenlos in einen gemeinsamen Stromkreis gepackt. Der Anlagenplan muss am Ende dem tatsächlichen Aufbau entsprechen. Ein gut gegliederter Verteiler ist damit zugleich Schutzmaßnahme, Bedienoberfläche und Wartungsdokumentation.'
    ],
    diagramCaption: 'Vereinfachter Zählerschrank-Aufriss mit NAR, Zählerfeld, RfZ, AAR und APZ sowie separatem Kommunikationsverteiler.',
    diagram: `<svg viewBox="0 0 600 320" role="img" aria-labelledby="meter-title meter-desc" xmlns="http://www.w3.org/2000/svg">
      <title id="meter-title">Aufbau eines Zählerplatzes nach VDE-AR-N 4100</title><desc id="meter-desc">Zählerschrank mit NAR unten, Zählerfeld in der Mitte, RfZ und AAR oben sowie APZ und Multimedia-Verteiler daneben.</desc>
      <rect width="600" height="320" rx="12" fill="#f2f5f2"/>
      <rect x="52" y="22" width="318" height="278" rx="9" fill="#fff" stroke="#64756b" stroke-width="3"/>
      <text x="211" y="17" text-anchor="middle" fill="#34483d" font-size="11" font-weight="700">ZÄHLERSCHRANK</text>
      <rect x="67" y="37" width="288" height="55" rx="5" fill="#e8f2ed" stroke="#39805a" stroke-width="2"/><text x="211" y="57" text-anchor="middle" fill="#286b43" font-size="13" font-weight="700">AAR · Anlagenseitiger Anschlussraum</text><text x="211" y="76" text-anchor="middle" fill="#52625a" font-size="9">Abgänge / Anschluss nach Anwendungsregel</text>
      <rect x="288" y="42" width="57" height="40" rx="4" fill="#fff" stroke="#39805a"/><text x="316" y="58" text-anchor="middle" fill="#286b43" font-size="9" font-weight="700">RfZ</text><text x="316" y="71" text-anchor="middle" fill="#52625a" font-size="8">Zusatz</text>
      <rect x="67" y="99" width="288" height="112" rx="5" fill="#e9eef8" stroke="#4973a7" stroke-width="2"/><text x="211" y="118" text-anchor="middle" fill="#263b53" font-size="13" font-weight="700">Zählerfeld</text>
      <rect x="165" y="132" width="92" height="63" rx="5" fill="#fff" stroke="#4973a7" stroke-width="2"/><text x="211" y="156" text-anchor="middle" fill="#263b53" font-size="11" font-weight="700">Zähler</text><text x="211" y="176" text-anchor="middle" fill="#52625a" font-size="9">Messeinrichtung</text>
      <rect x="67" y="218" width="288" height="67" rx="5" fill="#fff5df" stroke="#c3932d" stroke-width="2"/><text x="211" y="237" text-anchor="middle" fill="#765b24" font-size="13" font-weight="700">NAR · Netzseitiger Anschlussraum</text>
      <rect x="88" y="246" width="95" height="27" rx="4" fill="#fff" stroke="#c3932d"/><text x="135" y="263" text-anchor="middle" fill="#765b24" font-size="9" font-weight="700">SLS-Schalter</text>
      <rect x="198" y="246" width="136" height="27" rx="4" fill="#fff" stroke="#c3932d"/><text x="266" y="263" text-anchor="middle" fill="#765b24" font-size="9" font-weight="700">SPD nach TAB / Konzept</text>
      <rect x="400" y="67" width="157" height="91" rx="7" fill="#f3eaf3" stroke="#92648a" stroke-width="2"/><text x="478" y="91" text-anchor="middle" fill="#704768" font-size="12" font-weight="700">APZ</text><text x="478" y="110" text-anchor="middle" fill="#704768" font-size="9">Abschlusspunkt</text><text x="478" y="124" text-anchor="middle" fill="#704768" font-size="9">Zählerplatz</text><path d="M425 140h106" stroke="#92648a" stroke-width="3"/>
      <rect x="400" y="177" width="157" height="108" rx="7" fill="#e9f2f3" stroke="#48818a" stroke-width="2"/><text x="478" y="202" text-anchor="middle" fill="#286a70" font-size="12" font-weight="700">Multimedia</text><text x="478" y="219" text-anchor="middle" fill="#286a70" font-size="9">Patchfeld · Router</text>
      <rect x="421" y="233" width="115" height="34" rx="4" fill="#fff" stroke="#48818a"/><path d="M433 243h90m-90 8h90m-90 8h90" stroke="#48818a" stroke-width="2"/>
      <path d="M370 116h26m-26 8h26m-26 8h26" stroke="#72847a" stroke-width="2" stroke-dasharray="3 3"/><text x="384" y="105" text-anchor="middle" fill="#52625a" font-size="8">Kommunikation</text>
      <text x="52" y="313" fill="#52625a" font-size="9">Schematisch: konkrete Bestückung, Räume und Trennungen nach VDE-AR-N 4100 und TAB.</text>
    </svg>`,
    practice: {
      context: 'Für eine 3-Zimmer-Wohnung werden elf einphasige Endstromkreise geplant. Das Beispiel nimmt zwei RCD-Gruppen an und ordnet höchstens sechs einphasige Stromkreise je RCD zu. Geräteleistungen, Wohnungsstandard und verbindliche DIN-18015-Ausgabe müssen im Projekt abgeglichen werden.',
      calculation: [
        'RCD 1 (2-polig): 1 Licht Wohnen/Flur, 2 Licht Schlafen/Bad, 3 Steckdosen Wohnen, 4 Steckdosen Schlafen, 5 Steckdosen Arbeitszimmer, 6 Kühlgerät/Küchenkleingeräte.',
        'RCD 2 (2-polig): 7 Geschirrspüler, 8 Waschmaschine, 9 Trockner, 10 Bad-Steckdosen, 11 Außensteckdose. Damit sind die Gruppen 6 und 5 Stromkreise groß.',
        'Herd: eigener dreiphasiger, passend dimensionierter Stromkreis und geeigneter mehrpoliger Schutz; RCD-Zuordnung entsprechend Anlagenkonzept und den geltenden Anforderungen.',
        'Kommunikation: eigener Platz für Router/Patchfeld und Steckdose im Multimedia-Bereich; Reserveplätze und eindeutige Stromkreiskennzeichnung im Verteiler vorsehen.'
      ],
      conclusion: 'Die Aufteilung begrenzt, wie viele Räume bei einer RCD-Auslösung dunkel oder ohne Steckdosen bleiben, und erleichtert die Fehlersuche. Die Liste ist ein Planungsvorschlag, keine pauschale Mindeststromkreiszahl. Querschnitt, Sicherung, RCD-Typ, Gleichfehlerstromanteile, Gleichzeitigkeitsfaktoren und TAB werden für die konkrete Wohnung geprüft.'
    },
    questions: [
      { question: 'Wofür sind NAR, AAR, RfZ und APZ vorgesehen?', answer: 'Der NAR ist der netzseitige Anschlussraum, der AAR der anlagenseitige Anschlussraum. Das RfZ ist für vorgesehene Zusatzanwendungen im Zählerplatz vorgesehen. Der APZ stellt einen definierten Abschlusspunkt bzw. eine Schnittstelle für die Kommunikation am Zählerplatz bereit. Die zulässige Gerätebestückung richtet sich nach der aktuellen Anwendungsregel und TAB.', norm: 'VDE-AR-N 4100; TAB des zuständigen Netzbetreibers.' },
      { question: 'Warum erhält eine Waschmaschine häufig einen eigenen Stromkreis?', answer: 'Sie ist ein leistungsstarker, oft länger betriebener Verbraucher. Ein eigener Abgang erleichtert Dimensionierung, Zuordnung und Verfügbarkeit; ob und wie er gefordert ist, hängt von Projektstandard, Ausstattung und geltender Planungsvorgabe ab.', norm: 'DIN 18015 und Projektplanung; Schutz und Dimensionierung nach DIN VDE 0100-430/-520.' },
      { question: 'Was ist beim SPD im Zählerplatz zu beachten?', answer: 'Nicht nur der Typ zählt. Netzform, Blitzschutz, TAB, Einbauort, Vorsicherung, Kurzschlussfestigkeit und kurze niederimpedante Anschlüsse müssen zusammenpassen. Ein SPD Typ 1 ist nicht pauschal für jeden Zählerplatz identisch vorgeschrieben.', norm: 'VDE-AR-N 4100, TAB sowie DIN VDE 0100-443/-534.' }
    ]
  },
  {
    id: '6',
    number: '6',
    shortTitle: 'Prüfung & Bad',
    title: 'Teil 600 & Teil 701: Prüfungen und Räume mit Badewanne oder Dusche',
    norm: 'DIN VDE 0100-600 · DIN VDE 0100-701, Ausgabe 2025-06',
    lead: 'Die Erstprüfung macht die Schutzmaßnahme nachweisbar. In Bad und Dusche entscheidet eine genaue Bereichsbestimmung darüber, welche Betriebsmittel an welchem Ort zulässig sind.',
    reading: [
      'DIN VDE 0100-600 gliedert die Erstprüfung in Besichtigen, Erproben, Messen und Dokumentieren. Beim Besichtigen werden unter anderem Leiterführung, Kennzeichnung, Schutz gegen elektrischen Schlag, Auswahl der Betriebsmittel und Ausführung der Verbindungen mit Planung und Norm abgeglichen. Beim Erproben wird die Funktion von Schaltgeräten, Verriegelungen und Schutzfunktionen überprüft. Die Messungen weisen je nach Schutzmaßnahme beispielsweise Schutzleiterdurchgängigkeit, Isolationswiderstand, Polarität, Schleifenimpedanz, Erdungsbedingungen und RCD-Verhalten nach. Abweichungen werden nicht nur als Zahl abgelegt: Prüfpunkt, Stromkreis, Verfahren, Messgerät, Ergebnis und gegebenenfalls Mangel müssen nachvollziehbar sein.',
      'Für Räume mit Badewanne oder Dusche legt DIN VDE 0100-701 Schutzbereiche fest. Bei einer Badewanne liegt Bereich 0 im Wanneninneren; Bereich 1 umfasst den Bereich über der Wanne bis zur festgelegten Höhenbegrenzung von 2,25 m über Fertigfußboden und innerhalb der horizontalen Begrenzungen. Bereich 2 erstreckt sich in der üblichen Badewannengeometrie zusätzlich 0,60 m horizontal außerhalb von Bereich 1, ebenfalls bis 2,25 m. Feste Wände oder geeignete Abtrennungen können die Geometrie beeinflussen. Bei einer Dusche ohne Wanne bzw. ohne feste Abtrennung wird in der Ausgabe 2025-06 die horizontale Ausdehnung von Bereich 1 mit bis zu 1,20 m um den Brausekopf bestimmt; ein Bereich 2 entfällt in dieser Konfiguration. Die genauen Bezugspunkte, Höhen und Abtrennungsregeln sind anhand der aktuellen Normzeichnung und der realen Raumgeometrie zu bestimmen, nicht nach Augenmaß.',
      'Die erforderliche Schutzart schützt vor den Wassereinwirkungen des jeweiligen Bereichs. Im Bereich 0 ist mindestens IPX7 vorgesehen. In den Bereichen 1 und 2 gilt mindestens IPX4; bei zu erwartenden Wasserstrahlen, etwa beim Reinigen, kann IPX5 erforderlich sein. Gehäuse, Abdeckungen, Einbaulage und Kabeleinführungen müssen gemeinsam die geforderte Schutzart sicherstellen. Ein IP-Aufdruck auf dem Gerät genügt nicht, wenn die Montageöffnung oder Verschraubung den Schutz herabsetzt. Betriebsmittel im Bereich 0 unterliegen besonders engen Anforderungen und dürfen nur dann vorgesehen werden, wenn sie für diesen Bereich und die dortige Schutzmaßnahme ausdrücklich geeignet sind.',
      'Leitungen dürfen nicht beliebig durch Schutzbereiche geführt werden. Bei Unterputzverlegung sind die zulässigen Leitungszonen und die geforderte Restwanddicke zur Begrenzung mechanischer Gefährdungen zu beachten; als in der Aufgabenstellung geforderte Planungsmarke gilt eine Restwanddicke von mindestens 6 cm. SELV- bzw. PELV-Betriebsmittel in Bereich 0 müssen für diesen Bereich geeignet sein; die Kleinspannung ist dort auf höchstens 12 V Wechselspannung oder 30 V glatte Gleichspannung begrenzt, und die Stromquelle muss außerhalb der unzulässigen Bereiche angeordnet sein. Zusätzlich sind Schutzart, Montage und Trennung der Stromkreise zu beachten.',
      'Für die von DIN VDE 0100-701 erfassten Stromkreise ist zusätzlicher Schutz durch RCD mit IΔn ≤ 30 mA lückenlos einzuplanen; der Schutzumfang darf nicht an der Raumtür enden. Der RCD ersetzt weder Schutzbereiche noch die übrigen Schutzmaßnahmen. Bei der Prüfung werden die tatsächlich installierten Betriebsmittel auf Bereich, Schutzart, Versorgung, RCD-Zuordnung und Leitungslage bezogen. Besonders wichtig ist die Abgrenzung: Ein Waschbecken erzeugt nicht automatisch einen Schutzbereich nach Teil 701. Die Lage einer Steckdose zum Waschbecken ist deshalb nicht dieselbe Frage wie ihre Lage zu Wanne oder Dusche; Spritzwasser, Herstellerangaben und örtliche Anforderungen bleiben trotzdem zu berücksichtigen.'
    ],
    diagramCaption: 'Schematische Drauf- und Seitenansicht: Wannenbereiche mit 0,60-m-Zone 2 sowie bodengleiche Dusche mit Bereich 1 bis 1,20 m und ohne Bereich 2.',
    diagram: `<svg viewBox="0 0 600 320" role="img" aria-labelledby="bath-title bath-desc" xmlns="http://www.w3.org/2000/svg">
      <title id="bath-title">Schutzbereiche in Badewanne und bodengleicher Dusche</title><desc id="bath-desc">Links Draufsicht und Seitenansicht der Badewanne mit Bereich 0 rot, Bereich 1 orange, Bereich 2 gelb, 0,60 Meter und 2,25 Meter. Rechts bodengleiche Dusche ohne Abtrennung mit Bereich 1 bis 1,20 Meter um den Brausekopf und ohne Bereich 2.</desc>
      <rect width="600" height="320" rx="12" fill="#f2f5f2"/>
      <text x="22" y="24" fill="#31453a" font-size="13" font-weight="700">Badewanne · Draufsicht</text>
      <rect x="18" y="37" width="260" height="190" rx="8" fill="#f5dc8e" stroke="#c49a28" stroke-width="2"/><text x="28" y="56" fill="#6c5416" font-size="10" font-weight="700">Bereich 2</text>
      <rect x="52" y="68" width="192" height="130" rx="24" fill="#ef9d59" stroke="#c66d31" stroke-width="2"/><text x="63" y="88" fill="#743d1f" font-size="10" font-weight="700">Bereich 1</text>
      <rect x="102" y="103" width="92" height="76" rx="25" fill="#d95a55" stroke="#a63835" stroke-width="2"/><text x="148" y="145" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">Bereich 0</text>
      <path d="M52 207v9m192-9v9m-192-5h192" stroke="#394a42" stroke-width="2"/><path d="M52 212l7-4v8zM244 212l-7-4v8z" fill="#394a42"/><text x="148" y="225" text-anchor="middle" fill="#394a42" font-size="9">0,60 m Bereich 2</text>
      <text x="22" y="249" fill="#52625a" font-size="9">Bereiche in der Draufsicht; Wand-/Abtrennungsregeln beachten.</text>
      <text x="310" y="24" fill="#31453a" font-size="13" font-weight="700">Bodengleiche Dusche · Draufsicht</text>
      <rect x="309" y="37" width="274" height="190" rx="8" fill="#fff" stroke="#cbd7d0" stroke-width="2"/>
      <circle cx="444" cy="130" r="103" fill="#ef9d59" stroke="#c66d31" stroke-width="2"/><text x="444" y="70" text-anchor="middle" fill="#743d1f" font-size="10" font-weight="700">Bereich 1</text>
      <circle cx="444" cy="130" r="24" fill="#d95a55" stroke="#a63835" stroke-width="2"/><text x="444" y="134" text-anchor="middle" fill="#fff" font-size="8" font-weight="700">Kopf</text>
      <path d="M444 130h103" stroke="#394a42" stroke-width="2"/><path d="M547 130l-7-4v8z" fill="#394a42"/><text x="497" y="121" text-anchor="middle" fill="#394a42" font-size="9">1,20 m</text>
      <text x="444" y="216" text-anchor="middle" fill="#52625a" font-size="9">Bereich 2 entfällt</text>
      <rect x="18" y="266" width="565" height="40" rx="6" fill="#fff" stroke="#cbd7d0"/>
      <text x="30" y="282" fill="#31453a" font-size="10" font-weight="700">Seitenansicht: Höhe der Bereiche 0 / 1 / 2 bis 2,25 m ab Fertigfußboden</text>
      <path d="M40 297h210M40 297v-12m210 12v-12" stroke="#607168" stroke-width="2"/><path d="M251 297v-18m-5 5 5-5 5 5" fill="none" stroke="#607168" stroke-width="2"/><text x="265" y="295" fill="#52625a" font-size="9">2,25 m</text>
      <text x="402" y="296" fill="#a63835" font-size="9">0</text><text x="430" y="296" fill="#a85a25" font-size="9">1</text><text x="458" y="296" fill="#806014" font-size="9">2</text><text x="486" y="296" fill="#52625a" font-size="9">(nur Wanne)</text>
    </svg>`,
    practice: {
      context: 'Eine 230-V-Steckdose für den Föhn soll 0,50 m neben dem Waschbecken und 0,75 m neben der Außenkante einer Badewanne montiert werden. Entscheidend für Teil 701 ist die Schutzbereichsgeometrie der Wanne oder Dusche; das Waschbecken selbst definiert keinen Bereich 0, 1 oder 2.',
      calculation: [
        'Badewanne: Bereich 2 reicht im üblichen Fall 0,60 m horizontal über Bereich 1 hinaus. 0,75 m − 0,60 m = 0,15 m Abstand außerhalb dieser äußeren Bereichsgrenze.',
        'Waschbecken: 0,50 m Abstand allein erzeugt keinen Schutzbereich nach DIN VDE 0100-701. Spritzwasser und die Eignung des Betriebsmittels sind dennoch zu beurteilen.',
        'Schutzmaßnahme: Alle von Teil 701 erfassten Stromkreise müssen den geforderten zusätzlichen RCD-Schutz mit IΔn ≤ 30 mA erhalten.'
      ],
      conclusion: 'Unter der Annahme, dass die 0,75 m ab Wannenaußenkante horizontal gemessen sind, keine Dusche zusätzliche Bereiche definiert und die Steckdose außerhalb aller Schutzbereiche liegt, ist die Position grundsätzlich außerhalb von Bereich 2. Damit ist sie nicht allein wegen der 0,50 m zum Waschbecken unzulässig. Vor Montage die Maße in der fertigen Raumgeometrie, mögliche Abtrennungen, Spritzwasser, Schutzart, Stromkreis-RCD und die Ausgabe 2025-06 prüfen. Innerhalb der Schutzbereiche gelten die deutlich strengeren Anforderungen an zulässige Betriebsmittel und Versorgung.'
    },
    questions: [
      { question: 'Welche Mindest-Schutzarten gelten typischerweise in Bereich 0 sowie in Bereich 1 und 2?', answer: 'Im Bereich 0 mindestens IPX7, in den Bereichen 1 und 2 mindestens IPX4. Wenn Wasserstrahlen zur Reinigung zu erwarten sind, kann IPX5 erforderlich sein. Einbau, Dichtungen und Leitungseinführungen müssen die Schutzart erhalten.', norm: 'DIN VDE 0100-701, Ausgabe 2025-06; Betriebsmittel- und Einbauanforderungen.' },
      { question: 'Wie wird bei einer bodengleichen Dusche ohne Wanne oder feste Abtrennung Bereich 1 abgegrenzt?', answer: 'Nach der hier behandelten Ausgabe 2025-06 erstreckt sich Bereich 1 horizontal bis 1,20 m um den Brausekopf; ein Bereich 2 entfällt in dieser Konfiguration. Höhen- und Bezugspunktdetails müssen anhand der aktuellen Normzeichnung geprüft werden.', norm: 'DIN VDE 0100-701, Ausgabe 2025-06.' },
      { question: 'Darf die Föhnsteckdose allein wegen 0,50 m Abstand zum Waschbecken als außerhalb der Schutzbereiche gelten?', answer: 'Der Abstand zum Waschbecken definiert keinen Bereich nach Teil 701. Die Lage ist stattdessen von Wanne und Dusche aus geometrisch zu bestimmen. Bei 0,75 m ab Wannenaußenkante liegt sie im üblichen Fall 0,15 m außerhalb der 0,60-m-Ausdehnung von Bereich 2; zusätzlich sind andere Duschen, Abtrennungen, Spritzwasser und der geforderte 30-mA-RCD-Schutz zu prüfen.', norm: 'DIN VDE 0100-701, Ausgabe 2025-06; zusätzlicher Schutz durch RCD mit IΔn ≤ 30 mA.' }
    ]
  }
];

const voltageCalculatorMarkup = `<section class="guide-chapter guide-voltage-calculator" id="guide-voltage-calculator">
  <header class="guide-chapter-header"><p class="eyebrow">PRAXISWERKZEUG · KUPFER · ÜBERSCHLAG</p><h2>Spannungsfall- & Querschnitts-Rechner</h2><p>Berechnet den ohmschen Spannungsfall und schlägt für das 3-%-Ziel den nächstgrößeren angebotenen Querschnitt vor.</p></header>
  <div class="calculator-layout">
    <form class="calculator-form" id="guide-voltage-form">
      <label class="assistant-field">System<select data-voltage-field="system"><option value="230">230 V Wechselstrom</option><option value="400">400 V Drehstrom</option></select></label>
      <label class="assistant-field">Strom I · A<input type="text" inputmode="decimal" value="16" data-voltage-field="current"></label>
      <label class="assistant-field">Einfache Leitungslänge l · m<input type="text" inputmode="decimal" value="35" data-voltage-field="length"></label>
      <label class="assistant-field">Querschnitt A · mm²<select data-voltage-field="section"><option>1,5</option><option>2,5</option><option>4</option><option>6</option><option>10</option><option>16</option></select></label>
      <label class="assistant-field">cos φ<input type="text" inputmode="decimal" value="1,0" data-voltage-field="cosphi"></label>
    </form>
    <section class="result-panel" aria-live="polite" aria-atomic="true">
      <div class="result-status neutral" data-voltage-status><span class="status-dot"></span><span data-voltage-message>Werte eingeben</span></div>
      <div class="result-primary"><span>Spannungsfall ΔU</span><strong><span data-voltage-result>–</span> <small>V</small></strong></div>
      <div class="result-values"><div><span>Relativer Spannungsfall</span><strong data-voltage-percent>– %</strong></div><div><span>3-%-Querschnittsziel</span><strong data-voltage-minimum>–</strong></div></div>
      <p class="result-note" data-voltage-note>Überschlägige Rechnung mit κ = 56 m/(Ω·mm²) für Kupfer. Reaktanz, Betriebstemperatur und Verlegebedingungen gesondert bewerten.</p>
    </section>
  </div>
</section>`;

function parseVoltageNumber(value) {
  const normalized = String(value ?? '').trim().replace(',', '.');
  if (!normalized) return Number.NaN;
  return Number(normalized);
}

function updateVoltageCalculator(form) {
  const root = form.closest('.guide-voltage-calculator');
  if (!root) return;
  const system = Number(form.querySelector('[data-voltage-field="system"]').value);
  const current = parseVoltageNumber(form.querySelector('[data-voltage-field="current"]').value);
  const length = parseVoltageNumber(form.querySelector('[data-voltage-field="length"]').value);
  const section = parseVoltageNumber(form.querySelector('[data-voltage-field="section"]').value);
  const cosphi = parseVoltageNumber(form.querySelector('[data-voltage-field="cosphi"]').value);
  const status = root.querySelector('[data-voltage-status]');
  const message = root.querySelector('[data-voltage-message]');
  const result = root.querySelector('[data-voltage-result]');
  const percentOutput = root.querySelector('[data-voltage-percent]');
  const minimumOutput = root.querySelector('[data-voltage-minimum]');
  const note = root.querySelector('[data-voltage-note]');
  const values = [current, length, section, cosphi];
  if (values.some((value) => !Number.isFinite(value)) || current <= 0 || length <= 0 || section <= 0 || cosphi < 0 || cosphi > 1) {
    status.className = 'result-status neutral';
    message.textContent = 'Gültige Werte eingeben (cos φ: 0 bis 1)';
    result.textContent = '–';
    percentOutput.textContent = '– %';
    minimumOutput.textContent = '–';
    note.textContent = 'Strom, Länge und Querschnitt müssen größer 0 sein; cos φ liegt zwischen 0 und 1.';
    return;
  }
  const factor = system === 400 ? Math.sqrt(3) : 2;
  const voltageDrop = factor * length * current * cosphi / (56 * section);
  const percent = voltageDrop / system * 100;
  const format = (value, digits = 2) => new Intl.NumberFormat('de-DE', { maximumFractionDigits: digits }).format(value);
  result.textContent = format(voltageDrop);
  percentOutput.textContent = `${format(percent)} %`;
  status.className = 'result-status';
  if (percent <= 3) {
    status.classList.add('pass');
    message.textContent = 'Im 3-%-Planungsziel';
    note.textContent = `ΔU = ${system === 400 ? '√3' : '2'} × l × I × cos φ / (κ × A), κ = 56 m/(Ω·mm²). Der berechnete Spannungsfall bleibt innerhalb 3 %.`;
  } else if (percent <= 4) {
    status.classList.add('warn');
    message.textContent = 'Über 3 % · Grenzbereich bis 4 %';
    note.textContent = 'Der 3-%-Richtwert ist überschritten. Ob der Wert innerhalb eines für den gesamten Installationsweg zulässigen 4-%-Rahmens liegt, hängt vom Mess-/Planungsabschnitt und der anzuwendenden Norm ab.';
  } else {
    status.classList.add('fail');
    message.textContent = 'Über 4 % · Querschnitt prüfen';
    note.textContent = 'Der überschlägige Spannungsfall liegt über 4 %. Stromkreisaufbau, Leitungslänge, Querschnitt und Verlegung neu dimensionieren.';
  }
  const sections = [1.5, 2.5, 4, 6, 10, 16];
  const minimum = sections.find((candidate) => factor * length * current * cosphi / (56 * candidate) / system * 100 <= 3);
  minimumOutput.textContent = minimum ? `${format(minimum, 1)} mm²` : '> 16 mm²';
  if (percent > 3) note.textContent += minimum ? ` Für höchstens 3 %: mindestens ${format(minimum, 1)} mm² aus der angebotenen Auswahl.` : ' Auch 16 mm² überschreitet 3 %; weitere Dimensionierung erforderlich.';
}

function installVoltageCalculator() {
  const guideRoot = document.querySelector('#guide-content');
  if (!guideRoot) return;
  const insertCalculator = () => {
    if (guideRoot.querySelector('#guide-voltage-calculator')) return;
    guideRoot.insertAdjacentHTML('afterbegin', voltageCalculatorMarkup);
    const form = guideRoot.querySelector('#guide-voltage-form');
    updateVoltageCalculator(form);
  };
  const observer = new MutationObserver(insertCalculator);
  observer.observe(guideRoot, { childList: true });
  guideRoot.addEventListener('input', (event) => {
    const form = event.target.closest('#guide-voltage-form');
    if (form) updateVoltageCalculator(form);
  });
  guideRoot.addEventListener('change', (event) => {
    const form = event.target.closest('#guide-voltage-form');
    if (form) updateVoltageCalculator(form);
  });
}

installVoltageCalculator();