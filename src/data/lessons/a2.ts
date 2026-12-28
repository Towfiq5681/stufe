import type { Lesson } from "./types";

export const a2: Lesson[] = [
  {
    id: "a2-01",
    level: "A2",
    order: 1,
    title: "The Dative Case (dem / der / dem / den + -n)",
    subtitle: "Say who gets something, needs help or likes the food.",
    estimatedMinutes: 14,
    objective: "Identify a recipient with wem, choose the dative article and add a plural ending where needed.",
    sections: [
      {
        heading: "Who receives what?",
        explanation: "In Mia gibt dem Kind einen Apfel, Mia gives something, the child receives it and the apple changes hands. Ask Wem gibt Mia einen Apfel? to find the dative object. Ask Was gibt Mia dem Kind? to find the accusative object.",
        table: {
          headers: [
            "Group",
            "Nominative",
            "Dative"
          ],
          rows: [
            [
              "Masculine",
              "der Mann",
              "dem Mann"
            ],
            [
              "Feminine",
              "die Frau",
              "der Frau"
            ],
            [
              "Neuter",
              "das Kind",
              "dem Kind"
            ],
            [
              "Plural",
              "die Kinder",
              "den Kindern"
            ]
          ]
        },
        bullets: [
          "In the plural, add -n to the noun when possible. Die Freunde becomes den Freunden. A plural already ending in -n or -s stays unchanged, as in den Frauen and den Autos.",
          "With an indefinite article, use einem Mann, einer Frau and einem Kind. Try replacing dem Kind with each of these recipients."
        ]
      },
      {
        heading: "Seven verbs to learn with wem",
        explanation: "A dative object can also be the only object. With gefallen and schmecken, the thing that appeals to someone is the subject. Check whether that thing is singular or plural before choosing the verb.",
        table: {
          headers: [
            "Verb",
            "Example",
            "Meaning"
          ],
          rows: [
            [
              "helfen",
              "Ich helfe dem Kind.",
              "I help the child."
            ],
            [
              "danken",
              "Wir danken der Ärztin.",
              "We thank the doctor."
            ],
            [
              "gefallen",
              "Die Bilder gefallen mir.",
              "I like the pictures."
            ],
            [
              "gehören",
              "Das Rad gehört Ben.",
              "The bike belongs to Ben."
            ],
            [
              "schmecken",
              "Die Suppe schmeckt mir.",
              "I like the taste of the soup."
            ],
            [
              "passen",
              "Die Schuhe passen ihr.",
              "The shoes fit her."
            ],
            [
              "gratulieren",
              "Ich gratuliere dir.",
              "I congratulate you."
            ]
          ]
        },
        bullets: [
          "Compare Mir gefällt das Bild with Mir gefallen die Bilder. The verb changes with Bild or Bilder, even when mir comes first."
        ]
      }
    ],
    examples: [
      {
        de: "Ich gebe dem Gast die Karte.",
        en: "I give the guest the menu."
      },
      {
        de: "Wir helfen den Kindern.",
        en: "We help the children.",
        note: "Kinder gains a final n."
      },
      {
        de: "Wem gehört die Jacke?",
        en: "Whose jacket is this?"
      },
      {
        de: "Der Kuchen schmeckt meiner Mutter.",
        en: "My mother likes the cake."
      },
      {
        de: "Die Hose passt mir gut.",
        en: "The pants fit me well."
      },
      {
        de: "Wir gratulieren den beiden Frauen.",
        en: "We congratulate the two women."
      }
    ],
    dialogue: {
      title: "At the lost and found",
      lines: [
        {
          speaker: "Mitarbeiterin",
          de: "Guten Tag! Kann ich Ihnen helfen?",
          en: "Hello! Can I help you?"
        },
        {
          speaker: "Sam",
          de: "Ja, ich suche eine blaue Jacke.",
          en: "Yes, I’m looking for a blue jacket."
        },
        {
          speaker: "Mitarbeiterin",
          de: "Gehört diese Jacke Ihnen?",
          en: "Does this jacket belong to you?"
        },
        {
          speaker: "Sam",
          de: "Ja, genau! Ich danke Ihnen.",
          en: "Yes, that’s the one! Thank you."
        }
      ]
    },
    commonMistake: {
      wrong: "Ich helfe die Kinder.",
      right: "Ich helfe den Kindern.",
      why: "Helfen takes the dative. Change die to den and add -n to Kinder."
    },
    checkpoint: [
      {
        prompt: "Wir danken ___ Nachbarin.",
        options: [
          "die",
          "der",
          "den",
          "dem"
        ],
        correctIndex: 1,
        explanation: "Nachbarin is feminine. Danken requires the dative der."
      },
      {
        prompt: "Ich helfe den ___. (friends)",
        options: [
          "Freunde",
          "Freundes",
          "Freund",
          "Freunden"
        ],
        correctIndex: 3,
        explanation: "The plural Freunde adds -n in the dative."
      },
      {
        prompt: "___ gehört das Fahrrad?",
        options: [
          "Wem",
          "Wen",
          "Wer",
          "Was"
        ],
        correctIndex: 0,
        explanation: "Ask wem to find the owner with gehören."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Dative Objects"
    }
  },
  {
    id: "a2-02",
    level: "A2",
    order: 2,
    title: "Dative vs. Accusative & Pronouns",
    subtitle: "Choose mir or mich, ihm or ihn, then put both objects in order.",
    estimatedMinutes: 14,
    objective: "Replace a person or thing with a pronoun and keep the usual order in a neutral statement.",
    sections: [
      {
        heading: "Which form does the verb need?",
        explanation: "Use wer for the subject, wen or was for a direct object and wem for a dative object. Compare Sie sieht mich with Sie hilft mir. The person is the same, but sehen and helfen require different cases.",
        table: {
          headers: [
            "Nominative",
            "Accusative",
            "Dative"
          ],
          rows: [
            [
              "ich",
              "mich",
              "mir"
            ],
            [
              "du",
              "dich",
              "dir"
            ],
            [
              "er",
              "ihn",
              "ihm"
            ],
            [
              "sie (she)",
              "sie",
              "ihr"
            ],
            [
              "es",
              "es",
              "ihm"
            ],
            [
              "wir",
              "uns",
              "uns"
            ],
            [
              "ihr",
              "euch",
              "euch"
            ],
            [
              "sie (they)",
              "sie",
              "ihnen"
            ],
            [
              "Sie (formal)",
              "Sie",
              "Ihnen"
            ]
          ]
        },
        bullets: [
          "Use the grammatical gender of the German noun. Der Schlüssel becomes ihn as a direct object. Das Handy becomes es."
        ]
      },
      {
        heading: "Short pronouns come first",
        explanation: "In a neutral sentence with two noun objects, put the dative recipient before the accusative thing. One unstressed personal pronoun normally comes before a noun. With two such pronouns, put the accusative first.",
        table: {
          headers: [
            "Objects",
            "Example"
          ],
          rows: [
            [
              "Two nouns",
              "Ich gebe dem Mann den Schlüssel."
            ],
            [
              "Recipient replaced",
              "Ich gebe ihm den Schlüssel."
            ],
            [
              "Thing replaced",
              "Ich gebe ihn dem Mann."
            ],
            [
              "Both replaced",
              "Ich gebe ihn ihm."
            ]
          ]
        },
        bullets: [
          "Try the same four steps with der Frau and das Paket. The shortest version is Ich gebe es ihr."
        ]
      }
    ],
    examples: [
      {
        de: "Rufst du mich später an?",
        en: "Will you call me later?"
      },
      {
        de: "Kannst du mir helfen?",
        en: "Can you help me?"
      },
      {
        de: "Wir sehen ihn jeden Tag.",
        en: "We see him every day."
      },
      {
        de: "Ich schicke ihm eine Nachricht.",
        en: "I send him a message."
      },
      {
        de: "Sie zeigt es uns.",
        en: "She shows it to us."
      },
      {
        de: "Ich bringe sie Ihnen.",
        en: "I’ll bring them to you.",
        note: "Formal Ihnen starts with a capital letter."
      }
    ],
    dialogue: {
      title: "Handing over a key",
      lines: [
        {
          speaker: "Nina",
          de: "Hast du den Schlüssel für Leo?",
          en: "Do you have the key for Leo?"
        },
        {
          speaker: "Paul",
          de: "Ja. Soll ich ihn dir geben?",
          en: "Yes. Shall I give it to you?"
        },
        {
          speaker: "Nina",
          de: "Nein, gib ihn bitte Leo.",
          en: "No, please give it to Leo."
        },
        {
          speaker: "Paul",
          de: "Gut, ich gebe ihn ihm gleich.",
          en: "Okay, I’ll give it to him right away."
        }
      ]
    },
    commonMistake: {
      wrong: "Er hilft ihn.",
      right: "Er hilft ihm.",
      why: "Helfen takes the dative ihm. Compare Er sieht ihn, where sehen requires the accusative."
    },
    checkpoint: [
      {
        prompt: "Du siehst ___. (me)",
        options: [
          "mir",
          "ich",
          "mich",
          "mein"
        ],
        correctIndex: 2,
        explanation: "Sehen takes an accusative object."
      },
      {
        prompt: "Der Mantel passt ___. (him)",
        options: [
          "ihm",
          "ihn",
          "er",
          "ihr"
        ],
        correctIndex: 0,
        explanation: "Passen takes the dative, so er becomes ihm."
      },
      {
        prompt: "Ich zeige der Frau das Foto. Replace both objects in neutral order.",
        options: [
          "Ich zeige ihr es.",
          "Ich zeige es ihr.",
          "Ich zeige sie ihm.",
          "Ich zeige ihm sie."
        ],
        correctIndex: 1,
        explanation: "Das Foto becomes es and der Frau becomes ihr. Put es first."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Object Pronouns"
    }
  },
  {
    id: "a2-03",
    level: "A2",
    order: 3,
    title: "Accusative & Dative Prepositions",
    subtitle: "Choose the case after für, mit, zu and nine other prepositions.",
    estimatedMinutes: 15,
    objective: "Recognize fixed-case prepositions and use common contractions in everyday speech.",
    sections: [
      {
        heading: "Five that take the accusative",
        explanation: "A preposition can determine the case even when there is no direct object. Learn each one with a masculine noun so the form den is easy to hear.",
        table: {
          headers: [
            "Word",
            "Meaning",
            "Phrase"
          ],
          rows: [
            [
              "für",
              "for",
              "für den Kurs"
            ],
            [
              "um",
              "around",
              "um den See"
            ],
            [
              "durch",
              "through",
              "durch den Park"
            ],
            [
              "gegen",
              "against",
              "gegen den Wind"
            ],
            [
              "ohne",
              "without",
              "ohne den Schlüssel"
            ]
          ]
        },
        bullets: [
          "Um also gives an exact clock time, as in um acht Uhr. Gegen acht Uhr means around eight."
        ]
      },
      {
        heading: "Seven that take the dative",
        explanation: "The case stays dative even when the phrase describes a destination. Compare mit dem Bus (how you travel) and zu einem Freund (where you go).",
        table: {
          headers: [
            "Word",
            "Meaning",
            "Phrase"
          ],
          rows: [
            [
              "aus",
              "from, out of",
              "aus dem Haus"
            ],
            [
              "bei",
              "at, with",
              "bei der Arbeit"
            ],
            [
              "mit",
              "with, by",
              "mit dem Zug"
            ],
            [
              "nach",
              "after, to",
              "nach dem Essen"
            ],
            [
              "seit",
              "since, for",
              "seit einem Jahr"
            ],
            [
              "von",
              "from",
              "von der Schule"
            ],
            [
              "zu",
              "to",
              "zu einem Arzt"
            ]
          ]
        },
        bullets: [
          "Use nach with most cities and countries without articles, as in nach Berlin. Use zu for a visit to a person."
        ]
      },
      {
        heading: "Listen for the hidden article",
        explanation: "In ordinary unstressed expressions, use the short forms below. Some fixed expressions require them, such as zum Beispiel. Keep a separate article when pointing out a particular person or thing, as in zu dem Arzt dort.",
        table: {
          headers: [
            "Full form",
            "Short form",
            "Example"
          ],
          rows: [
            [
              "zu dem",
              "zum",
              "zum Bahnhof"
            ],
            [
              "zu der",
              "zur",
              "zur Arbeit"
            ],
            [
              "bei dem",
              "beim",
              "beim Arzt"
            ],
            [
              "von dem",
              "vom",
              "vom Markt"
            ],
            [
              "in das",
              "ins",
              "ins Kino"
            ],
            [
              "an das",
              "ans",
              "ans Meer"
            ]
          ]
        },
        bullets: [
          "Ins and ans contain accusative das. In and an themselves can also take the dative, as you’ll see in the next lesson."
        ]
      }
    ],
    examples: [
      {
        de: "Das Paket ist für den Nachbarn.",
        en: "The package is for the neighbor.",
        note: "Nachbar also adds -n here."
      },
      {
        de: "Wir gehen durch den Wald.",
        en: "We walk through the forest."
      },
      {
        de: "Sie fährt mit der Bahn.",
        en: "She travels by train."
      },
      {
        de: "Ich komme gerade vom Sport.",
        en: "I’ve just come back from working out."
      },
      {
        de: "Wir gehen zusammen ins Kino.",
        en: "We’re going to the movies together."
      },
      {
        de: "Im Juli fahren wir ans Meer.",
        en: "In July we’re going to the seaside."
      }
    ],
    dialogue: {
      title: "Finding the bus stop",
      lines: [
        {
          speaker: "Gast",
          de: "Entschuldigung, fährt dieser Bus zum Bahnhof?",
          en: "Excuse me, does this bus go to the station?"
        },
        {
          speaker: "Fahrer",
          de: "Nein, er fährt nur bis zur Post.",
          en: "No, it only goes as far as the post office."
        },
        {
          speaker: "Gast",
          de: "Wie komme ich von dort zum Bahnhof?",
          en: "How do I get to the station from there?"
        },
        {
          speaker: "Fahrer",
          de: "Gehen Sie durch den Park. Der Bahnhof ist gleich dahinter.",
          en: "Walk through the park. The station is just beyond it."
        }
      ]
    },
    commonMistake: {
      wrong: "Ich fahre mit den Bus.",
      right: "Ich fahre mit dem Bus.",
      why: "Mit always takes the dative. The singular masculine article is dem."
    },
    checkpoint: [
      {
        prompt: "Das ist für ___ Lehrer. (one male teacher, definite)",
        options: [
          "der",
          "dem",
          "die",
          "den"
        ],
        correctIndex: 3,
        explanation: "Für requires the masculine accusative den."
      },
      {
        prompt: "Which combines zu and der?",
        options: [
          "zum",
          "zur",
          "vom",
          "beim"
        ],
        correctIndex: 1,
        explanation: "Zur contains the feminine dative article der."
      },
      {
        prompt: "Wir fahren ___ Meer. (an das)",
        options: [
          "ans",
          "am",
          "ins",
          "im"
        ],
        correctIndex: 0,
        explanation: "An plus das contracts to ans."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "Fixed-Case Prepositions"
    }
  },
  {
    id: "a2-04",
    level: "A2",
    order: 4,
    title: "Two-Way Prepositions (Wo? vs. Wohin?)",
    subtitle: "Describe where something is and where you put it.",
    estimatedMinutes: 14,
    objective: "Use all nine Wechselpräpositionen for locations and destinations, even when an activity involves movement.",
    sections: [
      {
        heading: "Location or destination?",
        explanation: "Ask Wo? when something happens within an existing location. Use the dative. Ask Wohin? when someone or something moves into a new position relative to a place. Use the accusative.",
        table: {
          headers: [
            "Word",
            "Wo? · location",
            "Wohin? · destination"
          ],
          rows: [
            [
              "an",
              "am Fenster",
              "ans Fenster"
            ],
            [
              "auf",
              "auf dem Tisch",
              "auf den Tisch"
            ],
            [
              "hinter",
              "hinter der Tür",
              "hinter die Tür"
            ],
            [
              "in",
              "im Garten",
              "in den Garten"
            ],
            [
              "neben",
              "neben dem Bett",
              "neben das Bett"
            ],
            [
              "über",
              "über dem Sofa",
              "über das Sofa"
            ],
            [
              "unter",
              "unter dem Stuhl",
              "unter den Stuhl"
            ],
            [
              "vor",
              "vor der Schule",
              "vor die Schule"
            ],
            [
              "zwischen",
              "zwischen den Stühlen",
              "zwischen die Stühle"
            ]
          ]
        },
        bullets: [
          "Ich laufe im Park means I run inside the park. Ich laufe in den Park means I run into it. Both describe movement.",
          "Im combines in dem. Am combines an dem."
        ]
      },
      {
        heading: "Describe a position or create one",
        explanation: "Use stehen for something upright, liegen for something lying down and sitzen for someone seated. Use stellen, legen and setzen when someone creates the new position.",
        table: {
          headers: [
            "Position",
            "Change of position"
          ],
          rows: [
            [
              "Die Flasche steht auf dem Tisch.",
              "Ich stelle die Flasche auf den Tisch."
            ],
            [
              "Das Buch liegt im Regal.",
              "Ich lege das Buch ins Regal."
            ],
            [
              "Das Kind sitzt auf dem Stuhl.",
              "Ich setze das Kind auf den Stuhl."
            ]
          ]
        },
        bullets: [
          "To sit down yourself, use sich setzen. Say Ich setze mich aufs Sofa, then Ich sitze auf dem Sofa."
        ]
      }
    ],
    examples: [
      {
        de: "Wo liegt mein Handy?",
        en: "Where is my phone?"
      },
      {
        de: "Es liegt unter dem Kissen.",
        en: "It’s under the cushion."
      },
      {
        de: "Ich lege es neben das Bett.",
        en: "I put it next to the bed."
      },
      {
        de: "Die Kinder spielen im Garten.",
        en: "The children are playing in the garden."
      },
      {
        de: "Sie laufen in die Küche.",
        en: "They run into the kitchen."
      },
      {
        de: "Wir stellen die Lampe zwischen die Sessel.",
        en: "We put the lamp between the armchairs."
      }
    ],
    dialogue: {
      title: "Setting up a room",
      lines: [
        {
          speaker: "Mara",
          de: "Wohin soll ich den Tisch stellen?",
          en: "Where should I put the table?"
        },
        {
          speaker: "Tim",
          de: "Stell ihn bitte ans Fenster.",
          en: "Please put it by the window."
        },
        {
          speaker: "Mara",
          de: "Und wo stehen die Stühle jetzt?",
          en: "And where are the chairs now?"
        },
        {
          speaker: "Tim",
          de: "Sie stehen noch hinter der Tür.",
          en: "They’re still behind the door."
        }
      ]
    },
    commonMistake: {
      wrong: "Das Buch liegt auf den Tisch.",
      right: "Das Buch liegt auf dem Tisch.",
      why: "Liegt describes the book’s location. Use dative dem Tisch."
    },
    checkpoint: [
      {
        prompt: "Die Katze schläft ___ Sofa. (on the sofa)",
        options: [
          "auf das",
          "auf dem",
          "auf den",
          "auf der"
        ],
        correctIndex: 1,
        explanation: "Sleeping on the sofa describes a location."
      },
      {
        prompt: "Ich stelle das Glas ___ Tisch. (onto the table)",
        options: [
          "auf dem",
          "auf der",
          "auf den",
          "auf des"
        ],
        correctIndex: 2,
        explanation: "The glass moves to a new position, so use den Tisch."
      },
      {
        prompt: "Which means we are jogging inside the park?",
        options: [
          "Wir joggen in den Park.",
          "Wir joggen zum Park.",
          "Wir joggen aus dem Park.",
          "Wir joggen im Park."
        ],
        correctIndex: 3,
        explanation: "Im Park describes where the jogging happens."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Two-Way Prepositions"
    }
  },
  {
    id: "a2-05",
    level: "A2",
    order: 5,
    title: "Conversational Past (Perfekt with haben)",
    subtitle: "Tell a friend what you did yesterday.",
    estimatedMinutes: 15,
    objective: "Put haben in the finite verb position and build participles for regular, irregular and prefixed verbs.",
    sections: [
      {
        heading: "Build a sentence around two verbs",
        explanation: "For many completed events in conversation, use a form of haben plus the past participle. Conjugate haben for the subject. The participle stays the same and closes the main clause.",
        table: {
          headers: [
            "Opening",
            "Middle",
            "Participle"
          ],
          rows: [
            [
              "Ich habe",
              "heute viel",
              "gelernt."
            ],
            [
              "Gestern hat",
              "Lea Brot",
              "gekauft."
            ],
            [
              "Habt ihr",
              "den Film",
              "gesehen?"
            ],
            [
              "Was hast",
              "du gestern",
              "gemacht?"
            ]
          ]
        },
        bullets: [
          "Most verbs with a direct object use haben. In the next lesson you’ll meet common verbs that use sein."
        ]
      },
      {
        heading: "Recognize the pattern",
        explanation: "Regular participles usually take ge- and -t. Add a linking e when needed, as in gearbeitet. Many strong verbs end in -en and may change their vowel. Memorize the participle with the infinitive.",
        table: {
          headers: [
            "Pattern",
            "Infinitive",
            "Participle"
          ],
          rows: [
            [
              "Regular",
              "machen",
              "gemacht"
            ],
            [
              "Extra e",
              "arbeiten",
              "gearbeitet"
            ],
            [
              "Strong",
              "lesen, schreiben",
              "gelesen, geschrieben"
            ],
            [
              "Mixed",
              "bringen",
              "gebracht"
            ],
            [
              "Separable",
              "einkaufen, anrufen",
              "eingekauft, angerufen"
            ]
          ]
        },
        bullets: [
          "For separable verbs, insert ge after the stressed prefix. Think ein-ge-kauft, but write eingekauft as one word."
        ]
      },
      {
        heading: "When to leave out ge-",
        explanation: "Unstressed inseparable prefixes do not take an extra ge-. Neither do verbs with the stressed suffix -ieren.",
        table: {
          headers: [
            "Beginning or ending",
            "Infinitive",
            "Participle"
          ],
          rows: [
            [
              "be-",
              "besuchen",
              "besucht"
            ],
            [
              "ver-",
              "verkaufen",
              "verkauft"
            ],
            [
              "er-",
              "erklären",
              "erklärt"
            ],
            [
              "ent-",
              "entdecken",
              "entdeckt"
            ],
            [
              "ge-",
              "gehören",
              "gehört"
            ],
            [
              "-ieren",
              "studieren, telefonieren",
              "studiert, telefoniert"
            ]
          ]
        },
        bullets: [
          "Compare gekauft, eingekauft and verkauft. The prefix determines where ge appears or whether it appears at all."
        ]
      }
    ],
    examples: [
      {
        de: "Ich habe heute lange gearbeitet.",
        en: "I worked a long time today."
      },
      {
        de: "Hast du die Zeitung gelesen?",
        en: "Did you read the newspaper?"
      },
      {
        de: "Wir haben zusammen eingekauft.",
        en: "We went shopping together."
      },
      {
        de: "Sie hat ihre Oma besucht.",
        en: "She visited her grandmother."
      },
      {
        de: "Er hat in Wien studiert.",
        en: "He studied in Vienna."
      },
      {
        de: "Ihr habt lange telefoniert.",
        en: "You talked on the phone for a long time."
      }
    ],
    dialogue: {
      title: "After a busy morning",
      lines: [
        {
          speaker: "Lara",
          de: "Was hast du heute Morgen gemacht?",
          en: "What did you do this morning?"
        },
        {
          speaker: "Noah",
          de: "Ich habe eingekauft und das Bad geputzt.",
          en: "I went shopping and cleaned the bathroom."
        },
        {
          speaker: "Lara",
          de: "Hast du auch die Rechnung bezahlt?",
          en: "Did you pay the bill too?"
        },
        {
          speaker: "Noah",
          de: "Ja, das habe ich schon gestern gemacht.",
          en: "Yes, I did that yesterday."
        }
      ]
    },
    commonMistake: {
      wrong: "Wir haben getelefoniert.",
      right: "Wir haben telefoniert.",
      why: "Telefonieren ends in the stressed suffix -ieren, so its participle takes no ge-."
    },
    checkpoint: [
      {
        prompt: "Ich habe gestern Brot ___. (einkaufen)",
        options: [
          "geeinkauft",
          "einkauft",
          "eingekauft",
          "eingekaufen"
        ],
        correctIndex: 2,
        explanation: "Place ge between the prefix ein and the stem kauf, then add -t."
      },
      {
        prompt: "Hast du den Brief ___? (schreiben)",
        options: [
          "geschrieben",
          "geschreibt",
          "schreiben",
          "geschreiben"
        ],
        correctIndex: 0,
        explanation: "Schreiben has the strong participle geschrieben."
      },
      {
        prompt: "Sie hat ihre Tante ___. (besuchen)",
        options: [
          "gebesucht",
          "besuchen",
          "begesucht",
          "besucht"
        ],
        correctIndex: 3,
        explanation: "The inseparable prefix be- blocks ge-."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Perfekt with haben"
    }
  },
  {
    id: "a2-06",
    level: "A2",
    order: 6,
    title: "Perfekt with sein & Past of sein, haben and Modals",
    subtitle: "Tell a travel story and explain a change of plans.",
    estimatedMinutes: 15,
    objective: "Choose sein for common journeys and changes of state, then describe past circumstances with war, hatte and modal forms.",
    sections: [
      {
        heading: "A journey or a change of state",
        explanation: "Many verbs that describe the subject traveling somewhere or entering a new state use sein with no direct object. Bleiben is a useful exception to the travel idea. Learn ist geblieben as a pair.",
        table: {
          headers: [
            "Verb",
            "Perfekt",
            "Meaning"
          ],
          rows: [
            [
              "fahren",
              "ist gefahren",
              "traveled by vehicle"
            ],
            [
              "fliegen",
              "ist geflogen",
              "flew"
            ],
            [
              "gehen",
              "ist gegangen",
              "went on foot"
            ],
            [
              "kommen",
              "ist gekommen",
              "came"
            ],
            [
              "bleiben",
              "ist geblieben",
              "stayed"
            ],
            [
              "werden",
              "ist geworden",
              "became"
            ],
            [
              "aufwachen",
              "ist aufgewacht",
              "woke up"
            ]
          ]
        },
        bullets: [
          "Compare Ich bin nach Leipzig gefahren with Ich habe das Auto gefahren. In the second sentence the car is the direct object.",
          "Use the present form of sein in the Perfekt. Wir sind gestern angekommen means we arrived yesterday."
        ]
      },
      {
        heading: "Past forms you hear every day",
        explanation: "In conversation, speakers often use the simple past (Präteritum) for sein, haben and modal verbs. With a modal, put the other verb in the infinitive at the end.",
        table: {
          headers: [
            "Verb",
            "ich / er",
            "du",
            "wir / sie",
            "ihr"
          ],
          rows: [
            [
              "sein",
              "war",
              "warst",
              "waren",
              "wart"
            ],
            [
              "haben",
              "hatte",
              "hattest",
              "hatten",
              "hattet"
            ],
            [
              "können",
              "konnte",
              "konntest",
              "konnten",
              "konntet"
            ],
            [
              "müssen",
              "musste",
              "musstest",
              "mussten",
              "musstet"
            ],
            [
              "wollen",
              "wollte",
              "wolltest",
              "wollten",
              "wolltet"
            ],
            [
              "dürfen",
              "durfte",
              "durftest",
              "durften",
              "durftet"
            ],
            [
              "sollen",
              "sollte",
              "solltest",
              "sollten",
              "solltet"
            ]
          ]
        },
        bullets: [
          "The modal forms here have no umlaut. Ich konnte means I was able to. Ich könnte describes a possibility."
        ]
      }
    ],
    examples: [
      {
        de: "Wir sind nach Prag gefahren.",
        en: "We traveled to Prague."
      },
      {
        de: "Wann bist du aufgewacht?",
        en: "When did you wake up?"
      },
      {
        de: "Es ist dunkel geworden.",
        en: "It got dark."
      },
      {
        de: "Ich war müde und hatte Hunger.",
        en: "I was tired and hungry."
      },
      {
        de: "Wir mussten lange warten.",
        en: "We had to wait a long time."
      },
      {
        de: "Ich durfte früher gehen.",
        en: "I was allowed to leave early."
      }
    ],
    dialogue: {
      title: "A missed train",
      lines: [
        {
          speaker: "Jonas",
          de: "Warum bist du so spät gekommen?",
          en: "Why did you arrive so late?"
        },
        {
          speaker: "Eda",
          de: "Mein Zug hatte Verspätung.",
          en: "My train was delayed."
        },
        {
          speaker: "Jonas",
          de: "Konntest du den Bus noch nehmen?",
          en: "Were you still able to catch the bus?"
        },
        {
          speaker: "Eda",
          de: "Nein, ich musste zu Fuß gehen.",
          en: "No, I had to walk."
        }
      ]
    },
    commonMistake: {
      wrong: "Wir haben zu Hause geblieben.",
      right: "Wir sind zu Hause geblieben.",
      why: "Bleiben forms its Perfekt with sein even though it describes staying in place."
    },
    checkpoint: [
      {
        prompt: "Lina ___ nach Madrid geflogen.",
        options: [
          "hat",
          "ist",
          "sind",
          "habe"
        ],
        correctIndex: 1,
        explanation: "Travel by air here takes sein, and Lina takes ist."
      },
      {
        prompt: "Gestern ___ wir keine Zeit. (simple past)",
        options: [
          "haben",
          "war",
          "hatten",
          "hatte"
        ],
        correctIndex: 2,
        explanation: "The wir form of haben in the simple past is hatten."
      },
      {
        prompt: "Ich ___ früher gehen. (was allowed to)",
        options: [
          "durfte",
          "musste",
          "wollte",
          "sollte"
        ],
        correctIndex: 0,
        explanation: "Durfte expresses permission in the past."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Perfekt with sein and Past Modals"
    }
  },
  {
    id: "a2-07",
    level: "A2",
    order: 7,
    title: "Subordinate Clauses (weil, dass, wenn, ob)",
    subtitle: "Give a reason, report an idea or ask an indirect question.",
    estimatedMinutes: 14,
    objective: "Choose a connector, add the comma and move the conjugated verb to the end of the dependent clause.",
    sections: [
      {
        heading: "Match the connector to your meaning",
        explanation: "A subordinate clause depends on another clause. In standard written German, separate the clauses with a comma and put the conjugated verb last in the subordinate clause.",
        table: {
          headers: [
            "Connector",
            "Use",
            "Example"
          ],
          rows: [
            [
              "weil",
              "reason, because",
              "Ich gehe, weil ich müde bin."
            ],
            [
              "dass",
              "reported fact or idea, that",
              "Ich hoffe, dass du kommst."
            ],
            [
              "wenn",
              "condition or repeated event, if or when",
              "Ich lese, wenn ich Zeit habe."
            ],
            [
              "ob",
              "indirect yes/no question, whether",
              "Ich frage, ob der Laden offen ist."
            ]
          ]
        },
        bullets: [
          "Can you turn the idea into a yes/no question? Ist der Laden offen? becomes Ich weiß nicht, ob der Laden offen ist. A condition instead takes wenn."
        ]
      },
      {
        heading: "Start with the dependent clause",
        explanation: "The whole opening clause counts as position one of the main clause. The main verb follows the comma immediately. Listen for two conjugated verbs on either side of the comma.",
        table: {
          headers: [
            "First clause",
            "Main clause"
          ],
          rows: [
            [
              "Wenn es regnet,",
              "bleibe ich zu Hause."
            ],
            [
              "Weil ich krank bin,",
              "rufe ich den Arzt an."
            ],
            [
              "Wenn du Zeit hast,",
              "können wir reden."
            ]
          ]
        },
        bullets: [
          "With two verbs in the subordinate clause, the conjugated one still goes last. Compare weil ich arbeiten muss and weil ich gearbeitet habe.",
          "A separable prefix rejoins its verb here. Ich rufe an becomes weil ich anrufe."
        ]
      }
    ],
    examples: [
      {
        de: "Ich nehme den Bus, weil es regnet.",
        en: "I’m taking the bus because it’s raining."
      },
      {
        de: "Ich glaube, dass sie heute arbeitet.",
        en: "I think she’s working today."
      },
      {
        de: "Wenn du kommst, koche ich für uns.",
        en: "If you come, I’ll cook for us."
      },
      {
        de: "Weißt du, ob der Zug pünktlich ist?",
        en: "Do you know whether the train is on time?"
      },
      {
        de: "Ich gehe früh ins Bett, weil ich morgen arbeiten muss.",
        en: "I’m going to bed early because I have to work tomorrow."
      },
      {
        de: "Er sagt, dass er schon gegessen hat.",
        en: "He says he’s already eaten."
      }
    ],
    dialogue: {
      title: "Making plans after work",
      lines: [
        {
          speaker: "Eva",
          de: "Weißt du, ob das Café heute offen ist?",
          en: "Do you know whether the café is open today?"
        },
        {
          speaker: "Karim",
          de: "Ich glaube, dass es um sechs schließt.",
          en: "I think it closes at six."
        },
        {
          speaker: "Eva",
          de: "Wenn wir jetzt gehen, haben wir noch Zeit.",
          en: "If we leave now, we still have time."
        },
        {
          speaker: "Karim",
          de: "Gut, ich komme mit, weil ich auch Hunger habe.",
          en: "Good, I’ll come along because I’m hungry too."
        }
      ]
    },
    commonMistake: {
      wrong: "Wenn es regnet, ich bleibe zu Hause.",
      right: "Wenn es regnet, bleibe ich zu Hause.",
      why: "The opening wenn clause fills position one, so bleibe comes before ich."
    },
    checkpoint: [
      {
        prompt: "Ich bleibe zu Hause, weil ___.",
        options: [
          "ich bin krank",
          "bin ich krank",
          "krank ich bin",
          "ich krank bin"
        ],
        correctIndex: 3,
        explanation: "Bin comes last after weil."
      },
      {
        prompt: "I wonder whether she’s coming. Ich frage mich, ___ sie kommt.",
        options: [
          "ob",
          "wenn",
          "weil",
          "denn"
        ],
        correctIndex: 0,
        explanation: "Ob introduces an indirect yes/no question."
      },
      {
        prompt: "Wenn ich Zeit habe, ___ dich an.",
        options: [
          "ich rufe",
          "rufe ich",
          "ich anrufe",
          "anrufe ich"
        ],
        correctIndex: 1,
        explanation: "The main clause begins with rufe after the comma."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Subordinate Clauses"
    }
  },
  {
    id: "a2-08",
    level: "A2",
    order: 8,
    title: "Reflexive Verbs (sich freuen, sich beeilen, sich kümmern um + Akk.)",
    subtitle: "Talk about care, feelings and daily routines.",
    estimatedMinutes: 13,
    objective: "Match reflexive pronouns to the subject and choose between mich and mir when describing an action.",
    sections: [
      {
        heading: "When the subject refers back to itself",
        explanation: "A reflexive pronoun refers to the subject. In Ich wasche mich, I wash myself. In Ich wasche mir die Hände, the hands are the direct object and mir identifies whose hands they are.",
        table: {
          headers: [
            "Subject",
            "Accusative",
            "Dative"
          ],
          rows: [
            [
              "ich",
              "mich",
              "mir"
            ],
            [
              "du",
              "dich",
              "dir"
            ],
            [
              "er / sie / es",
              "sich",
              "sich"
            ],
            [
              "wir",
              "uns",
              "uns"
            ],
            [
              "ihr",
              "euch",
              "euch"
            ],
            [
              "sie / Sie",
              "sich",
              "sich"
            ]
          ]
        },
        bullets: [
          "Only ich and du have visibly different reflexive forms in these two cases. Compare Du wäschst dich with Du wäschst dir die Haare."
        ]
      },
      {
        heading: "Keep the preposition with the verb",
        explanation: "Learn reflexive verbs as complete phrases. The reflexive pronoun and the noun after the preposition have separate jobs. In Ich kümmere mich um den Hund, mich refers to me and den Hund follows um.",
        table: {
          headers: [
            "Expression",
            "Use",
            "Example"
          ],
          rows: [
            [
              "sich freuen auf + Akk.",
              "look forward to",
              "Ich freue mich auf den Urlaub."
            ],
            [
              "sich freuen über + Akk.",
              "be pleased about",
              "Sie freut sich über das Geschenk."
            ],
            [
              "sich beeilen",
              "hurry",
              "Wir müssen uns beeilen."
            ],
            [
              "sich kümmern um + Akk.",
              "take care of",
              "Er kümmert sich um den Hund."
            ]
          ]
        },
        bullets: [
          "After a time expression, keep a subject pronoun before the reflexive pronoun. Heute kümmere ich mich um den Einkauf."
        ]
      }
    ],
    examples: [
      {
        de: "Ich freue mich auf Samstag.",
        en: "I’m looking forward to Saturday."
      },
      {
        de: "Freust du dich über die Nachricht?",
        en: "Are you happy about the news?"
      },
      {
        de: "Wir beeilen uns.",
        en: "We’re hurrying."
      },
      {
        de: "Ihr kümmert euch um die Kinder.",
        en: "You’re looking after the children."
      },
      {
        de: "Er wäscht sich.",
        en: "He washes himself."
      },
      {
        de: "Ich putze mir die Zähne.",
        en: "I brush my teeth."
      }
    ],
    dialogue: {
      title: "Getting ready for a party",
      lines: [
        {
          speaker: "Lotte",
          de: "Beeilst du dich bitte?",
          en: "Can you hurry up, please?"
        },
        {
          speaker: "Sam",
          de: "Ja, ich wasche mir nur noch die Hände.",
          en: "Yes, I’m just washing my hands."
        },
        {
          speaker: "Lotte",
          de: "Wer kümmert sich um den Kuchen?",
          en: "Who’s taking care of the cake?"
        },
        {
          speaker: "Sam",
          de: "Das mache ich. Ich freue mich schon auf die Party!",
          en: "I’ll do that. I’m already looking forward to the party!"
        }
      ]
    },
    commonMistake: {
      wrong: "Ich wasche mich die Hände.",
      right: "Ich wasche mir die Hände.",
      why: "Die Hände is already the accusative object. Use the dative mir for the person affected."
    },
    checkpoint: [
      {
        prompt: "Du musst ___ beeilen.",
        options: [
          "dir",
          "sich",
          "dich",
          "mich"
        ],
        correctIndex: 2,
        explanation: "Sich beeilen takes the accusative reflexive dich with du."
      },
      {
        prompt: "Ich putze ___ die Zähne.",
        options: [
          "mir",
          "mich",
          "sich",
          "uns"
        ],
        correctIndex: 0,
        explanation: "Die Zähne is the direct object, so the reflexive is dative."
      },
      {
        prompt: "Sie kümmert sich um ___ Hund. (the dog)",
        options: [
          "der",
          "dem",
          "des",
          "den"
        ],
        correctIndex: 3,
        explanation: "Um takes the accusative, so der Hund becomes den Hund."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Reflexive Verbs"
    }
  },
  {
    id: "a2-09",
    level: "A2",
    order: 9,
    title: "Comparatives & Superlatives (größer als, so … wie, am besten)",
    subtitle: "Compare prices, places and preferences.",
    estimatedMinutes: 12,
    objective: "Describe equal and unequal qualities and choose a favorite from several options.",
    sections: [
      {
        heading: "Three degrees of comparison",
        explanation: "Use so … wie for equality and a comparative plus als for a difference. To describe the highest degree after a verb, use am plus the superlative ending -sten or -esten.",
        table: {
          headers: [
            "Base",
            "Comparative",
            "Superlative"
          ],
          rows: [
            [
              "schnell",
              "schneller",
              "am schnellsten"
            ],
            [
              "klein",
              "kleiner",
              "am kleinsten"
            ],
            [
              "alt",
              "älter",
              "am ältesten"
            ],
            [
              "groß",
              "größer",
              "am größten"
            ],
            [
              "kalt",
              "kälter",
              "am kältesten"
            ],
            [
              "teuer",
              "teurer",
              "am teuersten"
            ]
          ]
        },
        bullets: [
          "Many short adjectives gain an umlaut, but not all. Learn the three forms together. An extra e helps after the t in kalt and alt.",
          "Compare Dieses Zimmer ist so groß wie meins with Dieses Zimmer ist größer als meins."
        ]
      },
      {
        heading: "Memorize three common exceptions",
        explanation: "Use gut to describe quality, viel for quantity and gern for something you enjoy doing. Lieber before an activity often translates as prefer to.",
        table: {
          headers: [
            "Base",
            "Comparative",
            "Superlative"
          ],
          rows: [
            [
              "gut",
              "besser",
              "am besten"
            ],
            [
              "viel",
              "mehr",
              "am meisten"
            ],
            [
              "gern",
              "lieber",
              "am liebsten"
            ]
          ]
        },
        bullets: [
          "Ich trinke mehr Tee describes an amount. Ich trinke lieber Tee describes a preference. Name two things you like, then say which you like best."
        ]
      }
    ],
    examples: [
      {
        de: "Der Bus ist günstiger als der Zug.",
        en: "The bus is cheaper than the train."
      },
      {
        de: "Heute ist es so kalt wie gestern.",
        en: "Today it’s as cold as yesterday."
      },
      {
        de: "Mein Bruder ist älter als ich.",
        en: "My brother is older than I am."
      },
      {
        de: "Dieser Mantel passt mir am besten.",
        en: "This coat fits me best."
      },
      {
        de: "Wir brauchen mehr Zeit.",
        en: "We need more time."
      },
      {
        de: "Am liebsten fahre ich Rad.",
        en: "I like cycling best."
      }
    ],
    dialogue: {
      title: "Choosing a hotel",
      lines: [
        {
          speaker: "Anna",
          de: "Welches Hotel ist günstiger?",
          en: "Which hotel is cheaper?"
        },
        {
          speaker: "Jo",
          de: "Das Hotel am Park ist billiger als das am Markt.",
          en: "The hotel by the park is cheaper than the one by the market."
        },
        {
          speaker: "Anna",
          de: "Ist es auch so ruhig wie das am Markt?",
          en: "Is it as quiet as the one by the market too?"
        },
        {
          speaker: "Jo",
          de: "Ja, und das Frühstück ist dort am besten.",
          en: "Yes, and the breakfast there is the best."
        }
      ]
    },
    commonMistake: {
      wrong: "Berlin ist größer wie Bonn.",
      right: "Berlin ist größer als Bonn.",
      why: "Use als after a comparative in standard German. Wie belongs with equality comparisons such as so groß wie."
    },
    checkpoint: [
      {
        prompt: "Der Zug ist schneller ___ der Bus.",
        options: [
          "wie",
          "als",
          "so",
          "am"
        ],
        correctIndex: 1,
        explanation: "Schneller signals an unequal comparison."
      },
      {
        prompt: "Mein Zimmer ist so hell ___ deins.",
        options: [
          "als",
          "mehr",
          "wie",
          "am"
        ],
        correctIndex: 2,
        explanation: "So … wie expresses equality."
      },
      {
        prompt: "Von allen Sportarten mag ich Tennis ___. (best)",
        options: [
          "am liebsten",
          "lieber",
          "mehr",
          "am vielsten"
        ],
        correctIndex: 0,
        explanation: "Am liebsten expresses the strongest preference."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Comparatives"
    }
  },
  {
    id: "a2-10",
    level: "A2",
    order: 10,
    title: "Polite Requests & Everyday Konjunktiv II",
    subtitle: "Ask for a favor, order politely and write to an office.",
    estimatedMinutes: 12,
    objective: "Choose a polite request pattern and place the noun or infinitive that completes it.",
    sections: [
      {
        heading: "Match the form to the request",
        explanation: "Use the Konjunktiv II to leave room for the other person to respond. These forms sound less direct than an order. Keep formal Sie capitalized in speech transcripts and emails.",
        table: {
          headers: [
            "Pattern",
            "Use",
            "Example"
          ],
          rows: [
            [
              "Könnten Sie …?",
              "Ask for help",
              "Könnten Sie mir helfen?"
            ],
            [
              "Ich hätte gern …",
              "Ask for something",
              "Ich hätte gern einen Tee."
            ],
            [
              "Ich würde gern …",
              "Ask to do something",
              "Ich würde gern bezahlen."
            ],
            [
              "Wäre es möglich, …?",
              "Ask if feasible",
              "Wäre es möglich, später zu kommen?"
            ]
          ]
        },
        bullets: [
          "After hätte gern, choose the correct accusative article. After würde gern, put the infinitive at the end. In the pattern Wäre es möglich, … zu …?, keep the comma and zu."
        ]
      },
      {
        heading: "Adapt the request to the listener",
        explanation: "A friend can receive a polite request with du. Use Sie with an unfamiliar person at an office. Notice how the umlaut distinguishes konnte (was able to) from könnte (could).",
        table: {
          headers: [
            "Person",
            "können",
            "haben",
            "werden",
            "sein"
          ],
          rows: [
            [
              "ich",
              "könnte",
              "hätte",
              "würde",
              "wäre"
            ],
            [
              "du",
              "könntest",
              "hättest",
              "würdest",
              "wärst"
            ],
            [
              "Sie",
              "könnten",
              "hätten",
              "würden",
              "wären"
            ]
          ]
        },
        bullets: [
          "Try a short email. Start with Guten Tag, Frau Wolf! Then write Ich würde gern meinen Termin ändern. Hätten Sie am Freitag Zeit? Close with Vielen Dank und freundliche Grüße and your name."
        ]
      }
    ],
    examples: [
      {
        de: "Ich hätte gern ein Glas Wasser.",
        en: "I’d like a glass of water."
      },
      {
        de: "Könnten Sie das bitte aufschreiben?",
        en: "Could you write that down, please?"
      },
      {
        de: "Ich würde gern ein Konto eröffnen.",
        en: "I’d like to open an account."
      },
      {
        de: "Hätten Sie morgen Zeit?",
        en: "Would you have time tomorrow?"
      },
      {
        de: "Wäre es möglich, den Termin zu verschieben?",
        en: "Would it be possible to reschedule the appointment?"
      },
      {
        de: "Könntest du mir kurz helfen?",
        en: "Could you give me a hand for a moment?"
      }
    ],
    dialogue: {
      title: "At the registration office",
      lines: [
        {
          speaker: "Besucherin",
          de: "Guten Tag, ich würde gern meine Adresse ändern.",
          en: "Hello, I’d like to change my address."
        },
        {
          speaker: "Mitarbeiter",
          de: "Hätten Sie bitte Ihren Ausweis für mich?",
          en: "Could I have your ID, please?"
        },
        {
          speaker: "Besucherin",
          de: "Ja, hier. Könnten Sie mir das Formular erklären?",
          en: "Yes, here it is. Could you explain the form to me?"
        },
        {
          speaker: "Mitarbeiter",
          de: "Natürlich. Tragen Sie hier bitte Ihre neue Adresse ein.",
          en: "Of course. Please enter your new address here."
        }
      ]
    },
    commonMistake: {
      wrong: "Ich würde gern einen Tee.",
      right: "Ich hätte gern einen Tee.",
      why: "For a complete request with a noun alone, use hätte gern. With würde, add an infinitive such as trinken."
    },
    checkpoint: [
      {
        prompt: "Ask formally. ___ Sie mir bitte helfen?",
        options: [
          "Könntest",
          "Könnten",
          "Könnte",
          "Könntet"
        ],
        correctIndex: 1,
        explanation: "Formal Sie takes könnten."
      },
      {
        prompt: "Ich hätte gern ___ Kaffee. (one coffee)",
        options: [
          "einem",
          "eine",
          "ein",
          "einen"
        ],
        correctIndex: 3,
        explanation: "Der Kaffee takes the masculine accusative einen."
      },
      {
        prompt: "Ich würde gern früher ___.",
        options: [
          "gehe",
          "gegangen",
          "gehen",
          "geht"
        ],
        correctIndex: 2,
        explanation: "The conjugated würde needs an infinitive here."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "Polite Requests"
    }
  },
  {
    id: "a2-11",
    level: "A2",
    order: 11,
    title: "Time Expressions & Connectors",
    subtitle: "Explain when something happened and what followed.",
    estimatedMinutes: 14,
    objective: "Distinguish ongoing time from past events and choose the right word order after a connector.",
    sections: [
      {
        heading: "Place an event in time",
        explanation: "Use seit for a situation that began in the past and still holds. German normally uses the present tense here. Vor with a period of time says how long ago an event happened. Ab sets a starting point.",
        table: {
          headers: [
            "Time phrase",
            "Meaning",
            "Example"
          ],
          rows: [
            [
              "seit + dative",
              "since or for",
              "Ich wohne seit einem Jahr hier."
            ],
            [
              "vor + dative",
              "ago",
              "Ich bin vor einem Jahr umgezogen."
            ],
            [
              "ab",
              "starting from",
              "Ab Montag arbeite ich hier."
            ],
            [
              "während + genitive",
              "during",
              "Während des Kurses ist mein Handy aus."
            ]
          ]
        },
        bullets: [
          "With a dated starting point, try ab dem ersten Mai. Während can also introduce a clause meaning while, as in Während ich koche, hört Leo Musik. The conjugated verb goes last in that clause."
        ]
      },
      {
        heading: "Does the connector count as position one?",
        explanation: "Und, aber, oder and denn link main clauses from outside the second clause. The first position after them is still available. Deshalb, dann and trotzdem occupy position one when they open a clause, so the verb comes next.",
        table: {
          headers: [
            "Connector",
            "Meaning",
            "Example"
          ],
          rows: [
            [
              "und",
              "and",
              "Ich lese und du kochst."
            ],
            [
              "aber",
              "but",
              "Es regnet, aber ich gehe raus."
            ],
            [
              "oder",
              "or",
              "Wir kochen oder wir bestellen Pizza."
            ],
            [
              "denn",
              "because",
              "Ich bleibe hier, denn ich bin krank."
            ],
            [
              "deshalb",
              "therefore",
              "Mein Auto ist kaputt. Deshalb fahre ich mit dem Zug."
            ],
            [
              "dann",
              "then",
              "Ich esse. Dann gehe ich los."
            ],
            [
              "trotzdem",
              "nevertheless",
              "Es regnet. Trotzdem gehe ich raus."
            ]
          ]
        },
        bullets: [
          "Use a comma before aber or denn when joining these main clauses. Compare denn ich bin müde with weil ich müde bin.",
          "Give one reason for a late arrival. Turn it into a result with deshalb, then say what happened next with dann."
        ]
      }
    ],
    examples: [
      {
        de: "Ich lerne seit drei Monaten Deutsch.",
        en: "I’ve been learning German for three months."
      },
      {
        de: "Vor zwei Tagen war ich krank.",
        en: "I was sick two days ago."
      },
      {
        de: "Ab morgen bin ich im Urlaub.",
        en: "I’m on vacation starting tomorrow."
      },
      {
        de: "Während der Pause trinken wir Kaffee.",
        en: "We drink coffee during the break."
      },
      {
        de: "Der Bus fällt aus. Deshalb gehe ich zu Fuß.",
        en: "The bus is canceled. That’s why I’m walking."
      },
      {
        de: "Es ist spät. Trotzdem bin ich noch wach.",
        en: "It’s late. Even so, I’m still awake."
      }
    ],
    dialogue: {
      title: "A change of commute",
      lines: [
        {
          speaker: "Omar",
          de: "Seit wann fährst du mit dem Rad?",
          en: "How long have you been cycling to work?"
        },
        {
          speaker: "Lena",
          de: "Seit Mai. Mein Auto ist kaputt, deshalb fahre ich mit dem Rad.",
          en: "Since May. My car is broken, so I cycle."
        },
        {
          speaker: "Omar",
          de: "Und wenn es regnet?",
          en: "And when it rains?"
        },
        {
          speaker: "Lena",
          de: "Dann nehme ich den Bus, denn die Fahrt ist kurz.",
          en: "Then I take the bus because the journey is short."
        }
      ]
    },
    commonMistake: {
      wrong: "Deshalb ich fahre mit dem Zug.",
      right: "Deshalb fahre ich mit dem Zug.",
      why: "Deshalb takes the first position. In this statement the finite verb must follow it."
    },
    checkpoint: [
      {
        prompt: "I moved two years ago. Ich bin ___ zwei Jahren umgezogen.",
        options: [
          "seit",
          "ab",
          "vor",
          "während"
        ],
        correctIndex: 2,
        explanation: "Vor places the completed move in the past."
      },
      {
        prompt: "Es regnet. Trotzdem ___ spazieren.",
        options: [
          "gehe ich",
          "ich gehe",
          "ich gehen",
          "gehe"
        ],
        correctIndex: 0,
        explanation: "Trotzdem takes position one, then come gehe and ich."
      },
      {
        prompt: "Ich bleibe zu Hause, denn ___.",
        options: [
          "bin ich krank",
          "ich bin krank",
          "ich krank bin",
          "krank ich bin"
        ],
        correctIndex: 1,
        explanation: "Denn stands outside the clause, so ich bin keeps ordinary main-clause order."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Time Expressions and Connectors"
    }
  },
  {
    id: "a2-12",
    level: "A2",
    order: 12,
    title: "A2 Everyday Mastery & Checkpoint Review",
    subtitle: "Reschedule an appointment, recount a trip and invite a friend.",
    estimatedMinutes: 15,
    objective: "Handle a scheduling conflict politely, connect past events and write an invitation with usable directions.",
    sections: [
      {
        heading: "Call the doctor’s office",
        explanation: "State the problem, ask for a time, then confirm the day and hour. Use seit with the present tense for symptoms that are still there. Give a reason with weil if a time does not work.",
        table: {
          headers: [
            "Goal",
            "Useful phrase"
          ],
          rows: [
            [
              "Describe symptoms",
              "Ich habe seit gestern Halsschmerzen."
            ],
            [
              "Ask for a slot",
              "Hätten Sie heute noch einen Termin frei?"
            ],
            [
              "Explain a conflict",
              "Um drei kann ich nicht, weil ich arbeiten muss."
            ],
            [
              "Suggest a new time",
              "Könnte ich stattdessen um fünf kommen?"
            ],
            [
              "Confirm",
              "Gut, dann komme ich um fünf."
            ]
          ]
        },
        bullets: [
          "Try the call again with a friend. Change the symptom, the day it started and the time you can come."
        ]
      },
      {
        heading: "Tell a story and invite someone",
        explanation: "Give the reader a time, a place and a reason to reply. In a past story, alternate sein for the journey with haben for activities. In an invitation, give the route from a place your reader can find.",
        table: {
          headers: [
            "Message part",
            "Model text"
          ],
          rows: [
            [
              "Greeting and trip",
              "Hallo Ali, am Samstag bin ich nach Bonn gefahren."
            ],
            [
              "Activity",
              "Dort habe ich viele Fotos gemacht."
            ],
            [
              "Invitation",
              "Möchtest du am Freitag um sechs zu mir kommen? Ich zeige dir die Fotos."
            ],
            [
              "Directions",
              "Nimm den Bus bis zum Markt. Geh dann geradeaus und an der Post links. Ich wohne in der Gartenstraße 8."
            ],
            [
              "Reply and close",
              "Kannst du kommen? Schreib mir bitte kurz. Liebe Grüße, Lea"
            ]
          ]
        },
        bullets: [
          "Rewrite the message for a different town. Include one change of plan with leider and offer an alternative day."
        ]
      },
      {
        heading: "Goethe A2 readiness check",
        explanation: "Try these four tasks without the English translations. Repeat the task that felt least comfortable. This self-check covers everyday communication and does not predict an official exam result.",
        table: {
          headers: [
            "Skill",
            "Can you do this independently?"
          ],
          rows: [
            [
              "Listening",
              "Play the call below without looking. Identify the symptom and both appointment times."
            ],
            [
              "Reading",
              "Find the meeting day, bus stop and street number in the invitation."
            ],
            [
              "Writing",
              "Reply to Lea, explain why Friday is difficult and propose a different time."
            ],
            [
              "Speaking",
              "Describe a recent trip, ask about a partner’s weekend and agree on a plan."
            ]
          ]
        },
        bullets: [
          "After listening, say the confirmed time in both the 12-hour and 24-hour systems. Then explain why the first time didn’t work."
        ]
      }
    ],
    examples: [
      {
        de: "Ich würde gern einen Termin vereinbaren.",
        en: "I’d like to make an appointment."
      },
      {
        de: "Leider muss ich unser Treffen verschieben.",
        en: "Unfortunately, I have to reschedule our meeting."
      },
      {
        de: "Passt dir Samstag besser?",
        en: "Does Saturday work better for you?"
      },
      {
        de: "Wir sind mit dem Zug ans Meer gefahren.",
        en: "We went to the seaside by train."
      },
      {
        de: "Dort haben wir Freunde besucht.",
        en: "We visited friends there."
      },
      {
        de: "Steig am Markt aus und geh nach links.",
        en: "Get off at the market and go left."
      }
    ],
    dialogue: {
      title: "An appointment by phone",
      lines: [
        {
          speaker: "Praxis",
          de: "Praxis Dr. Klein, guten Morgen!",
          en: "Dr. Klein’s office, good morning!"
        },
        {
          speaker: "Herr Özdemir",
          de: "Guten Morgen, hier ist Özdemir. Ich habe seit gestern Halsschmerzen. Könnte ich heute kommen?",
          en: "Good morning, this is Özdemir. I’ve had a sore throat since yesterday. Could I come in today?"
        },
        {
          speaker: "Praxis",
          de: "Wir hätten um halb elf noch einen Termin frei.",
          en: "We still have an appointment available at ten thirty."
        },
        {
          speaker: "Herr Özdemir",
          de: "Da kann ich leider nicht, weil ich arbeiten muss. Geht es auch später?",
          en: "Unfortunately, I can’t make it then because I have to work. Is a later time possible?"
        },
        {
          speaker: "Praxis",
          de: "Ja, kommen Sie bitte um sechzehn Uhr.",
          en: "Yes, please come at four p.m."
        },
        {
          speaker: "Herr Özdemir",
          de: "Vielen Dank, dann bin ich um vier da.",
          en: "Thank you, I’ll be there at four then."
        }
      ]
    },
    commonMistake: {
      wrong: "Ich habe nach Bonn gefahren und Fotos gemacht.",
      right: "Ich bin nach Bonn gefahren und habe Fotos gemacht.",
      why: "Use sein for the journey and haben for taking photos. Each participle needs the right auxiliary."
    },
    checkpoint: [
      {
        prompt: "Which appointment does the caller accept?",
        options: [
          "10:30",
          "11:30",
          "14:00",
          "16:00"
        ],
        correctIndex: 3,
        explanation: "The practice offers sechzehn Uhr and the caller confirms um vier."
      },
      {
        prompt: "Why can’t the caller come earlier? Weil er ___.",
        options: [
          "muss arbeiten",
          "arbeiten muss",
          "arbeitet muss",
          "muss gearbeitet"
        ],
        correctIndex: 1,
        explanation: "In the weil clause the conjugated modal muss comes last."
      },
      {
        prompt: "Which instruction tells Ali to turn left at the post office?",
        options: [
          "Geh an der Post links.",
          "Geh an der Post rechts.",
          "Steig an der Post aus.",
          "Geh bis zum Markt."
        ],
        correctIndex: 0,
        explanation: "An der Post identifies the turning point and links means left."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "A2 Everyday Review"
    }
  }
];
