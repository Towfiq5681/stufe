import type { Lesson } from "./types";

export const b2: Lesson[] = [
  {
    id: "b2-01",
    level: "B2",
    order: 1,
    title: "Konjunktiv I — Indirect Speech & Reporting",
    subtitle: "Report a claim without presenting it as your own finding.",
    estimatedMinutes: 15,
    objective: "Summarize an interview with a named source, a clear reporting verb and the appropriate form of indirect speech.",
    sections: [
      {
        heading: "Keep the source visible",
        explanation: "In a formal report, Konjunktiv I signals whose words you are conveying. It does not by itself mean that you doubt them. Begin with a source such as Die Leiterin erklärt, then adjust the pronouns to the reporter’s perspective.",
        table: {
          headers: [
            "Direct statement",
            "Reported statement"
          ],
          rows: [
            [
              "Ich bin zufrieden.",
              "Sie sagt, sie sei zufrieden."
            ],
            [
              "Ich habe einen Vorschlag.",
              "Er erklärt, er habe einen Vorschlag."
            ],
            [
              "Es gibt freie Plätze.",
              "Sie berichtet, es gebe freie Plätze."
            ],
            [
              "Ich kann helfen.",
              "Er sagt, er könne helfen."
            ],
            [
              "Ich werde bleiben.",
              "Sie sagt, sie werde bleiben."
            ]
          ]
        },
        bullets: [
          "For an earlier event, combine habe or sei with a participle. Er sagt, er habe angerufen. Sie sagt, sie sei abgereist.",
          "Without dass, keep the reported statement in main-clause order. With dass, put the finite verb last. Sie sagt, dass sie zufrieden sei."
        ]
      },
      {
        heading: "Make the reported form recognizable",
        explanation: "If Konjunktiv I looks identical to the indicative, formal reports often use a distinct Konjunktiv II form. If that form is also ambiguous, a würde construction can clarify the report.",
        table: {
          headers: [
            "Subject",
            "Indicative",
            "Konjunktiv I",
            "Report"
          ],
          rows: [
            [
              "er",
              "hat",
              "habe",
              "er habe"
            ],
            [
              "sie (plural)",
              "haben",
              "haben",
              "sie hätten"
            ],
            [
              "wir",
              "sind",
              "seien",
              "wir seien"
            ],
            [
              "sie (plural)",
              "kommen",
              "kommen",
              "sie kämen"
            ],
            [
              "sie (plural)",
              "arbeiten",
              "arbeiten",
              "sie würden arbeiten"
            ]
          ]
        },
        bullets: [
          "In this context hätten can be a substitute reporting form. It need not describe an unreal wish.",
          "Summarize two claims from the interview below. Start with Die Sprecherin erklärt, then report the team’s earlier action in a second sentence."
        ]
      }
    ],
    examples: [
      {
        de: "Der Bürgermeister erklärt, er sei zuversichtlich.",
        en: "The mayor says he is confident."
      },
      {
        de: "Die Autorin betont, sie habe lange recherchiert.",
        en: "The author stresses that she spent a long time researching."
      },
      {
        de: "Laut Bericht gebe es mehrere Ursachen.",
        en: "According to the report, there are several causes."
      },
      {
        de: "Der Zeuge sagt, er sei zu spät gekommen.",
        en: "The witness says he arrived too late."
      },
      {
        de: "Die Anwohner berichten, sie hätten kaum geschlafen.",
        en: "The residents report that they barely slept."
      },
      {
        de: "Die Ärztin sagt, dass die Lage stabil sei.",
        en: "The doctor says the situation is stable."
      }
    ],
    dialogue: {
      title: "Interview about a new bus route",
      lines: [
        {
          speaker: "Redakteur",
          de: "Wie läuft der Testbetrieb?",
          en: "How is the trial going?"
        },
        {
          speaker: "Sprecherin",
          de: "Die Nachfrage ist höher als erwartet.",
          en: "Demand is higher than expected."
        },
        {
          speaker: "Redakteur",
          de: "Was hat Ihr Team daraufhin unternommen?",
          en: "What did your team do in response?"
        },
        {
          speaker: "Sprecherin",
          de: "Wir haben zwei zusätzliche Busse eingesetzt.",
          en: "We put two additional buses into service."
        }
      ]
    },
    commonMistake: {
      wrong: "Sie berichtet, dass es gebe freie Plätze.",
      right: "Sie berichtet, dass es freie Plätze gebe.",
      why: "After dass, place the finite form gebe at the end. Without dass, write Sie berichtet, es gebe freie Plätze."
    },
    checkpoint: [
      {
        prompt: "Choose Konjunktiv I. Er erklärt, er ___ bereit.",
        options: [
          "ist",
          "sei",
          "wäre",
          "war"
        ],
        correctIndex: 1,
        explanation: "Sei is the third-person singular Konjunktiv I of sein."
      },
      {
        prompt: "Use a distinct substitute. Die Gäste sagen, sie ___ keine Zeit. (haben)",
        options: [
          "haben",
          "habe",
          "hätten",
          "hat"
        ],
        correctIndex: 2,
        explanation: "Plural haben matches the indicative. Hätten marks the wording as reported."
      },
      {
        prompt: "Report an earlier departure. Sie erklärt, sie ___ gestern abgereist.",
        options: [
          "sei",
          "habe",
          "werde",
          "könne"
        ],
        correctIndex: 0,
        explanation: "Abreisen forms the perfect with sein. Report it as sei abgereist."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Indirect Speech"
    }
  },
  {
    id: "b2-02",
    level: "B2",
    order: 2,
    title: "Passive Alternatives (Passiversatzformen)",
    subtitle: "Express possibility, obligation and services from different perspectives.",
    estimatedMinutes: 14,
    objective: "Rewrite passive sentences while preserving whether an action is possible, required or performed for someone.",
    sections: [
      {
        heading: "Is it possible or required?",
        explanation: "Sich lassen plus an infinitive usually means that something can be done. Sein plus zu and an infinitive can express either possibility or obligation. Use the surrounding words and the type of text to decide.",
        table: {
          headers: [
            "Passive meaning",
            "Alternative"
          ],
          rows: [
            [
              "Man kann das Problem lösen.",
              "Das Problem lässt sich lösen."
            ],
            [
              "Man kann die Daten kaum lesen.",
              "Die Daten sind kaum zu lesen."
            ],
            [
              "Man muss die Frist beachten.",
              "Die Frist ist zu beachten."
            ],
            [
              "Man kann den Plan umsetzen.",
              "Der Plan ist machbar."
            ],
            [
              "Man kann den Text gut verstehen.",
              "Der Text ist gut verständlich."
            ]
          ]
        },
        bullets: [
          "Lassen agrees with the subject. Compare Das lässt sich ändern and Die Termine lassen sich ändern.",
          "Learn adjectives in context. -bar is common in lesbar and bezahlbar. Forms in -lich such as verständlich are established vocabulary, not a suffix you can freely add to every verb."
        ]
      },
      {
        heading: "Choose who gets the spotlight",
        explanation: "Man makes an unnamed person the grammatical subject. The recipient passive with bekommen promotes the person who receives something or benefits from an action. The thing provided remains an accusative object.",
        table: {
          headers: [
            "Focus",
            "Example"
          ],
          rows: [
            [
              "Unnamed staff",
              "Man schickt mir einen Ersatzschlüssel."
            ],
            [
              "The item",
              "Ein Ersatzschlüssel wird mir geschickt."
            ],
            [
              "The recipient",
              "Ich bekomme einen Ersatzschlüssel geschickt."
            ]
          ]
        },
        bullets: [
          "Trace the dative mir in the first sentence. It becomes ich in the recipient version. Keep einen Ersatzschlüssel and put geschickt last."
        ]
      }
    ],
    examples: [
      {
        de: "Das lässt sich lösen.",
        en: "That can be solved."
      },
      {
        de: "Die Dateien lassen sich nicht öffnen.",
        en: "The files cannot be opened."
      },
      {
        de: "Folgendes ist zu beachten.",
        en: "The following must be observed."
      },
      {
        de: "Der Vorschlag ist durchaus machbar.",
        en: "The proposal is quite feasible."
      },
      {
        de: "Die Anleitung ist leicht verständlich.",
        en: "The instructions are easy to understand."
      },
      {
        de: "Ich bekomme die Unterlagen zugeschickt.",
        en: "I’m being sent the documents."
      }
    ],
    dialogue: {
      title: "At the service desk",
      lines: [
        {
          speaker: "Kundin",
          de: "Lässt sich das Gerät noch reparieren?",
          en: "Can the device still be repaired?"
        },
        {
          speaker: "Berater",
          de: "Ja, man muss nur den Akku austauschen.",
          en: "Yes, only the battery needs replacing."
        },
        {
          speaker: "Kundin",
          de: "Bekomme ich die Kosten vorher mitgeteilt?",
          en: "Will I be told the cost beforehand?"
        },
        {
          speaker: "Berater",
          de: "Selbstverständlich. Der Kostenvoranschlag ist kostenlos.",
          en: "Of course. The estimate is free."
        }
      ]
    },
    commonMistake: {
      wrong: "Die Fehler lässt sich beheben.",
      right: "Die Fehler lassen sich beheben.",
      why: "The plural subject Fehler requires lassen. The second verb remains the bare infinitive beheben."
    },
    checkpoint: [
      {
        prompt: "Das Fenster lässt sich leicht ___.",
        options: [
          "geöffnet",
          "zu öffnen",
          "öffnet",
          "öffnen"
        ],
        correctIndex: 3,
        explanation: "Lassen takes an infinitive without zu."
      },
      {
        prompt: "In a binding safety notice, Die Vorschriften sind zu beachten expresses …",
        options: [
          "permission",
          "obligation",
          "a past event",
          "a wish"
        ],
        correctIndex: 1,
        explanation: "In this context the rules must be followed."
      },
      {
        prompt: "Man erklärt mir den Ablauf. Put the recipient first with bekommen.",
        options: [
          "Ich bekomme den Ablauf erklärt.",
          "Ich bekomme der Ablauf erklären.",
          "Mir bekommt den Ablauf erklärt.",
          "Ich werde den Ablauf erklärt."
        ],
        correctIndex: 0,
        explanation: "Mir becomes ich and the accusative den Ablauf stays in place."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "Passive Alternatives"
    }
  },
  {
    id: "b2-03",
    level: "B2",
    order: 3,
    title: "Nominalization & Verbalization (Nominalstil)",
    subtitle: "Move between formal reports and plain spoken explanations.",
    estimatedMinutes: 15,
    objective: "Convert a clause into a noun phrase and recover the actor, timing and logical relationship when reversing it.",
    sections: [
      {
        heading: "Turn an event into a noun phrase",
        explanation: "Identify the relationship before changing the words. Replace the conjunction with a suitable preposition, then express the action through a noun or a nominalized infinitive. Check the case required by the preposition.",
        table: {
          headers: [
            "Clause",
            "Noun phrase"
          ],
          rows: [
            [
              "weil die Preise steigen",
              "aufgrund der steigenden Preise"
            ],
            [
              "weil die Preise gestiegen sind",
              "wegen des Preisanstiegs"
            ],
            [
              "obwohl es stark regnet",
              "trotz des starken Regens"
            ],
            [
              "nachdem der Kurs beendet wurde",
              "nach Abschluss des Kurses"
            ],
            [
              "indem man regelmäßig übt",
              "durch regelmäßiges Üben"
            ]
          ]
        },
        bullets: [
          "Steigende Preise highlights an ongoing rise. Preisanstieg names the change itself. A noun phrase often leaves tense unstated.",
          "In regelmäßiges Üben, the infinitive becomes a neuter noun. Capitalize it. Durch takes the accusative."
        ]
      },
      {
        heading: "Restore the actor and the verb",
        explanation: "In a dense notice, underline the action noun and ask who did what. Restore a finite verb and choose a connector that preserves the meaning. If the actor is unknown, a passive clause may be more accurate.",
        table: {
          headers: [
            "Notice",
            "Plain explanation"
          ],
          rows: [
            [
              "Vor der Abfahrt des Zuges …",
              "Bevor der Zug abfährt, …"
            ],
            [
              "Bei einer Änderung der Adresse …",
              "Wenn sich die Adresse ändert, …"
            ],
            [
              "Nach der Prüfung des Antrags …",
              "Nachdem der Antrag geprüft wurde, …"
            ]
          ]
        },
        bullets: [
          "In die Prüfung des Antrags, the application is what someone checks. In die Abfahrt des Zuges, the train itself departs. A genitive phrase can play either role.",
          "Try speaking the notice Aufgrund der Bauarbeiten bleibt der Eingang geschlossen in everyday language. One option is Der Eingang bleibt geschlossen, weil hier gebaut wird."
        ]
      }
    ],
    examples: [
      {
        de: "Die Mieten steigen, weil die Nachfrage wächst.",
        en: "Rents are rising because demand is growing."
      },
      {
        de: "Aufgrund der steigenden Nachfrage steigen die Mieten.",
        en: "Rents are rising due to growing demand."
      },
      {
        de: "Wegen des Preisanstiegs sparen viele Haushalte.",
        en: "Many households are cutting back because of the price increase."
      },
      {
        de: "Trotz der Verzögerung blieb das Team ruhig.",
        en: "Despite the delay, the team stayed calm."
      },
      {
        de: "Nach der Anmeldung erhalten Sie eine Bestätigung.",
        en: "After registering, you will receive confirmation."
      },
      {
        de: "Wenn Sie sich angemeldet haben, erhalten Sie eine Bestätigung.",
        en: "Once you have registered, you will receive confirmation."
      }
    ],
    dialogue: {
      title: "Editing a public notice",
      lines: [
        {
          speaker: "Lea",
          de: "Was bedeutet „wegen der Sperrung der Brücke“ genau?",
          en: "What exactly does “due to the bridge closure” mean?"
        },
        {
          speaker: "Jens",
          de: "Die Busse fahren anders, weil die Brücke gesperrt ist.",
          en: "The buses take a different route because the bridge is closed."
        },
        {
          speaker: "Lea",
          de: "Und wann gilt wieder der normale Fahrplan?",
          en: "And when will the regular timetable apply again?"
        },
        {
          speaker: "Jens",
          de: "Sobald die Arbeiten abgeschlossen sind.",
          en: "As soon as the work is finished."
        }
      ]
    },
    commonMistake: {
      wrong: "Aufgrund die Preise steigen, sparen wir.",
      right: "Aufgrund der steigenden Preise sparen wir.",
      why: "Aufgrund introduces a noun phrase. To keep a finite clause, write Weil die Preise steigen, sparen wir."
    },
    checkpoint: [
      {
        prompt: "Express the cause as a noun phrase. Weil der Preis steigt, …",
        options: [
          "Trotz des Preisanstiegs",
          "Wegen des Preisanstiegs",
          "Bevor der Preis steigt",
          "Während der Preis steigt"
        ],
        correctIndex: 1,
        explanation: "Wegen preserves the causal link and introduces a genitive phrase."
      },
      {
        prompt: "Which reverses trotz des Regens?",
        options: [
          "weil es regnet",
          "falls es regnet",
          "obwohl es regnet",
          "damit es regnet"
        ],
        correctIndex: 2,
        explanation: "Trotz and obwohl both mark a concession."
      },
      {
        prompt: "Durch regelmäßiges ___ verbessert sie ihre Aussprache.",
        options: [
          "Üben",
          "üben",
          "geübt",
          "übt"
        ],
        correctIndex: 0,
        explanation: "The adjective signals a nominalized infinitive, written with a capital letter."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Nominalization and Verbalization"
    }
  },
  {
    id: "b2-04",
    level: "B2",
    order: 4,
    title: "Participial Attributes (Partizip I & II)",
    subtitle: "Unpack long descriptions before the noun.",
    estimatedMinutes: 14,
    objective: "Identify the head noun, decide whether it performs or undergoes the action and expand a participial phrase into a relative clause.",
    sections: [
      {
        heading: "Choose the viewpoint",
        explanation: "Partizip I usually presents an active process. Add -d to the infinitive, then the adjective ending. Partizip II often describes a result or a passive relationship. Both forms decline like adjectives before nouns.",
        table: {
          headers: [
            "Base verb",
            "Attribute",
            "Relative clause"
          ],
          rows: [
            [
              "steigen",
              "die steigenden Kosten",
              "die Kosten, die steigen"
            ],
            [
              "zunehmen",
              "die zunehmende Digitalisierung",
              "die Digitalisierung, die zunimmt"
            ],
            [
              "treffen",
              "die bereits getroffene Entscheidung",
              "die Entscheidung, die bereits getroffen wurde"
            ],
            [
              "ankommen",
              "die angekommenen Gäste",
              "die Gäste, die angekommen sind"
            ]
          ]
        },
        bullets: [
          "A past participle is not always passive. Guests who have arrived performed the action themselves. Compare die ankommenden Gäste, who are still arriving."
        ]
      },
      {
        heading: "Read from the noun outward",
        explanation: "In der gestern vom Vorstand vorgelegte Bericht, start with Bericht. Find the participle immediately before it, then attach the agent and time. In a relative clause those details follow the relative pronoun.",
        table: {
          headers: [
            "Step",
            "Reading"
          ],
          rows: [
            [
              "Head",
              "der Bericht"
            ],
            [
              "Action",
              "vorgelegt, from vorlegen"
            ],
            [
              "Agent",
              "vom Vorstand"
            ],
            [
              "Time",
              "gestern"
            ],
            [
              "Expanded",
              "der Bericht, der gestern vom Vorstand vorgelegt wurde"
            ]
          ]
        },
        bullets: [
          "Try the reverse. Die Daten, die im Mai erhoben wurden becomes die im Mai erhobenen Daten. The plural article die calls for -en."
        ]
      }
    ],
    examples: [
      {
        de: "Die zunehmende Digitalisierung verändert den Alltag.",
        en: "Increasing digitization is changing everyday life."
      },
      {
        de: "Die bereits getroffene Entscheidung bleibt gültig.",
        en: "The decision already made remains valid."
      },
      {
        de: "Der gestern vom Vorstand vorgelegte Bericht ist öffentlich.",
        en: "The report presented by the board yesterday is public."
      },
      {
        de: "Wir prüfen die eingegangenen Bewerbungen.",
        en: "We are reviewing the applications received."
      },
      {
        de: "Die vor dem Gebäude wartenden Gäste frieren.",
        en: "The guests waiting outside the building are cold."
      },
      {
        de: "Die im Mai erhobenen Daten fehlen.",
        en: "The data collected in May are missing."
      }
    ],
    dialogue: {
      title: "Checking a project document",
      lines: [
        {
          speaker: "Samira",
          de: "Welchen Bericht soll ich verschicken?",
          en: "Which report should I send out?"
        },
        {
          speaker: "Jan",
          de: "Den gestern vom Vorstand vorgelegten Bericht.",
          en: "The report presented by the board yesterday."
        },
        {
          speaker: "Samira",
          de: "Auch die noch nicht geprüften Zahlen?",
          en: "The figures that haven’t been checked yet too?"
        },
        {
          speaker: "Jan",
          de: "Nein, nimm bitte nur die bestätigten Angaben auf.",
          en: "No, please include only the confirmed information."
        }
      ]
    },
    commonMistake: {
      wrong: "Die gestern vorlegende Studie wurde diskutiert.",
      right: "Die gestern vorgelegte Studie wurde diskutiert.",
      why: "The study was presented by someone. Use vorgelegt plus the weak feminine ending -e."
    },
    checkpoint: [
      {
        prompt: "Die vor der Tür ___ Kunden warten auf Einlass. (stehen)",
        options: [
          "gestandenen",
          "stehenden",
          "stehende",
          "stehen"
        ],
        correctIndex: 1,
        explanation: "The customers are standing. Use stehend plus the weak plural ending -en."
      },
      {
        prompt: "Expand die gestern verschickte Nachricht.",
        options: [
          "die Nachricht, die gestern verschickt wurde",
          "die Nachricht, die gestern etwas verschickt",
          "die Nachricht, die morgen kommt",
          "die Nachricht, die gestern verschickt wird"
        ],
        correctIndex: 0,
        explanation: "The message underwent the action yesterday, so use the past passive."
      },
      {
        prompt: "Which describes guests still arriving?",
        options: [
          "die angekommenen Gäste",
          "die eingeladenen Gäste",
          "die abgereisten Gäste",
          "die ankommenden Gäste"
        ],
        correctIndex: 3,
        explanation: "Ankommend presents the arrival as an ongoing action."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Participial Attributes"
    }
  },
  {
    id: "b2-05",
    level: "B2",
    order: 5,
    title: "Double Connectors (Zweiteilige Konnektoren)",
    subtitle: "Link alternatives, balance arguments and describe changing quantities.",
    estimatedMinutes: 15,
    objective: "Pair both halves of a connector, keep coordinated elements parallel and build je … desto sentences with correct word order.",
    sections: [
      {
        heading: "Coordinate matching elements",
        explanation: "Place the two halves immediately before comparable words or phrases. You can coordinate two nouns, two actions or two clauses. Check that both halves fit the same sentence frame.",
        table: {
          headers: [
            "Pair",
            "Function",
            "Example"
          ],
          rows: [
            [
              "sowohl … als auch",
              "both",
              "Sie spricht sowohl Deutsch als auch Spanisch."
            ],
            [
              "weder … noch",
              "neither",
              "Wir haben weder Zeit noch Geld."
            ],
            [
              "entweder … oder",
              "either",
              "Wir fahren entweder heute oder morgen."
            ],
            [
              "nicht nur … sondern auch",
              "addition",
              "Das spart nicht nur Geld, sondern auch Zeit."
            ],
            [
              "zwar … aber",
              "concession",
              "Der Weg ist zwar lang, aber sicher."
            ],
            [
              "einerseits … andererseits",
              "two views",
              "Einerseits spart man Zeit, andererseits fehlt der Kontakt."
            ]
          ]
        },
        bullets: [
          "Use a comma before sondern and aber. Weder … noch already negates both elements.",
          "When either half introduces a full clause, check its role. Entweder fahren wir heute oder wir bleiben hier. Entweder fills the first position here, while oder links two clauses."
        ]
      },
      {
        heading: "Link two changes",
        explanation: "Start with je plus a comparative and finish that clause with the finite verb. After the comma, desto or umso plus the comparative phrase occupies the first position in the main clause. The finite verb follows the whole phrase.",
        table: {
          headers: [
            "Dependent clause",
            "Main clause"
          ],
          rows: [
            [
              "Je mehr ich übe,",
              "desto sicherer spreche ich."
            ],
            [
              "Je länger wir warten,",
              "umso teurer wird es."
            ],
            [
              "Je früher wir buchen,",
              "desto mehr Geld sparen wir."
            ]
          ]
        },
        bullets: [
          "In desto mehr Geld sparen wir, the first unit is desto mehr Geld. Keep the noun inside that unit. Try moving from früh to früher and from gut to besser."
        ]
      }
    ],
    examples: [
      {
        de: "Wir bieten sowohl Kurse als auch Beratung an.",
        en: "We offer both courses and advice."
      },
      {
        de: "Er hat weder angerufen noch geschrieben.",
        en: "He neither called nor wrote."
      },
      {
        de: "Entweder kommst du mit oder du wartest hier.",
        en: "Either come along or wait here."
      },
      {
        de: "Das Angebot ist zwar günstig, aber unflexibel.",
        en: "The offer is inexpensive but inflexible."
      },
      {
        de: "Sie leitet nicht nur das Team, sondern auch das Projekt.",
        en: "She leads both the team and the project."
      },
      {
        de: "Je genauer du fragst, desto besser kann ich helfen.",
        en: "The more precisely you ask, the better I can help."
      }
    ],
    dialogue: {
      title: "Choosing a training format",
      lines: [
        {
          speaker: "Mira",
          de: "Sollen wir den Kurs nur online anbieten?",
          en: "Should we offer the course only online?"
        },
        {
          speaker: "Tom",
          de: "Einerseits wäre das günstiger, andererseits fehlt dann der Austausch vor Ort.",
          en: "On the one hand that would be cheaper, but we’d lose the in-person exchange."
        },
        {
          speaker: "Mira",
          de: "Wie wäre es mit einer Mischung aus beiden Formen?",
          en: "What about a mix of both formats?"
        },
        {
          speaker: "Tom",
          de: "Gern. Je flexibler wir sind, desto mehr Leute erreichen wir.",
          en: "Sure. The more flexible we are, the more people we reach."
        }
      ]
    },
    commonMistake: {
      wrong: "Je mehr ich übe, desto sicherer ich spreche.",
      right: "Je mehr ich übe, desto sicherer spreche ich.",
      why: "Desto sicherer fills the first position of the main clause. Spreche follows it, then ich."
    },
    checkpoint: [
      {
        prompt: "Der Kurs ist sowohl praktisch ___ günstig.",
        options: [
          "noch",
          "oder",
          "als auch",
          "sondern"
        ],
        correctIndex: 2,
        explanation: "Sowohl pairs with als auch."
      },
      {
        prompt: "Sie hat weder Zeit ___ Geld.",
        options: [
          "noch",
          "auch",
          "aber",
          "und"
        ],
        correctIndex: 0,
        explanation: "Weder … noch excludes both nouns."
      },
      {
        prompt: "Je früher wir starten, ___ am Ziel.",
        options: [
          "desto eher wir sind",
          "umso eher sind wir",
          "desto wir eher sind",
          "umso sind wir eher"
        ],
        correctIndex: 1,
        explanation: "Umso eher is one unit, followed by sind and then wir."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Double Connectors"
    }
  },
  {
    id: "b2-06",
    level: "B2",
    order: 6,
    title: "Nomen-Verb-Verbindungen (Formal Collocations)",
    subtitle: "Use precise combinations in meetings and formal correspondence.",
    estimatedMinutes: 15,
    objective: "Choose the standard verb for a formal noun phrase and identify the cases of the recipient and topic.",
    sections: [
      {
        heading: "Learn the whole expression",
        explanation: "The noun often carries most of the meaning, but the verb determines the sentence frame. Memorize the article and any fixed preposition. Use a shorter verb when the formal expression adds nothing.",
        table: {
          headers: [
            "Expression",
            "Meaning",
            "Example"
          ],
          rows: [
            [
              "eine Entscheidung treffen",
              "decide",
              "Wir treffen heute eine Entscheidung."
            ],
            [
              "etwas in Betracht ziehen",
              "consider",
              "Wir ziehen einen Umzug in Betracht."
            ],
            [
              "jemandem zur Verfügung stehen",
              "be available",
              "Der Raum steht uns zur Verfügung."
            ],
            [
              "jemandem etwas zur Verfügung stellen",
              "provide",
              "Sie stellt uns den Raum zur Verfügung."
            ]
          ]
        },
        bullets: [
          "With stehen, the available resource is the subject. With stellen, the provider is the subject and the resource is accusative. The recipient is dative in both sentences."
        ]
      },
      {
        heading: "Keep the governed case",
        explanation: "A noun-verb phrase can require a specific preposition and case, regardless of physical movement. Test the combination with a masculine noun to hear the difference between den and dem.",
        table: {
          headers: [
            "Expression",
            "Case",
            "Phrase"
          ],
          rows: [
            [
              "Rücksicht nehmen auf",
              "Akk.",
              "auf den Nachbarn"
            ],
            [
              "Kritik üben an",
              "Dat.",
              "an dem Vorschlag"
            ],
            [
              "Einfluss nehmen auf",
              "Akk.",
              "auf den Verlauf"
            ],
            [
              "eine Entscheidung treffen über",
              "Akk.",
              "über den Antrag"
            ]
          ]
        },
        bullets: [
          "Am Vorschlag is the usual contraction of an dem Vorschlag. Keep an in the expression Kritik üben an, even though the English verb criticize takes a direct object.",
          "Rewrite Wir berücksichtigen die Bedürfnisse der Gäste as Wir nehmen Rücksicht auf die Bedürfnisse der Gäste."
        ]
      }
    ],
    examples: [
      {
        de: "Wir müssen eine Entscheidung treffen.",
        en: "We need to make a decision."
      },
      {
        de: "Wir ziehen eine zweite Sitzung in Betracht.",
        en: "We’re considering a second meeting."
      },
      {
        de: "Die Unterlagen stehen Ihnen zur Verfügung.",
        en: "The documents are available to you."
      },
      {
        de: "Die Firma stellt uns einen Laptop zur Verfügung.",
        en: "The company provides us with a laptop."
      },
      {
        de: "Der Beirat übt Kritik am Entwurf.",
        en: "The advisory board criticizes the draft."
      },
      {
        de: "Die Anwohner wollen Einfluss auf die Planung nehmen.",
        en: "Residents want to influence the planning process."
      }
    ],
    dialogue: {
      title: "Discussing a new meeting space",
      lines: [
        {
          speaker: "Leitung",
          de: "Welche Räume stehen uns zur Verfügung?",
          en: "Which rooms are available to us?"
        },
        {
          speaker: "Teamsprecher",
          de: "Die Stadt stellt uns den großen Saal zur Verfügung.",
          en: "The city is making the large hall available to us."
        },
        {
          speaker: "Leitung",
          de: "Dann müssen wir auf die Nachbarn Rücksicht nehmen.",
          en: "Then we need to be considerate of the neighbors."
        },
        {
          speaker: "Teamsprecher",
          de: "Wir könnten ein früheres Ende in Betracht ziehen.",
          en: "We could consider finishing earlier."
        }
      ]
    },
    commonMistake: {
      wrong: "Wir machen eine Entscheidung.",
      right: "Wir treffen eine Entscheidung.",
      why: "The conventional combination is eine Entscheidung treffen. A shorter alternative is Wir entscheiden uns."
    },
    checkpoint: [
      {
        prompt: "Der Raum ___ uns zur Verfügung. (is available)",
        options: [
          "stellt",
          "steht",
          "zieht",
          "nimmt"
        ],
        correctIndex: 1,
        explanation: "The resource is the subject, so use stehen."
      },
      {
        prompt: "Sie übte Kritik an ___ neuen Plan.",
        options: [
          "den",
          "des",
          "dem",
          "der"
        ],
        correctIndex: 2,
        explanation: "Kritik üben an requires the dative. Plan is masculine."
      },
      {
        prompt: "Wir nehmen Rücksicht auf ___ Kollegen. (one male colleague)",
        options: [
          "dem",
          "der",
          "des",
          "den"
        ],
        correctIndex: 3,
        explanation: "Auf takes the accusative in this expression. The weak noun Kollege becomes Kollegen."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "Formal Collocations"
    }
  },
  {
    id: "b2-07",
    level: "B2",
    order: 7,
    title: "Modal Particles & Spoken Nuance",
    subtitle: "Hear how a speaker invites, reminds, concedes or guesses.",
    estimatedMinutes: 13,
    objective: "Interpret an unstressed particle in context and choose a suitable tone for a spoken exchange.",
    sections: [
      {
        heading: "Listen for the relationship",
        explanation: "Modal particles often change what a speaker implies without changing the basic facts. They are usually unstressed. First identify the request, statement or question. Then ask what the speaker expects the listener to know or do.",
        table: {
          headers: [
            "Particle",
            "Example",
            "Possible effect"
          ],
          rows: [
            [
              "doch",
              "Komm doch mit!",
              "Warm invitation or encouragement"
            ],
            [
              "mal",
              "Schau mal hier!",
              "Casual request for attention"
            ],
            [
              "ja",
              "Du kennst ja den Weg.",
              "Assumes shared knowledge"
            ],
            [
              "eigentlich",
              "Was machst du eigentlich morgen?",
              "Introduces a question casually"
            ]
          ]
        },
        bullets: [
          "Doch can also express impatience. Compare a warm Komm doch rein! at the door with an irritated Hör doch auf! after repeated interruptions.",
          "Mal is informal. For an unfamiliar examiner or customer, Könnten Sie das bitte wiederholen? is a reliable choice."
        ]
      },
      {
        heading: "Acceptance or uncertainty?",
        explanation: "Eben and halt can present something as given or unavoidable. Wohl often signals an inference. Listen for the next sentence to see whether the speaker accepts a problem or still wants to change it.",
        table: {
          headers: [
            "Particle",
            "Utterance",
            "Reading"
          ],
          rows: [
            [
              "eben",
              "Dann warten wir eben.",
              "We’ll just have to wait."
            ],
            [
              "halt",
              "Das ist halt teuer.",
              "That’s expensive, that’s how it is."
            ],
            [
              "wohl",
              "Sie ist wohl schon weg.",
              "She’s probably already gone."
            ]
          ]
        },
        bullets: [
          "A stressed word can have another function. In Ich war eben dort, eben can mean just now. In Ja, ich komme, ja answers a question.",
          "For listening practice, predict two possible tones before playing a line. A synthetic voice may miss the contrast, so use the dialogue context and compare with natural exam audio."
        ]
      }
    ],
    examples: [
      {
        de: "Setz dich doch zu uns!",
        en: "Why don’t you sit with us?"
      },
      {
        de: "Kannst du mal kurz kommen?",
        en: "Can you come here for a second?"
      },
      {
        de: "Das weißt du ja schon.",
        en: "You already know that, of course."
      },
      {
        de: "Dann nehmen wir eben den Bus.",
        en: "Then we’ll just take the bus."
      },
      {
        de: "So ist das halt manchmal.",
        en: "That’s just how it is sometimes."
      },
      {
        de: "Wo ist eigentlich Ben? Er ist wohl noch im Büro.",
        en: "Where’s Ben, by the way? He’s probably still at the office."
      }
    ],
    dialogue: {
      title: "Waiting outside a cinema",
      lines: [
        {
          speaker: "Sven",
          de: "Wo bleibt eigentlich Pia?",
          en: "Where’s Pia, by the way?"
        },
        {
          speaker: "Ida",
          de: "Sie steckt wohl noch im Verkehr.",
          en: "She’s probably still stuck in traffic."
        },
        {
          speaker: "Sven",
          de: "Ruf sie doch mal an. Der Film fängt ja gleich an.",
          en: "Why don’t you give her a call? The film’s about to start, after all."
        },
        {
          speaker: "Ida",
          de: "Sie geht nicht ran. Dann warten wir eben noch fünf Minuten.",
          en: "She’s not answering. Then we’ll just wait another five minutes."
        }
      ]
    },
    commonMistake: {
      wrong: "Er ist wohl zu Hause. = He is definitely home.",
      right: "Er ist wohl zu Hause. = He is probably home.",
      why: "Here wohl marks an inference. The speaker has not confirmed the person’s location."
    },
    checkpoint: [
      {
        prompt: "Which line most clearly presents a guess?",
        options: [
          "Sie ist wohl krank.",
          "Sie ist ganz sicher krank.",
          "Sie ist nachweislich krank.",
          "Sie ist definitiv krank."
        ],
        correctIndex: 0,
        explanation: "Wohl expresses probability in this statement."
      },
      {
        prompt: "In Du kennst ja den Weg, what does ja suggest?",
        options: [
          "A direct refusal",
          "A time limit",
          "Shared knowledge",
          "An order"
        ],
        correctIndex: 2,
        explanation: "The speaker treats the route as something the listener already knows."
      },
      {
        prompt: "No train is running. Dann gehen wir eben zu Fuß. What is the speaker doing?",
        options: [
          "Asking about a past walk",
          "Accepting an alternative",
          "Denying the cancellation",
          "Promising a train"
        ],
        correctIndex: 1,
        explanation: "Eben presents walking as the practical response to the situation."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Modal Particles"
    }
  },
  {
    id: "b2-08",
    level: "B2",
    order: 8,
    title: "Formal Connectors & Genitive Prepositions",
    subtitle: "Describe methods, consequences, occasions and topics precisely.",
    estimatedMinutes: 14,
    objective: "Choose a clause or a formal noun phrase to express how something was done and what led to it.",
    sections: [
      {
        heading: "Method or substitute action?",
        explanation: "Indem introduces the way a result is achieved. Anstatt dass contrasts an actual event with an expected alternative and can introduce its own subject. Both take a comma and a final finite verb.",
        table: {
          headers: [
            "Relationship",
            "Sentence"
          ],
          rows: [
            [
              "Method",
              "Wir sparen Strom, indem wir das Licht ausschalten."
            ],
            [
              "Expected alternative",
              "Anstatt dass jeder einzeln fährt, teilen wir uns ein Auto."
            ],
            [
              "Same actor, shorter form",
              "Sie ruft an, anstatt eine Mail zu schreiben."
            ]
          ]
        },
        bullets: [
          "Ask Wie? to identify the method. Compare indem wir weniger drucken (how we save paper) with weil Papier teuer ist (why we save it)."
        ]
      },
      {
        heading: "Four formal noun phrases",
        explanation: "These prepositions are useful in notices and reports. The examples use standard genitive forms. Distinguish an event that caused something from an occasion chosen to celebrate it.",
        table: {
          headers: [
            "Preposition",
            "Function",
            "Example"
          ],
          rows: [
            [
              "infolge",
              "consequence of",
              "infolge des Unwetters"
            ],
            [
              "anlässlich",
              "on the occasion of",
              "anlässlich des Jubiläums"
            ],
            [
              "mithilfe",
              "by means of",
              "mithilfe eines Modells"
            ],
            [
              "hinsichtlich",
              "regarding",
              "hinsichtlich der Kosten"
            ]
          ]
        },
        bullets: [
          "Mithilfe von plus dative is another option, as in mithilfe von drei Beispielen. Do not combine von with a genitive article.",
          "Try expanding Mithilfe einer App erfassen wir die Zeiten into Wir erfassen die Zeiten, indem wir eine App verwenden."
        ]
      }
    ],
    examples: [
      {
        de: "Wir verbessern den Service, indem wir Beschwerden auswerten.",
        en: "We improve service by analyzing complaints."
      },
      {
        de: "Anstatt dass alle ins Büro kommen, treffen wir uns online.",
        en: "Instead of everyone coming to the office, we meet online."
      },
      {
        de: "Infolge des Unwetters fielen mehrere Züge aus.",
        en: "Several trains were canceled as a result of the storm."
      },
      {
        de: "Anlässlich des Jubiläums laden wir Sie herzlich ein.",
        en: "We warmly invite you to celebrate the anniversary."
      },
      {
        de: "Mithilfe eines Plans fanden wir den Ausgang.",
        en: "We found the exit using a map."
      },
      {
        de: "Hinsichtlich der Kosten besteht noch Klärungsbedarf.",
        en: "The costs still need clarification."
      }
    ],
    dialogue: {
      title: "A progress report",
      lines: [
        {
          speaker: "Leitung",
          de: "Wie konnten Sie die Wartezeit verkürzen?",
          en: "How did you shorten the wait?"
        },
        {
          speaker: "Analystin",
          de: "Indem wir die Anträge digital erfasst haben.",
          en: "By recording the applications digitally."
        },
        {
          speaker: "Leitung",
          de: "Und wie haben Sie den Erfolg gemessen?",
          en: "And how did you measure success?"
        },
        {
          speaker: "Analystin",
          de: "Mithilfe einer Umfrage. Hinsichtlich der Kosten fehlen uns noch Daten.",
          en: "Using a survey. We still lack data on the costs."
        }
      ]
    },
    commonMistake: {
      wrong: "Wir sparen Zeit, indem wir nutzen eine App.",
      right: "Wir sparen Zeit, indem wir eine App nutzen.",
      why: "Indem introduces a subordinate clause. The conjugated verb nutzen belongs at its end."
    },
    checkpoint: [
      {
        prompt: "Specify the method. Wir senken die Kosten, ___ wir weniger Material verbrauchen.",
        options: [
          "obwohl",
          "indem",
          "damit",
          "bevor"
        ],
        correctIndex: 1,
        explanation: "Indem gives the means by which costs fall."
      },
      {
        prompt: "Which means on the occasion of the anniversary?",
        options: [
          "infolge des Jubiläums",
          "hinsichtlich des Jubiläums",
          "mithilfe des Jubiläums",
          "anlässlich des Jubiläums"
        ],
        correctIndex: 3,
        explanation: "Anlässlich names an occasion."
      },
      {
        prompt: "Mithilfe ___ neuen Verfahrens sparen wir Zeit.",
        options: [
          "eines",
          "einem",
          "einen",
          "eine"
        ],
        correctIndex: 0,
        explanation: "Verfahren is neuter. In this genitive phrase use eines neuen Verfahrens."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "Formal Connectors"
    }
  },
  {
    id: "b2-09",
    level: "B2",
    order: 9,
    title: "Goethe B2 Exam Playbook — Lesen (65 min)",
    subtitle: "Budget five parts and test answers against the text.",
    estimatedMinutes: 15,
    objective: "Complete 30 reading items within 65 minutes and use precise evidence to aim for at least 18 correct answers.",
    sections: [
      {
        heading: "Plan the full 65 minutes",
        explanation: "In the adult model paper, five suggested working times total 60 minutes. Keep the remaining five for answer transfer and checks. These are pacing targets. If you are taking a digital version, follow its on-screen instructions.",
        table: {
          headers: [
            "Part and items",
            "Minutes",
            "What to do"
          ],
          rows: [
            [
              "1 · 1–9",
              "18",
              "Match statements to four people. A person can recur."
            ],
            [
              "2 · 10–15",
              "12",
              "Fit missing sentences. Check links on both sides of each gap."
            ],
            [
              "3 · 16–21",
              "12",
              "Choose one of three answers about an article."
            ],
            [
              "4 · 22–27",
              "12",
              "Match opinions to headings. Track entries already used."
            ],
            [
              "5 · 28–30",
              "6",
              "Match headings to sections of a regulation."
            ],
            [
              "Final check",
              "5",
              "Verify answer numbers and every flagged item."
            ]
          ]
        },
        bullets: [
          "Try these elapsed-time checkpoints at the ends of the five parts: 18, 30, 42, 54 and 60 minutes. If one answer stalls you, mark your best choice and move on.",
          "A sample route to 18 is 6 + 3 + 4 + 3 + 2. There is no separate pass mark for each part. Aim above 18 on practice papers to allow for mistakes."
        ]
      },
      {
        heading: "Test the strength of the claim",
        explanation: "Read the subject, time and condition before comparing words. A repeated keyword can hide a change from sometimes to always, or from an option to an obligation. Treat absolute terms as signals to check, not automatic reasons to reject.",
        table: {
          headers: [
            "Source wording",
            "Compatible paraphrase",
            "Unsupported change"
          ],
          rows: [
            [
              "in der Regel",
              "meistens",
              "immer"
            ],
            [
              "nur für Mitglieder",
              "ausschließlich für Mitglieder",
              "für alle Interessierten"
            ],
            [
              "nicht erforderlich",
              "freiwillig",
              "verboten"
            ],
            [
              "ab September",
              "von September an",
              "bis September"
            ]
          ]
        },
        bullets: [
          "For a sentence gap, read the sentence after it. A pronoun such as diese needs a matching referent and dennoch needs a contrast.",
          "Practice notice: Der Lesesaal ist werktags frei zugänglich. Samstags ist eine Anmeldung erforderlich. The claim Eine Anmeldung ist immer nötig overstates the condition."
        ]
      },
      {
        heading: "Review the misses",
        explanation: "After a timed paper, write down the exact phrase that rules out your answer. Keep only short evidence notes. Repeat the item later without looking at the answer key.",
        table: {
          headers: [
            "Error",
            "Next action"
          ],
          rows: [
            [
              "Wrong speaker",
              "Underline who owns the opinion."
            ],
            [
              "Missed exception",
              "Circle außer, nur or sofern."
            ],
            [
              "Vocabulary gap",
              "Record a pair such as verschieben and auf einen späteren Termin legen."
            ]
          ]
        },
        bullets: [
          "Use an official practice paper for a full timed run. The three questions below are a short strategy check."
        ]
      }
    ],
    examples: [
      {
        de: "Die meisten Beschäftigten arbeiten gelegentlich zu Hause.",
        en: "Most employees occasionally work from home."
      },
      {
        de: "Nur angemeldete Gäste erhalten Zugang.",
        en: "Only registered guests are granted access."
      },
      {
        de: "Die Teilnahme ist nicht verpflichtend.",
        en: "Participation is optional."
      },
      {
        de: "Der Beginn wurde um eine Woche verschoben.",
        en: "The start was postponed by one week."
      },
      {
        de: "Eine Erstattung ist ausschließlich online möglich.",
        en: "A refund is only possible online."
      },
      {
        de: "Das Angebot gilt in der Regel auch am Wochenende.",
        en: "The offer generally applies on weekends too."
      }
    ],
    dialogue: {
      title: "Comparing two interpretations",
      lines: [
        {
          speaker: "Lena",
          de: "Im Text steht, dass man die Geräte meistens ausleihen kann.",
          en: "The text says that the equipment can usually be borrowed."
        },
        {
          speaker: "Mo",
          de: "Dann passt die Aussage, dass die Geräte immer verfügbar sind, oder?",
          en: "Then the statement that the equipment is always available fits, right?"
        },
        {
          speaker: "Lena",
          de: "Nicht ganz. Bei hoher Nachfrage gibt es eine Warteliste.",
          en: "Not quite. When demand is high, there’s a waiting list."
        },
        {
          speaker: "Mo",
          de: "Stimmt. Dann ist „immer“ zu stark.",
          en: "Right. Then “always” is too strong."
        }
      ]
    },
    commonMistake: {
      wrong: "Meistens verfügbar means always available.",
      right: "Meistens verfügbar means usually available.",
      why: "The qualifier allows exceptions. Choose an absolute statement only when the text supports it."
    },
    checkpoint: [
      {
        prompt: "The notice says Rückgabe ausschließlich per Post. Which matches?",
        options: [
          "Returns by mail only",
          "Returns at any branch",
          "Mail is one of several options",
          "No returns"
        ],
        correctIndex: 0,
        explanation: "Ausschließlich limits the return method to mail."
      },
      {
        prompt: "How much remains after 18 + 12 + 12 + 12 + 6 minutes?",
        options: [
          "0 minutes",
          "3 minutes",
          "5 minutes",
          "10 minutes"
        ],
        correctIndex: 2,
        explanation: "The five blocks total 60 minutes, leaving five of the 65."
      },
      {
        prompt: "Which reading result reaches the module pass threshold?",
        options: [
          "16 / 30",
          "17 / 30",
          "15 / 30",
          "18 / 30"
        ],
        correctIndex: 3,
        explanation: "Eighteen correct items correspond to 60 out of 100 for this module."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Lesen"
    }
  },
  {
    id: "b2-10",
    level: "B2",
    order: 10,
    title: "Goethe B2 Exam Playbook — Hören (about 40 min)",
    subtitle: "Track one-time details, changing opinions and who said what.",
    estimatedMinutes: 14,
    objective: "Use the preview time to identify differences between options and choose a listening strategy for each of the four parts.",
    sections: [
      {
        heading: "Know when you get a second chance",
        explanation: "The adult model exam has 30 items. The recording sets the pace. In the preview, mark the one detail that separates each option from its rivals. Listen for that idea even if the recording uses a different word.",
        table: {
          headers: [
            "Part",
            "Plays",
            "Strategy"
          ],
          rows: [
            [
              "1 · 1–10",
              "Once per clip",
              "Five short texts, two items each. Read both the true/false statement and the choice question before listening."
            ],
            [
              "2 · 11–16",
              "Twice",
              "Preview the interview questions for 90 seconds. First follow the answers, then verify details."
            ],
            [
              "3 · 17–22",
              "Once",
              "Use 60 seconds to map the speakers. Assign each claim to the person who endorses it."
            ],
            [
              "4 · 23–30",
              "Twice",
              "Use 90 seconds to scan the talk’s eight questions. Follow the order of ideas, then check doubtful choices."
            ]
          ]
        },
        bullets: [
          "The preview times are from the adult model recording. Follow the instructions you hear on the day. For Teil 1 the model gives 15 seconds for the example, not 15 seconds to read the entire part.",
          "If you miss a one-play answer, make a provisional choice and find the next cue. On a second play, verify the words that distinguish your two best options."
        ]
      },
      {
        heading: "Follow the speaker’s final position",
        explanation: "A speaker may quote a colleague, acknowledge a benefit and still disagree. Record a short label for the speaker plus a sign for support or opposition. Change it when the position changes.",
        table: {
          headers: [
            "Signal",
            "What to listen for"
          ],
          rows: [
            [
              "Anfangs dachte ich …",
              "An earlier belief that may change"
            ],
            [
              "Das stimmt zwar, aber …",
              "A concession followed by a limit"
            ],
            [
              "Anders als meine Kollegin …",
              "A change of speaker perspective"
            ],
            [
              "Inzwischen bin ich dafür.",
              "The speaker’s current position"
            ],
            [
              "Genauer gesagt …",
              "A correction or more precise detail"
            ]
          ]
        },
        bullets: [
          "Listen to the exchange below with English hidden. Identify who changed their mind, what condition remains and which days are proposed.",
          "These line players rehearse the language. Use the full Goethe recording for natural voices, timed pauses and a realistic single-play run. Aim for at least 18 correct out of 30."
        ]
      }
    ],
    examples: [
      {
        de: "Zunächst war ich dagegen, inzwischen sehe ich das anders.",
        en: "At first I was against it, but now I see it differently."
      },
      {
        de: "Das klingt zwar gut, aber die Kosten sind zu hoch.",
        en: "That sounds good, but the costs are too high."
      },
      {
        de: "Der Termin ist am Dienstag, genauer gesagt am Dienstagvormittag.",
        en: "The appointment is on Tuesday, more precisely on Tuesday morning."
      },
      {
        de: "Meine Kollegin ist skeptisch, ich dagegen bin überzeugt.",
        en: "My colleague is skeptical, whereas I’m convinced."
      },
      {
        de: "Dem kann ich nur teilweise zustimmen.",
        en: "I can only partly agree with that."
      },
      {
        de: "Unter dieser Bedingung wäre ich dafür.",
        en: "Under that condition I’d be in favor."
      }
    ],
    dialogue: {
      title: "A discussion about remote work",
      lines: [
        {
          speaker: "Moderatorin",
          de: "Sie waren anfangs gegen feste Bürotage. Warum?",
          en: "You initially opposed fixed office days. Why?"
        },
        {
          speaker: "Daniel",
          de: "Ich wollte meine Woche selbst planen. Inzwischen sehe ich aber auch die Vorteile.",
          en: "I wanted to plan my own week. Now I see the benefits too."
        },
        {
          speaker: "Moderatorin",
          de: "Würden Sie zwei gemeinsame Tage befürworten?",
          en: "Would you support two days together?"
        },
        {
          speaker: "Daniel",
          de: "Ja, sofern wir die Tage selbst wählen dürfen.",
          en: "Yes, provided we can choose the days ourselves."
        },
        {
          speaker: "Moderatorin",
          de: "Welche Tage würden Sie vorschlagen?",
          en: "Which days would you suggest?"
        },
        {
          speaker: "Daniel",
          de: "Dienstag und Donnerstag. Montags bin ich oft unterwegs.",
          en: "Tuesday and Thursday. I’m often away on Mondays."
        }
      ]
    },
    commonMistake: {
      wrong: "Daniel rejects all shared office days.",
      right: "Daniel accepts two shared days if the team can choose them.",
      why: "Anfangs describes the old view. Inzwischen signals the shift, and sofern limits his agreement."
    },
    checkpoint: [
      {
        prompt: "Which parts are played only once in the adult model?",
        options: [
          "1 and 2",
          "1 and 3",
          "2 and 4",
          "3 and 4"
        ],
        correctIndex: 1,
        explanation: "The short clips and the multi-speaker discussion have one play."
      },
      {
        prompt: "Which is Daniel’s condition?",
        options: [
          "Only one office day",
          "A higher salary",
          "The team chooses the days",
          "No Thursday meetings"
        ],
        correctIndex: 2,
        explanation: "Sofern introduces his condition about choosing the days."
      },
      {
        prompt: "Anfangs war ich skeptisch, inzwischen bin ich überzeugt. What is the current view?",
        options: [
          "Convinced",
          "Undecided",
          "Opposed",
          "Still skeptical"
        ],
        correctIndex: 0,
        explanation: "Inzwischen marks the updated attitude."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Hören"
    }
  },
  {
    id: "b2-11",
    level: "B2",
    order: 11,
    title: "Goethe B2 Exam Playbook — Schreiben (75 min)",
    subtitle: "Plan a forum post and a formal message around four content points each.",
    estimatedMinutes: 15,
    objective: "Build two complete texts in different registers, then check the four scoring criteria before time runs out.",
    sections: [
      {
        heading: "Teil 1 · Forumbeitrag · about 150 words",
        explanation: "Use 50 minutes as a practice budget. Spend 5 mapping the four instructions, 38 drafting and 7 checking. For this practice task, discuss public transport, explain why people drive, propose alternatives and describe their benefits. Adapt the structure to the actual task.",
        table: {
          headers: [
            "Paragraph",
            "Purpose",
            "German starter"
          ],
          rows: [
            [
              "1 · 25 words",
              "Introduce the issue and state a view",
              "In meiner Stadt wird oft darüber diskutiert, ob … Ich finde, dass …"
            ],
            [
              "2 · 35 words",
              "Explain causes with an example",
              "Ein Grund dafür ist, dass … Das zeigt sich etwa bei …"
            ],
            [
              "3 · 35 words",
              "Give concrete alternatives",
              "Eine Möglichkeit wäre, … Darüber hinaus könnte man …"
            ],
            [
              "4 · 35 words",
              "Explain benefits and limits",
              "Das hätte den Vorteil, dass … Allerdings …"
            ],
            [
              "5 · 20 words",
              "Conclude with a recommendation",
              "Alles in allem halte ich … für sinnvoll, weil …"
            ]
          ]
        },
        bullets: [
          "These paragraph lengths are planning aids. Follow the word instruction on your paper. Replace the dots with original content and connect the ideas instead of listing prompt points.",
          "Make one claim concrete. Compare Busse sind praktisch with Ein Bus im Zehnminutentakt würde auch Schichtarbeitern eine verlässliche Verbindung bieten."
        ]
      },
      {
        heading: "Teil 2 · Formal message · about 100 words",
        explanation: "Allow 25 minutes, for example 3 to plan, 18 to write and 4 to revise. Imagine you need to move a client meeting. Explain the conflict, acknowledge the inconvenience, suggest an alternative and request confirmation.",
        table: {
          stackOnMobile: true,
          headers: [
            "Paragraph",
            "Move",
            "German model"
          ],
          rows: [
            [
              "Opening",
              "Address the person",
              "Sehr geehrte Frau Roth,"
            ],
            [
              "1 · 25 words",
              "Explain the reason",
              "leider kann ich den vereinbarten Termin nicht wahrnehmen, da …"
            ],
            [
              "2 · 20 words",
              "Recognize the impact",
              "Mir ist bewusst, dass … Bitte entschuldigen Sie …"
            ],
            [
              "3 · 30 words",
              "Offer a workable alternative",
              "Als Ersatztermin schlage ich … vor. Falls Ihnen das nicht passt, …"
            ],
            [
              "4 · 25 words",
              "Request a reply and thank them",
              "Könnten Sie mir bitte bestätigen, ob …? Vielen Dank für …"
            ],
            [
              "Closing",
              "Sign off on separate lines",
              "Mit freundlichen Grüßen\nAlex Wolf"
            ]
          ]
        },
        bullets: [
          "After the greeting comma, continue with lowercase leider. Capitalize Sie, Ihnen and Ihr when addressing the recipient. Write the name on the next line after the closing, without a comma or slash."
        ]
      },
      {
        heading: "Check the scoring criteria",
        explanation: "The adult model awards up to 60 points for the forum post and 40 for the message. The module passes at 60 out of 100. Review each text independently. A zero rating for task fulfillment makes that entire task worth zero.",
        table: {
          headers: [
            "Criterion",
            "What to check"
          ],
          rows: [
            [
              "Aufgabenerfüllung",
              "Did I develop all four instructions in the right register for this reader?"
            ],
            [
              "Kohärenz",
              "Does each paragraph advance the argument with clear links and references?"
            ],
            [
              "Wortschatz",
              "Are my nouns, verbs and collocations precise and varied?"
            ],
            [
              "Strukturen",
              "Did I use varied sentence patterns accurately, including endings, spelling and punctuation?"
            ]
          ]
        },
        bullets: [
          "Underline where each requested action is fulfilled. Then check finite verbs after dass, weil and obwohl. Save the final minute for the recipient’s name, salutation and closing.",
          "Stufe’s AI feedback is an estimate for practice. Its four equal bars do not reproduce the official weighting."
        ]
      }
    ],
    examples: [
      {
        de: "Meines Erachtens sollte der Nahverkehr zuverlässiger werden.",
        en: "In my view, local public transport should become more reliable."
      },
      {
        de: "Ein wesentlicher Grund dafür ist der lange Arbeitsweg.",
        en: "One key reason is the long commute."
      },
      {
        de: "Eine Alternative bestünde darin, Fahrgemeinschaften zu bilden.",
        en: "One alternative would be to form carpools."
      },
      {
        de: "Leider kann ich den Termin am Mittwoch nicht wahrnehmen.",
        en: "Unfortunately, I cannot attend Wednesday’s appointment."
      },
      {
        de: "Bitte entschuldigen Sie die kurzfristige Änderung.",
        en: "Please excuse the short-notice change."
      },
      {
        de: "Könnten Sie mir mitteilen, ob Ihnen Freitagvormittag passt?",
        en: "Could you let me know whether Friday morning works for you?"
      }
    ],
    dialogue: {
      title: "Revising an email with a colleague",
      lines: [
        {
          speaker: "Jana",
          de: "Ich habe den Grund erklärt und mich entschuldigt. Was fehlt noch?",
          en: "I’ve explained the reason and apologized. What’s still missing?"
        },
        {
          speaker: "Omar",
          de: "Du könntest einen konkreten Ersatztermin vorschlagen.",
          en: "You could propose a specific alternative time."
        },
        {
          speaker: "Jana",
          de: "Dann schlage ich Freitag um zehn vor. Soll ich um eine Bestätigung bitten?",
          en: "Then I’ll suggest Friday at ten. Should I ask for confirmation?"
        },
        {
          speaker: "Omar",
          de: "Ja, so weiß Frau Roth genau, was sie tun soll.",
          en: "Yes, that way Ms. Roth knows exactly what to do."
        }
      ]
    },
    commonMistake: {
      wrong: "Sehr geehrte Frau Roth, kannst du mir kurz antworten?",
      right: "Sehr geehrte Frau Roth, könnten Sie mir bitte kurz antworten?",
      why: "The formal greeting calls for consistent Sie address. Könnten Sie makes the request courteous."
    },
    checkpoint: [
      {
        prompt: "Which practice split fits the model’s 75 minutes?",
        options: [
          "65 + 10",
          "40 + 35",
          "50 + 25",
          "55 + 25"
        ],
        correctIndex: 2,
        explanation: "The model recommends 50 minutes for the forum post and 25 for the message."
      },
      {
        prompt: "Which line proposes an alternative appointment?",
        options: [
          "Ich bitte um Verständnis.",
          "Als Ersatztermin schlage ich Montag vor.",
          "Leider bin ich verhindert.",
          "Vielen Dank im Voraus."
        ],
        correctIndex: 1,
        explanation: "The second option provides a concrete alternative."
      },
      {
        prompt: "Which criterion covers logical organization and links between paragraphs?",
        options: [
          "Wortschatz",
          "Strukturen",
          "Aussprache",
          "Kohärenz"
        ],
        correctIndex: 3,
        explanation: "Kohärenz concerns how ideas and sections fit together."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "Schreiben"
    }
  },
  {
    id: "b2-12",
    level: "B2",
    order: 12,
    title: "Goethe B2 Exam Playbook — Sprechen (15 + 15 min)",
    subtitle: "Prepare a four-minute talk and take part in a five-minute debate.",
    estimatedMinutes: 15,
    objective: "Plan both parts during individual preparation, speak from notes, answer a follow-up and respond to a partner’s argument.",
    sections: [
      {
        heading: "Prepare for the paired exam",
        explanation: "You have 15 minutes to prepare individually, followed by about 15 minutes for the paired oral module. Choose one of the two presentation topics. Use keywords, not a script. Here is one way to divide your preparation.",
        table: {
          headers: [
            "Prep time",
            "Task"
          ],
          rows: [
            [
              "0–2 min",
              "Read both parts, choose the talk and underline each instruction."
            ],
            [
              "2–9 min",
              "Outline several options, one in detail, benefits, drawbacks and a conclusion."
            ],
            [
              "9–13 min",
              "Prepare a position, a counterargument and an example for the discussion."
            ],
            [
              "13–15 min",
              "Rehearse your first sentence and your final summary."
            ]
          ]
        },
        bullets: [
          "Practice topic: How can adults learn a language while working? Consider evening courses, a language exchange and self-study. Pick one to describe in detail."
        ]
      },
      {
        heading: "Teil 1 · About four minutes per person",
        explanation: "Use this rehearsal outline for the language-learning topic. Adapt it to the verbs on the task card. Leave room after the talk for questions and listen carefully when your partner speaks.",
        table: {
          headers: [
            "Time",
            "Purpose",
            "Redemittel"
          ],
          rows: [
            [
              "0:00–0:30",
              "Introduce and preview",
              "In meinem Vortrag geht es um … Zunächst …"
            ],
            [
              "0:30–1:15",
              "Name several options",
              "Neben … kommen auch … infrage."
            ],
            [
              "1:15–2:15",
              "Explain one option in detail",
              "Auf … möchte ich näher eingehen."
            ],
            [
              "2:15–3:25",
              "Compare benefits and drawbacks",
              "Dafür spricht … Dagegen spricht allerdings …"
            ],
            [
              "3:25–4:00",
              "Evaluate and recommend",
              "Für Berufstätige würde ich … empfehlen, weil …"
            ]
          ]
        },
        bullets: [
          "Show how the option works. Give a schedule, a cost or a personal example. For a follow-up, answer directly and add a reason. Ask your partner something specific, such as Wie ließe sich das finanzieren?"
        ]
      },
      {
        heading: "Teil 2 · About five minutes together",
        explanation: "Debate whether employers should pay for language courses. Share the time. Respond to an actual point your partner made before adding your own. A compromise is useful when appropriate, but you can end with different conclusions.",
        table: {
          headers: [
            "Time",
            "Interaction",
            "Redemittel"
          ],
          rows: [
            [
              "0–1 min",
              "State views and invite a response",
              "Ich bin dafür, weil … Wie sehen Sie das?"
            ],
            [
              "1–3 min",
              "Exchange reasons and challenge a point",
              "Ihr Argument leuchtet mir ein. Allerdings …"
            ],
            [
              "3–4 min",
              "Test an alternative",
              "Könnten wir uns darauf einigen, dass …?"
            ],
            [
              "4–5 min",
              "Summarize agreement or disagreement",
              "Wir sind uns einig, dass … Offen bleibt …"
            ]
          ]
        },
        bullets: [
          "Exam day checklist: confirm the time and venue, bring the identification required by your center, arrive as instructed and follow the rules for phones and permitted materials.",
          "During the exam, speak clearly, use your notes briefly and let your partner finish. If needed, ask Könnten Sie die Frage bitte anders formulieren? End by stating where you stand."
        ]
      }
    ],
    examples: [
      {
        de: "Heute möchte ich verschiedene Lernmöglichkeiten vorstellen.",
        en: "Today I’d like to present different ways of learning."
      },
      {
        de: "Auf den Sprachaustausch möchte ich näher eingehen.",
        en: "I’d like to discuss language exchanges in more detail."
      },
      {
        de: "Ein Vorteil besteht darin, dass man flexibel bleibt.",
        en: "One advantage is that you remain flexible."
      },
      {
        de: "Was halten Sie von diesem Vorschlag?",
        en: "What do you think of this proposal?"
      },
      {
        de: "Ich verstehe Ihren Einwand, teile aber Ihre Schlussfolgerung nicht.",
        en: "I understand your objection but disagree with your conclusion."
      },
      {
        de: "Wir sind uns über das Ziel einig, aber nicht über die Finanzierung.",
        en: "We agree on the goal but not on the funding."
      }
    ],
    dialogue: {
      title: "A shared training budget",
      lines: [
        {
          speaker: "Aylin",
          de: "Meiner Ansicht nach sollten Firmen Sprachkurse bezahlen. Davon profitiert das ganze Team.",
          en: "In my view, companies should pay for language courses. The whole team benefits."
        },
        {
          speaker: "Felix",
          de: "Das überzeugt mich nur teilweise. Wie sollen kleine Betriebe das finanzieren?",
          en: "I’m only partly convinced. How should small businesses fund that?"
        },
        {
          speaker: "Aylin",
          de: "Ein berechtigter Einwand. Wie wäre es mit einem festen Zuschuss pro Person?",
          en: "A fair point. How about a fixed subsidy per person?"
        },
        {
          speaker: "Felix",
          de: "Das wäre denkbar, sofern die Kurse beruflich relevant sind.",
          en: "That could work, provided the courses are relevant to the job."
        },
        {
          speaker: "Aylin",
          de: "Dann wären wir für einen Zuschuss statt einer vollständigen Kostenübernahme?",
          en: "So we’d favor a subsidy rather than covering the full cost?"
        },
        {
          speaker: "Felix",
          de: "Genau. Über die Höhe müssten wir noch sprechen.",
          en: "Exactly. We’d still need to discuss the amount."
        }
      ]
    },
    commonMistake: {
      wrong: "Ich bin dagegen. Jetzt spreche ich über mein nächstes Argument.",
      right: "Sie haben die Kosten angesprochen. Gerade deshalb schlage ich einen Zuschuss vor.",
      why: "The first version ignores the other speaker. Referring to their concern before proposing a solution demonstrates interaction."
    },
    checkpoint: [
      {
        prompt: "How much individual preparation time is available?",
        options: [
          "15 minutes for both parts",
          "15 minutes per part",
          "Four minutes",
          "Five minutes"
        ],
        correctIndex: 0,
        explanation: "The 15-minute preparation block covers both tasks."
      },
      {
        prompt: "What should you do after listing several options in the sample talk?",
        options: [
          "Stop immediately",
          "Read a memorized script",
          "Develop one option and weigh its merits",
          "Switch to the debate"
        ],
        correctIndex: 2,
        explanation: "Detail and evaluation make the talk more than a list."
      },
      {
        prompt: "What remains unresolved in the discussion?",
        options: [
          "Whether to study languages",
          "The amount of the subsidy",
          "The name of the company",
          "Whether courses exist"
        ],
        correctIndex: 1,
        explanation: "Felix says the amount still needs discussion."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "Sprechen"
    }
  }
];
