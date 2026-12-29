import type { CEFRLevel } from "@/types/learning";

type Item = [
  prompt: string,
  options: string[] | null,
  correctIndex: number,
  proofLine: number,
  explanation: string,
];
function part(title: string, lines: string[], items: Item[], plays = 2) {
  return {
    title,
    lines,
    plays,
    questions: items.map(
      ([prompt, options, correctIndex, line, explanation]) => ({
        prompt,
        options: options ?? ["Richtig", "Falsch"],
        correctIndex,
        explanation,
        proofQuoteDe: lines[line - 1],
      }),
    ),
  };
}
export type ExamPart = ReturnType<typeof part>;
function task(
  id: string,
  title: string,
  promptDe: string,
  bullets: string[],
  targetWords = 0,
) {
  return { id, title, promptDe, bullets, targetWords };
}
export type ExamTask = ReturnType<typeof task>;
type Mock = {
  title: string;
  Lesen: ExamPart[];
  Hören: ExamPart[];
  Schreiben: ExamTask[];
  Sprechen: ExamTask[];
  minutes: Record<"Lesen" | "Hören" | "Schreiben" | "Sprechen", number>;
};
export const mocks: Record<CEFRLevel, Mock> = {
  A1: {
    title: "Start Deutsch 1",
    minutes: { Lesen: 15, Hören: 10, Schreiben: 15, Sprechen: 5 },
    Lesen: [
      part(
        "Nachricht von Eva",
        [
          "Hallo Kim, am Samstag mache ich eine kleine Party.",
          "Wir treffen uns um drei bei mir und gehen dann zusammen in den Park.",
          "Bring bitte eine Decke mit.",
          "Getränke kauft mein Bruder.",
          "Bis bald! Eva",
        ],
        [
          [
            "Wo treffen sich die Freunde zuerst?",
            ["Im Park", "Bei Eva", "Beim Bruder"],
            1,
            2,
            "They meet at Eva’s before walking to the park.",
          ],
          [
            "Kim soll etwas zu trinken kaufen.",
            null,
            1,
            4,
            "Eva’s brother buys the drinks.",
          ],
          [
            "Was braucht Eva von Kim?",
            ["Eine Decke", "Einen Kuchen", "Ein Glas"],
            0,
            3,
            "Eva asks Kim to bring a blanket.",
          ],
        ],
      ),
      part(
        "Aushang im Waschraum",
        [
          "Liebe Nachbarn, die Waschmaschine ist kaputt.",
          "Ab Donnerstag können Sie wieder waschen.",
          "Der Trockner funktioniert auch heute.",
          "Bitte schließen Sie nach dem Waschen die Tür.",
        ],
        [
          [
            "Man kann heute Wäsche trocknen.",
            null,
            0,
            3,
            "The dryer still works.",
          ],
          [
            "Wann kann man wieder waschen?",
            ["Heute Abend", "Am Mittwoch", "Ab Donnerstag"],
            2,
            2,
            "Ab marks the first available day.",
          ],
        ],
      ),
    ],
    Hören: [
      part(
        "Am Telefon",
        [
          "Hallo Leon, hier ist Sara.",
          "Wir gehen heute nicht ins Kino.",
          "Ich muss bis sieben arbeiten.",
          "Komm doch um acht zum Essen zu mir.",
          "Ich mache Pizza.",
        ],
        [
          [
            "Sara und Leon gehen heute ins Kino.",
            null,
            1,
            2,
            "Sara cancels the cinema plan.",
          ],
          [
            "Wann soll Leon kommen?",
            ["Um sieben", "Um acht", "Um neun"],
            1,
            4,
            "Seven is when work ends. Leon should arrive at eight.",
          ],
        ],
      ),
      part(
        "Am Bahnhof",
        [
          "Achtung, der Zug nach Bonn fährt heute von Gleis fünf ab.",
          "Auf Gleis zwei steht der Zug nach Köln.",
          "Der Zug nach Bonn hat zehn Minuten Verspätung.",
          "Fahrkarten gibt es am Automaten neben der Treppe.",
        ],
        [
          [
            "Wo fährt der Zug nach Bonn ab?",
            ["Gleis zwei", "Gleis zehn", "Gleis fünf"],
            2,
            1,
            "Platform two is for Cologne.",
          ],
          [
            "Der Zug nach Bonn ist pünktlich.",
            null,
            1,
            3,
            "It leaves ten minutes late.",
          ],
          [
            "Wo ist der Automat?",
            ["Neben der Treppe", "Im Zug", "Vor dem Bahnhof"],
            0,
            4,
            "The machine is next to the stairs.",
          ],
        ],
      ),
    ],
    Schreiben: [
      task(
        "mock-a1-w",
        "Nachricht",
        "Sie sind neu in der Stadt. Schreiben Sie Ihrer Freundin Ida.",
        [
          "Wo wohnen Sie jetzt?",
          "Wie ist die Wohnung?",
          "Laden Sie Ida für Sonntag ein.",
        ],
        35,
      ),
    ],
    Sprechen: [
      task(
        "mock-a1-s",
        "Kennenlernen",
        "Stellen Sie sich mit Namen, Herkunft und Wohnort vor. Beantworten Sie dann die Fragen.",
        [
          "Was machen Sie am Wochenende?",
          "Welche Sprachen sprechen Sie?",
          "Was essen Sie gern?",
        ],
      ),
    ],
  },
  A2: {
    title: "Goethe A2",
    minutes: { Lesen: 20, Hören: 15, Schreiben: 20, Sprechen: 8 },
    Lesen: [
      part(
        "Ausflug an den See",
        [
          "Liebe Kursteilnehmer, wegen der Baustelle fahren wir am Freitag mit dem Bus statt mit dem Fahrrad zum See.",
          "Wir treffen uns um neun vor der Schule, nicht wie geplant am Markt.",
          "Die Fahrkarten bezahlt die Schule.",
          "Das Café am See hat noch geschlossen, deshalb bringen Sie bitte ein Mittagessen mit.",
          "Um vier sind wir zurück.",
        ],
        [
          [
            "Warum nimmt die Gruppe den Bus?",
            [
              "Es regnet.",
              "Es gibt Bauarbeiten.",
              "Die Fahrräder sind kaputt.",
            ],
            1,
            1,
            "Construction makes them change transport.",
          ],
          [
            "Die Gruppe trifft sich am Markt.",
            null,
            1,
            2,
            "The school replaces the original meeting point.",
          ],
          [
            "Was müssen die Teilnehmer selbst mitbringen?",
            ["Fahrkarten", "Fahrräder", "Essen"],
            2,
            4,
            "The café is closed, so everyone needs a packed lunch.",
          ],
        ],
      ),
      part(
        "Tauschbörse im Viertel",
        [
          "Am Sonntag können Sie im Jugendhaus Kleidung tauschen.",
          "Wir nehmen nur saubere Sachen für Kinder an.",
          "Bitte geben Sie Ihre Kleidung schon am Samstag zwischen zehn und zwölf ab.",
          "Für jedes Stück bekommen Sie eine Karte, die Sie am Sonntag gegen ein anderes Kleidungsstück tauschen können.",
          "Wer nichts mitbringt, kann am Nachmittag für zwei Euro pro Stück einkaufen.",
        ],
        [
          [
            "Was kann man abgeben?",
            ["Kinderhosen", "Damenmäntel", "Spielzeug"],
            0,
            2,
            "Only children’s clothing is accepted.",
          ],
          [
            "Die Abgabe ist am Sonntagmorgen.",
            null,
            1,
            3,
            "Drop-off takes place on Saturday.",
          ],
          [
            "Auch ohne Tauschkarte kann man etwas bekommen.",
            null,
            0,
            5,
            "Visitors without items can buy clothing in the afternoon.",
          ],
        ],
      ),
    ],
    Hören: [
      part(
        "In der Praxis",
        [
          "Guten Tag, ich habe morgen einen Termin bei Frau Doktor Hahn, aber ich muss arbeiten.",
          "Wir haben am Dienstag um elf oder am Donnerstag um drei noch etwas frei.",
          "Dienstag geht leider nicht, ich nehme den Termin am Donnerstag.",
          "Gut, dann kommen Sie bitte schon um Viertel vor drei.",
          "Wir brauchen vorher noch Ihre Unterschrift.",
        ],
        [
          [
            "Warum möchte der Patient den Termin ändern?",
            ["Wegen der Arbeit", "Wegen einer Reise", "Wegen der Kinder"],
            0,
            1,
            "He has to work.",
          ],
          [
            "Der neue Termin ist am Dienstag.",
            null,
            1,
            3,
            "He chooses Thursday.",
          ],
          [
            "Wann soll er in der Praxis sein?",
            ["Um elf", "Um Viertel vor drei", "Um drei"],
            1,
            4,
            "He should arrive fifteen minutes early.",
          ],
        ],
      ),
      part(
        "Im Kaufhaus",
        [
          "Liebe Kunden, heute feiern wir unseren Geburtstag.",
          "Im zweiten Stock kosten alle Sportschuhe nur die Hälfte.",
          "Die Modenschau beginnt erst um fünf, also eine Stunde später als geplant.",
          "Kinder können in dieser Zeit im Erdgeschoss kostenlos basteln.",
          "Unser Restaurant ist bis acht geöffnet.",
        ],
        [
          [
            "Was ist heute billiger?",
            ["Alle Schuhe", "Sporttaschen", "Sportschuhe"],
            2,
            2,
            "Only athletic shoes are half price.",
          ],
          [
            "Wann beginnt die Modenschau jetzt?",
            ["Um fünf", "Um vier", "Um acht"],
            0,
            3,
            "Five is the revised starting time.",
          ],
          [
            "Für das Basteln zahlen die Kinder nichts.",
            null,
            0,
            4,
            "Kostenlos means free of charge.",
          ],
        ],
      ),
    ],
    Schreiben: [
      task(
        "mock-a2-w",
        "Ein neuer Termin",
        "Sie haben Freunde zum Abendessen eingeladen. Schreiben Sie ihnen eine Nachricht.",
        [
          "Erklären Sie, warum Freitag nicht passt.",
          "Schlagen Sie einen neuen Tag und eine Uhrzeit vor.",
          "Bitten Sie um eine Antwort und sagen Sie, was die Gäste mitbringen können.",
        ],
        60,
      ),
    ],
    Sprechen: [
      task(
        "mock-a2-s",
        "Freizeit und Planung",
        "Erzählen Sie von Ihrer Freizeit. Planen Sie dann mit einem Freund einen Ausflug.",
        [
          "Was machen Sie nach der Arbeit und mit wem?",
          "Schlagen Sie einen Treffpunkt und eine Uhrzeit vor.",
          "Fragen Sie nach den Kosten und finden Sie eine Lösung für schlechtes Wetter.",
        ],
      ),
    ],
  },
  B1: {
    title: "Day 210 · Goethe B1",
    minutes: { Lesen: 25, Hören: 20, Schreiben: 30, Sprechen: 10 },
    Lesen: [
      part(
        "Die Werkstatt zieht um",
        [
          "Seit drei Jahren reparieren Freiwillige im Stadtteil West gemeinsam mit Besuchern defekte Haushaltsgeräte.",
          "Was als kleines Treffen in einem Keller begann, hat inzwischen eine Warteliste.",
          "Weil der bisherige Raum für die vielen Interessierten zu eng geworden ist, zieht die Gruppe im Mai in die alte Post.",
          "Dort wird es erstmals einen eigenen Bereich für Fahrräder geben.",
          "Die Helfer verlangen für ihre Arbeit kein Geld, Ersatzteile bezahlen die Besucher jedoch selbst.",
          "Wer ein Gerät abgeben und später abholen möchte, ist hier falsch.",
          "Ziel ist es, dass die Besitzer beim nächsten Mal einfache Fehler selbst beheben können.",
        ],
        [
          [
            "Warum zieht die Gruppe um?",
            [
              "Die Miete steigt.",
              "Sie braucht mehr Platz.",
              "Die Post sucht Helfer.",
            ],
            1,
            3,
            "The old space cannot accommodate everyone.",
          ],
          [
            "Schon im Keller gab es eine eigene Fahrradabteilung.",
            null,
            1,
            4,
            "Erstmals makes the bicycle area a new feature.",
          ],
          [
            "Wofür müssen Besucher aufkommen?",
            ["Für die Arbeitszeit", "Für den Eintritt", "Für neue Teile"],
            2,
            5,
            "Visitors cover parts, not labor.",
          ],
          [
            "Die Besucher sollen selbstständiger werden.",
            null,
            0,
            7,
            "The goal is independent repairs in future.",
          ],
        ],
      ),
      part(
        "E-Mail der Bibliothek",
        [
          "Liebe Mitglieder, ab August können Sie unsere Gruppenräume auch außerhalb der normalen Öffnungszeiten nutzen.",
          "Voraussetzung ist, dass Sie einmal an einer kurzen Einführung vor Ort teilnehmen.",
          "Danach schalten wir Ihren Ausweis innerhalb von zwei Werktagen für die Eingangstür frei.",
          "Reservierungen sind höchstens sieben Tage im Voraus möglich.",
          "Falls Sie verhindert sind, sagen Sie bitte spätestens zwei Stunden vor Beginn online ab.",
          "Wer zweimal ohne Absage fehlt, kann einen Monat lang keinen Raum buchen.",
          "Die Ausleihe von Büchern bleibt davon unberührt.",
        ],
        [
          [
            "Was ist vor der ersten Nutzung erforderlich?",
            [
              "Eine Einweisung in der Bibliothek",
              "Ein neuer Ausweis",
              "Eine schriftliche Prüfung",
            ],
            0,
            2,
            "The introduction must take place on site.",
          ],
          [
            "Man kann einen Raum zwei Wochen vorher buchen.",
            null,
            1,
            4,
            "Seven days is the maximum.",
          ],
          [
            "Wie soll man eine Reservierung stornieren?",
            ["Vor Ort", "Im Internet", "Telefonisch"],
            1,
            5,
            "The notice asks members to cancel online.",
          ],
          [
            "Gesperrte Personen dürfen weiterhin Bücher ausleihen.",
            null,
            0,
            7,
            "The restriction applies only to room bookings.",
          ],
        ],
      ),
    ],
    Hören: [
      part(
        "Stadtradio · Interview",
        [
          "Frau Berg, Sie vermitteln Gärten an Menschen ohne eigenes Grundstück. Wie kamen Sie auf die Idee?",
          "Mein Vater wollte sein Gemüsebeet behalten, konnte es aber nach einer Operation nicht mehr allein pflegen.",
          "Eine Studentin aus der Nachbarschaft half ihm und durfte dafür einen Teil der Ernte mitnehmen.",
          "Und heute suchen Sie solche Paare über das Internet?",
          "Ja, aber bevor wir jemanden vermitteln, besuchen wir die Gartenbesitzer persönlich.",
          "Was führt am häufigsten zu Problemen?",
          "Meist haben beide Seiten unterschiedliche Vorstellungen davon, wie oft man sich um den Garten kümmern soll.",
          "Deshalb empfehlen wir, gleich am Anfang feste Zeiten schriftlich zu vereinbaren.",
        ],
        [
          [
            "Was gab den Anstoß für das Projekt?",
            [
              "Ein Studium",
              "Ein Problem in der Familie",
              "Ein Zeitungsartikel",
            ],
            1,
            2,
            "Her father needed help after surgery.",
          ],
          [
            "Die Studentin bekam für ihre Hilfe Gemüse.",
            null,
            0,
            3,
            "She received part of the harvest.",
          ],
          [
            "Die Vermittlung findet ausschließlich online statt.",
            null,
            1,
            5,
            "The group also visits owners in person.",
          ],
          [
            "Worüber sollte man sich im Voraus einigen?",
            [
              "Über den Verkaufspreis",
              "Über die Gemüsesorten",
              "Über den Zeitplan",
            ],
            2,
            8,
            "A written schedule avoids conflicting expectations.",
          ],
        ],
      ),
      part(
        "Nach dem Umzug",
        [
          "Jonas, hast du den Transporter schon zurückgebracht?",
          "Noch nicht, die Tankstelle an der Ecke war geschlossen.",
          "Im Vertrag steht doch, dass wir ihn vollgetankt abgeben müssen.",
          "Ja, ich fahre gleich zu der am Ring. Könntest du inzwischen die Schlüssel für die alte Wohnung abgeben?",
          "Die Vermieterin hat gerade angerufen und die Übergabe auf morgen verschoben.",
          "Dann könnten wir heute noch das Regal aufbauen.",
          "Lieber nicht, nach acht dürfen wir hier nicht mehr bohren.",
          "Stimmt, dann packen wir wenigstens die Bücher aus.",
        ],
        [
          [
            "Warum hat Jonas den Wagen noch?",
            [
              "Er muss noch tanken.",
              "Er wartet auf die Schlüssel.",
              "Er muss Möbel holen.",
            ],
            0,
            2,
            "The nearby filling station was closed.",
          ],
          [
            "Der Wagen darf mit leerem Tank zurückgegeben werden.",
            null,
            1,
            3,
            "The contract requires a full tank.",
          ],
          [
            "Wer hat den Termin für die Wohnungsübergabe geändert?",
            ["Jonas", "Die Vermieterin", "Der Autovermieter"],
            1,
            5,
            "The landlady moved the appointment to tomorrow.",
          ],
          [
            "Die beiden wollen jetzt Bücher auspacken.",
            null,
            0,
            8,
            "They settle on a quiet task instead of drilling.",
          ],
        ],
      ),
    ],
    Schreiben: [
      task(
        "mock-b1-w1",
        "Forumsbeitrag",
        "Im Stadtforum geht es um kostenlose Busfahrten am Samstag. Schreiben Sie Ihre Meinung.",
        [
          "Schildern Sie eine persönliche Erfahrung.",
          "Begründen Sie Ihre Position.",
          "Gehen Sie auf einen möglichen Nachteil ein.",
        ],
        100,
      ),
      task(
        "mock-b1-w2",
        "Formelle Nachricht",
        "Sie können nicht an der Bürgerversammlung teilnehmen. Schreiben Sie an Frau Özdemir.",
        [
          "Entschuldigen Sie sich.",
          "Nennen Sie den Grund.",
          "Bitten Sie um das Protokoll.",
        ],
        40,
      ),
    ],
    Sprechen: [
      task(
        "mock-b1-s",
        "Kurzvortrag und Gespräch",
        "Halten Sie einen dreiminütigen Vortrag zum Thema „Lernen mit Videos“. Beantworten Sie anschließend die Diskussionsfragen.",
        [
          "Beschreiben Sie Ihre Erfahrungen und die Situation in Ihrem Land.",
          "Nennen Sie Vor- und Nachteile und ziehen Sie ein Fazit.",
          "Können Videos einen Kurs ersetzen? Warum?",
          "Wie erkennt man ein gutes Lernvideo?",
        ],
      ),
    ],
  },
  B2: {
    title: "Goethe-Zertifikat B2",
    minutes: { Lesen: 35, Hören: 25, Schreiben: 75, Sprechen: 30 },
    Lesen: [
      part(
        "Leitartikel · Wem gehört der Gehweg?",
        [
          "Ein paar Tische vor dem Café, ein Aufsteller vor der Buchhandlung, dazwischen die Räder des Lieferdienstes. Was auf den ersten Blick wie ein lebendiges Viertel wirkt, kann für Menschen mit Rollator zum Hindernislauf werden.",
          "Der Vorschlag, jede gewerbliche Nutzung der Gehwege zu untersagen, greift dennoch zu kurz.",
          "Gerade die kleinen Geschäfte sorgen abends dafür, dass sich auch diejenigen auf die Straße trauen, die menschenleere Plätze meiden.",
          "Problematisch ist weniger die Zahl der erteilten Genehmigungen als die Tatsache, dass ihre Einhaltung kaum überprüft wird.",
          "Eine auf dem Papier freigehaltene Gasse nützt niemandem, wenn die Stühle schon beim ersten Andrang wieder darin stehen.",
          "Statt die Gebühren pauschal anzuheben, sollte die Stadt einen Teil der bisherigen Einnahmen für Kontrollen zu Stoßzeiten einsetzen.",
          "Ob die Regelung etwas taugt, entscheidet sich schließlich am Samstagnachmittag und nicht bei der Abnahme vor Ladenöffnung.",
        ],
        [
          [
            "Welche Haltung nimmt die Autorin zu einem generellen Verbot ein?",
            [
              "Sie hält es für unvermeidbar.",
              "Sie vermisst eine differenzierte Lösung.",
              "Sie fordert es nur für den Abend.",
            ],
            1,
            2,
            "Greift zu kurz dismisses a blanket ban as too simplistic.",
          ],
          [
            "Welchen Nutzen schreibt sie den Läden zu?",
            [
              "Sie können das Sicherheitsgefühl stärken.",
              "Sie reduzieren den Lieferverkehr.",
              "Sie finanzieren öffentliche Sitzplätze.",
            ],
            0,
            3,
            "A lively street encourages people who avoid deserted spaces.",
          ],
          [
            "Wo liegt für sie das eigentliche Versäumnis?",
            [
              "Bei der Vergabe zu vieler Lizenzen",
              "Bei der Planung zu enger Straßen",
              "Bei der Durchsetzung bestehender Auflagen",
            ],
            2,
            4,
            "She distinguishes enforcement from the number of permits.",
          ],
          [
            "Wie sollte die Stadt die Kontrollen finanzieren?",
            [
              "Durch eine Sonderabgabe",
              "Aus bereits erhobenen Gebühren",
              "Mit freiwilligen Beiträgen",
            ],
            1,
            6,
            "She proposes redirecting existing revenue.",
          ],
        ],
      ),
      part(
        "Interne Mitteilung · Fortbildungsbudget",
        [
          "Die bislang je Abteilung vergebenen Fortbildungsmittel werden ab Januar in einem gemeinsamen Fonds gebündelt.",
          "Damit soll verhindert werden, dass Anträge allein deshalb scheitern, weil das Budget eines kleinen Teams bereits ausgeschöpft ist.",
          "An die Stelle des Eingangsdatums tritt bei der Auswahl der erwartete Nutzen für mehrere Arbeitsbereiche.",
          "Eine Absage im laufenden Quartal schließt eine erneute Bewerbung ausdrücklich nicht aus.",
          "Ausgenommen von dem Verfahren bleiben gesetzlich vorgeschriebene Schulungen, deren Kosten weiterhin unmittelbar der jeweiligen Kostenstelle zugeordnet werden.",
          "Eine verbindliche Anmeldung beim Anbieter darf erst nach schriftlicher Bewilligung erfolgen.",
          "Auch eine mündliche Zusage der Teamleitung begründet keinen Anspruch auf Erstattung.",
        ],
        [
          [
            "Was verschafft Anträgen künftig einen Vorteil?",
            [
              "Eine frühe Einreichung",
              "Die Größe des Teams",
              "Ein abteilungsübergreifender Mehrwert",
            ],
            2,
            3,
            "Benefit across teams replaces submission order.",
          ],
          [
            "Welche Veranstaltungen werden separat abgerechnet?",
            [
              "Gesetzlich verpflichtende Kurse",
              "Wiederholt beantragte Seminare",
              "Angebote für Führungskräfte",
            ],
            0,
            5,
            "Mandatory training remains with the respective cost center.",
          ],
          [
            "Wann darf man einen Kurs verbindlich buchen?",
            [
              "Sobald die Leitung zustimmt",
              "Nach schriftlicher Genehmigung",
              "Zu Beginn des Quartals",
            ],
            1,
            6,
            "Verbal approval is insufficient.",
          ],
        ],
      ),
      part(
        "Drei Stimmen · Reparatur statt Neukauf",
        [
          "A · Maja: Mein Telefon ließe sich durchaus öffnen. Solange der Hersteller jedoch nach drei Jahren keine Sicherheitsupdates mehr liefert, bringt mir selbst ein neuer Akku wenig.",
          "B · Deniz: Die Werkstatt um die Ecke hat mir bisher jedes Gerät gerettet. Würde die Stadt einen Teil der Lohnkosten übernehmen, müsste ich beim nächsten Defekt nicht lange rechnen.",
          "C · Ruth: Bei meinem letzten Kauf lag eine ausführliche Anleitung bei. Ob Ersatzteile in fünf Jahren tatsächlich noch lieferbar sind, sollte allerdings schon vor dem Kauf verbindlich feststehen.",
        ],
        [
          [
            "Wer fordert im Voraus eine Garantie für die Teileversorgung?",
            ["Maja", "Deniz", "Ruth"],
            2,
            3,
            "Ruth wants a binding commitment on future spare parts.",
          ],
          [
            "Wer sieht die Nutzungsdauer durch fehlende Softwarepflege begrenzt?",
            ["Maja", "Deniz", "Ruth"],
            0,
            1,
            "Maja focuses on security updates.",
          ],
          [
            "Wer wünscht sich einen öffentlichen Zuschuss zur Reparatur?",
            ["Maja", "Deniz", "Ruth"],
            1,
            2,
            "Deniz suggests municipal support for labor costs.",
          ],
        ],
      ),
    ],
    Hören: [
      part(
        "Durchsage im Kongresszentrum",
        [
          "Eine Mitteilung für die Gäste der Fachtagung zur Stadtentwicklung.",
          "Entgegen der Ankündigung im Programmheft wird der Eröffnungsvortrag aus dem großen Saal ausschließlich ins Foyer übertragen.",
          "Der Saal selbst bleibt wegen einer technischen Überprüfung für das Publikum gesperrt.",
          "Die anschließenden Workshops finden dagegen wie vorgesehen statt.",
          "Falls Sie sich online angemeldet haben, genügt am Eingang der Code auf Ihrem Telefon.",
          "Die gedruckten Teilnahmebescheinigungen erhalten Sie erst im Anschluss an die Abschlussrunde am Informationsstand.",
        ],
        [
          [
            "Wo kann das Publikum den Vortrag verfolgen?",
            ["Im Foyer", "Im großen Saal", "In den Seminarräumen"],
            0,
            2,
            "The hall is the broadcast source. Guests watch in the foyer.",
          ],
          [
            "Was bleibt von der Änderung unberührt?",
            [
              "Die Ausgabe der Bescheinigungen vor Beginn",
              "Der Zugang zum Saal",
              "Der Ablauf der Workshops",
            ],
            2,
            4,
            "Wie vorgesehen confirms the workshops are unchanged.",
          ],
          [
            "Was reicht bei vorheriger Onlineanmeldung aus?",
            [
              "Ein Ausweis",
              "Ein digitaler Code",
              "Ein Ausdruck der Bestätigung",
            ],
            1,
            5,
            "The code on a phone is sufficient.",
          ],
        ],
        1,
      ),
      part(
        "Interview · Ruhe im Büro",
        [
          "Frau Professorin Wolf, in Ihrer Studie schnitten Beschäftigte in offenen Büros überraschend gut ab. Ist die Kritik am Großraumbüro überholt?",
          "Das wäre voreilig. Wir haben ausschließlich Betriebe untersucht, in denen sich die Beschäftigten jederzeit in Einzelräume zurückziehen konnten.",
          "Kam es also vor allem auf die Anzahl der verfügbaren Räume an?",
          "Interessanterweise war weniger die tatsächliche Nutzung als die Gewissheit entscheidend, bei Bedarf ungestört arbeiten zu können.",
          "Wie haben Sie die Konzentration erfasst?",
          "Neben einer Befragung ließen wir die Teilnehmer unter Zeitdruck Fehler in Rechnungen suchen.",
          "Und was hat Sie dabei überrascht?",
          "Obwohl viele das gleichmäßige Geräusch der Lüftung beklagten, sank die Trefferquote vor allem bei verständlichen Gesprächen im Hintergrund.",
          "Nun wollen Sie die Untersuchung ausweiten. Worauf legen Sie den Schwerpunkt?",
          "Wir möchten herausfinden, ob der Effekt auch bei kreativen Aufgaben auftritt.",
        ],
        [
          [
            "Was schränkt die Aussagekraft der Studie ein?",
            [
              "Alle Teilnehmer arbeiteten allein.",
              "Alle Betriebe boten Rückzugsmöglichkeiten.",
              "Nur kleine Firmen nahmen teil.",
            ],
            1,
            2,
            "Only workplaces with private rooms were studied.",
          ],
          [
            "Was war für die Beschäftigten besonders wichtig?",
            [
              "Die Möglichkeit zum Rückzug",
              "Eine feste Raumzuteilung",
              "Die tägliche Dauer der Einzelarbeit",
            ],
            0,
            4,
            "Having a choice mattered more than exercising it.",
          ],
          [
            "Wodurch litt die Leistung am stärksten?",
            [
              "Durch die Lüftung",
              "Durch häufige Raumwechsel",
              "Durch Gespräche, die man mitverfolgen konnte",
            ],
            2,
            8,
            "Reported annoyance and measured accuracy diverged.",
          ],
          [
            "Was soll die Folgestudie klären?",
            [
              "Ob andere Tätigkeiten ähnlich beeinflusst werden",
              "Ob sich die Lüftung verbessern lässt",
              "Ob Büros verkleinert werden sollten",
            ],
            0,
            10,
            "The next study tests whether the effect extends to creative work.",
          ],
        ],
        2,
      ),
      part(
        "Radiodebatte · Leere Ladenlokale",
        [
          "Hier ist Stadtgespräch. Frau Roth vom Gewerbeverein und Herr Kern vom Kulturrat diskutieren heute die Zukunft der Innenstadt. Frau Roth, sollten leer stehende Läden kostenlos an Initiativen vergeben werden?",
          "Vorübergehend gern, aber sobald ein regulärer Mieter gefunden ist, muss der Laden wieder zur Verfügung stehen.",
          "Herr Kern, wäre das für die Kulturszene akzeptabel?",
          "Für eine Ausstellung vielleicht. Wer eine Bühne aufbaut, braucht hingegen mindestens ein Jahr Planungssicherheit.",
          "Frau Roth, könnten feste Laufzeiten die Eigentümer abschrecken?",
          "Ja, wobei auch ich finde, dass die Stadt für die laufenden Nebenkosten aufkommen sollte.",
          "Auch ich bin dafür, dass die Stadt die Nebenkosten übernimmt, Frau Roth. Ich würde allerdings die Auswahl der Projekte einem unabhängigen Gremium überlassen.",
          "Und ich, als Vertreterin des Handels, würde die Anwohner direkt abstimmen lassen.",
        ],
        [
          [
            "Unter welcher Bedingung unterstützt Frau Roth die kostenlose Nutzung?",
            [
              "Nur Verkaufsprojekte werden zugelassen.",
              "Ein regulärer Mietvertrag hat Vorrang.",
              "Der Eigentümer erhält einen Zuschuss.",
            ],
            1,
            2,
            "Roth would return the space to a paying tenant.",
          ],
          [
            "Was hält Herr Kern für aufwendige Projekte für nötig?",
            [
              "Einen festen Zeitraum",
              "Eine Abstimmung im Viertel",
              "Eine städtische Bühne",
            ],
            0,
            4,
            "Building a stage requires at least a year of certainty.",
          ],
          [
            "Worin stimmen beide Gäste überein?",
            [
              "Die Anwohner entscheiden.",
              "Ein Ausschuss wählt die Projekte.",
              "Die Stadt trägt die Nebenkosten.",
            ],
            2,
            7,
            "Kern agrees with Roth about municipal running costs before disagreeing on selection.",
          ],
        ],
        1,
      ),
    ],
    Schreiben: [
      task(
        "mock-b2-w1",
        "Teil 1 · Forumbeitrag",
        "Schreiben Sie einen Forumsbeitrag zum Thema „Erreichbarkeit nach Feierabend“. Denken Sie an Einleitung und Schluss.",
        [
          "Äußern Sie Ihre Meinung zu beruflichen Nachrichten in der Freizeit.",
          "Nennen Sie Gründe für die ständige Erreichbarkeit.",
          "Beschreiben Sie andere Möglichkeiten, dringende Anliegen zu bearbeiten.",
          "Erläutern Sie die Vorteile dieser Alternativen.",
        ],
        150,
      ),
      task(
        "mock-b2-w2",
        "Teil 2 · Nachricht",
        "Ihre Abteilung zieht um. Sie sollten die Übergabe koordinieren, sind aber am Umzugstag verhindert. Schreiben Sie an Ihre Vorgesetzte Frau Lange.",
        [
          "Erläutern Sie den Grund für Ihre Abwesenheit.",
          "Bitten Sie um Verständnis.",
          "Schlagen Sie eine Vertretung vor.",
          "Erklären Sie, welche Vorbereitungen Sie übernehmen können.",
        ],
        100,
      ),
    ],
    Sprechen: [
      task(
        "mock-b2-s1",
        "Teil 1 · Vortrag",
        "Halten Sie einen vierminütigen Vortrag zum Thema „Berufliche Weiterbildung“. Beantworten Sie anschließend eine Rückfrage.",
        [
          "Stellen Sie mehrere Möglichkeiten vor.",
          "Beschreiben Sie eine davon genauer.",
          "Bewerten Sie Vor- und Nachteile.",
          "Geben Sie eine begründete Empfehlung.",
        ],
      ),
      task(
        "mock-b2-s2",
        "Teil 2 · Diskussion",
        "Diskutieren Sie fünf Minuten mit Ihrem Gegenüber: Soll die Stadt Parkplätze in Grünflächen umwandeln?",
        [
          "Vertreten Sie Ihren Standpunkt mit einem Beispiel.",
          "Reagieren Sie auf das Argument, dass Geschäfte Kunden verlieren könnten.",
          "Berücksichtigen Sie die Bedürfnisse von Menschen mit eingeschränkter Mobilität.",
          "Formulieren Sie zum Schluss einen gemeinsamen Vorschlag.",
        ],
      ),
    ],
  },
};
export const writingTasks = Object.entries(mocks).flatMap(([level, mock]) =>
  mock.Schreiben.map((t) => ({ ...t, level })),
);
