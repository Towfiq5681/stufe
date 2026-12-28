import type { Lesson } from "./types";

export const b1: Lesson[] = [
  {
    id: "b1-01",
    level: "B1",
    order: 1,
    title: "Adjective Endings after Definite Articles",
    subtitle: "See the five -e positions in a table of sixteen forms.",
    estimatedMinutes: 14,
    objective: "Choose -e or -en after a definite article by identifying the noun’s case, gender and number.",
    sections: [
      {
        heading: "The weak pattern",
        explanation: "The definite article already marks important grammatical information. An adjective before the noun therefore needs just two possible endings. Read across each row and look for the five cells with -e.",
        table: {
          headers: [
            "Case",
            "Masculine",
            "Feminine",
            "Neuter",
            "Plural"
          ],
          rows: [
            [
              "Nominative",
              "der neue Job",
              "die neue Stelle",
              "das neue Büro",
              "die neuen Jobs"
            ],
            [
              "Accusative",
              "den neuen Job",
              "die neue Stelle",
              "das neue Büro",
              "die neuen Jobs"
            ],
            [
              "Dative",
              "dem neuen Job",
              "der neuen Stelle",
              "dem neuen Büro",
              "den neuen Jobs"
            ],
            [
              "Genitive",
              "des neuen Jobs",
              "der neuen Stelle",
              "des neuen Büros",
              "der neuen Jobs"
            ]
          ]
        },
        bullets: [
          "Use -e in all three nominative singular cells and in the feminine and neuter accusative singular cells. Everywhere else use -en.",
          "Contractions keep the article inside them. Im = in dem, am = an dem and zum = zu dem. The hidden dem still calls for -en, as in im kleinen Büro, am neuen Bahnhof and zum alten Markt.",
          "Without a following noun, the adjective after sein stays unchanged. Compare Der Job ist neu with Das ist der neue Job."
        ]
      },
      {
        heading: "Work backward from the phrase",
        explanation: "First find what determines the case. Then choose the article and finally add the adjective ending. A noun can have its own ending too.",
        table: {
          headers: [
            "Clue",
            "Case",
            "Phrase"
          ],
          rows: [
            [
              "Who starts?",
              "Nominative",
              "der neue Kollege"
            ],
            [
              "Whom do I see?",
              "Accusative",
              "den neuen Kollegen"
            ],
            [
              "mit + dative",
              "Dative",
              "mit dem neuen Kollegen"
            ],
            [
              "Whose desk?",
              "Genitive",
              "der Tisch des neuen Kollegen"
            ]
          ]
        },
        bullets: [
          "Kollege is a weak masculine noun. It becomes Kollegen outside the nominative singular. That final -n belongs to the noun, independently of the adjective."
        ]
      }
    ],
    examples: [
      {
        de: "Der neue Job gefällt mir.",
        en: "I like the new job."
      },
      {
        de: "Ich kenne die neue Chefin schon.",
        en: "I already know the new boss."
      },
      {
        de: "Wir besichtigen das helle Büro.",
        en: "We’re looking around the bright office."
      },
      {
        de: "Ich spreche mit dem neuen Kollegen.",
        en: "I’m talking to the new colleague."
      },
      {
        de: "Die langen Pausen tun uns gut.",
        en: "The long breaks do us good."
      },
      {
        de: "Das ist die Adresse des alten Büros.",
        en: "That’s the address of the old office."
      }
    ],
    dialogue: {
      title: "First day at work",
      lines: [
        {
          speaker: "Nora",
          de: "Wo sitzt die neue Kollegin?",
          en: "Where does the new colleague sit?"
        },
        {
          speaker: "Ben",
          de: "Im kleinen Büro neben der Küche.",
          en: "In the small office next to the kitchen."
        },
        {
          speaker: "Nora",
          de: "Kann ich den freien Tisch am Fenster nehmen?",
          en: "Can I take the free desk by the window?"
        },
        {
          speaker: "Ben",
          de: "Klar, der alte Bildschirm funktioniert auch noch.",
          en: "Sure, the old monitor still works too."
        }
      ]
    },
    commonMistake: {
      wrong: "Ich sehe den neue Kollegen.",
      right: "Ich sehe den neuen Kollegen.",
      why: "Den marks the masculine accusative. After den, the adjective takes -en."
    },
    checkpoint: [
      {
        prompt: "Das ___ Büro ist frei. (hell)",
        options: [
          "hellen",
          "helle",
          "helles",
          "hellem"
        ],
        correctIndex: 1,
        explanation: "Nominative singular after das takes -e."
      },
      {
        prompt: "Mit der ___ Chefin spreche ich morgen.",
        options: [
          "neue",
          "neuer",
          "neuen",
          "neues"
        ],
        correctIndex: 2,
        explanation: "Mit requires the dative. All weak dative endings are -en."
      },
      {
        prompt: "Wir lesen die ___ Berichte. (new)",
        options: [
          "neuen",
          "neue",
          "neuer",
          "neues"
        ],
        correctIndex: 0,
        explanation: "With a definite plural article, use -en in every case."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Weak Adjective Endings"
    }
  },
  {
    id: "b1-02",
    level: "B1",
    order: 2,
    title: "Adjective Endings after ein-Words & Zero Articles",
    subtitle: "Compare ein guter Plan, der gute Plan and guter Kaffee.",
    estimatedMinutes: 15,
    objective: "Supply the ending that shows the case when an article has no visible ending or is absent.",
    sections: [
      {
        heading: "Mixed endings after ein, kein and possessives",
        explanation: "Look at the article first. In ein guter Plan, ein carries no ending, so guter supplies the masculine -er. In eine gute Idee, the article already has an ending. Use the same pattern with mein and kein.",
        table: {
          headers: [
            "Case",
            "Masculine",
            "Feminine",
            "Neuter",
            "Plural with kein"
          ],
          rows: [
            [
              "Nominative",
              "ein guter Plan",
              "eine gute Idee",
              "ein gutes Ergebnis",
              "keine guten Ideen"
            ],
            [
              "Accusative",
              "einen guten Plan",
              "eine gute Idee",
              "ein gutes Ergebnis",
              "keine guten Ideen"
            ],
            [
              "Dative",
              "einem guten Plan",
              "einer guten Idee",
              "einem guten Ergebnis",
              "keinen guten Ideen"
            ],
            [
              "Genitive",
              "eines guten Plans",
              "einer guten Idee",
              "eines guten Ergebnisses",
              "keiner guten Ideen"
            ]
          ]
        },
        bullets: [
          "There is no plural of ein. Compare meine guten Ideen with gute Ideen."
        ]
      },
      {
        heading: "Strong endings without an article",
        explanation: "Without an article, the adjective usually carries the ending you would hear on a definite article. Think of der as a cue for -er and dem as a cue for -em.",
        table: {
          headers: [
            "Case",
            "Masculine",
            "Feminine",
            "Neuter",
            "Plural"
          ],
          rows: [
            [
              "Nominative",
              "-er",
              "-e",
              "-es",
              "-e"
            ],
            [
              "Accusative",
              "-en",
              "-e",
              "-es",
              "-e"
            ],
            [
              "Dative",
              "-em",
              "-er",
              "-em",
              "-en"
            ],
            [
              "Genitive",
              "-en",
              "-er",
              "-en",
              "-er"
            ]
          ]
        },
        bullets: [
          "The masculine and neuter genitive use -en here, as in der Duft frischen Brotes. The noun already marks the genitive.",
          "Try changing mit einem guten Plan to mit gutem Kaffee. Once einem disappears, the adjective needs -em."
        ]
      }
    ],
    examples: [
      {
        de: "Das ist ein guter Plan.",
        en: "That’s a good plan."
      },
      {
        de: "Wir haben eine gute Idee.",
        en: "We have a good idea."
      },
      {
        de: "Das ist ein gutes Ergebnis.",
        en: "That’s a good result."
      },
      {
        de: "Ich trinke kaltes Wasser.",
        en: "I drink cold water."
      },
      {
        de: "Sie hat aus gutem Grund abgesagt.",
        en: "She canceled for a good reason."
      },
      {
        de: "Wir suchen günstige Zimmer.",
        en: "We’re looking for inexpensive rooms."
      }
    ],
    dialogue: {
      title: "Shopping for a picnic",
      lines: [
        {
          speaker: "Ada",
          de: "Haben wir noch frisches Brot?",
          en: "Do we still have fresh bread?"
        },
        {
          speaker: "Luis",
          de: "Nein, aber ich kenne eine gute Bäckerei.",
          en: "No, but I know a good bakery."
        },
        {
          speaker: "Ada",
          de: "Bringst du auch kaltes Wasser mit?",
          en: "Will you bring cold water too?"
        },
        {
          speaker: "Luis",
          de: "Gern. Und ich kaufe einen kleinen Kuchen.",
          en: "Sure. And I’ll buy a small cake."
        }
      ]
    },
    commonMistake: {
      wrong: "Das ist ein gute Plan.",
      right: "Das ist ein guter Plan.",
      why: "Ein has no masculine nominative ending. The adjective supplies -er."
    },
    checkpoint: [
      {
        prompt: "Wir brauchen ein ___ Zimmer.",
        options: [
          "ruhige",
          "ruhigen",
          "ruhiger",
          "ruhiges"
        ],
        correctIndex: 3,
        explanation: "Neuter accusative ein needs -es on the adjective."
      },
      {
        prompt: "Der Tee schmeckt mit ___ Milch gut.",
        options: [
          "kalte",
          "kalter",
          "kaltem",
          "kalten"
        ],
        correctIndex: 1,
        explanation: "Mit requires the dative. Feminine Milch without an article takes -er."
      },
      {
        prompt: "Sie arbeitet mit einem ___ Team.",
        options: [
          "kleinem",
          "kleines",
          "kleinen",
          "kleine"
        ],
        correctIndex: 2,
        explanation: "Einem already marks the dative, so the adjective takes -en."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Mixed and Strong Adjective Endings"
    }
  },
  {
    id: "b1-03",
    level: "B1",
    order: 3,
    title: "Relative Clauses & Prepositional Relatives",
    subtitle: "Describe the person, place or project you mean.",
    estimatedMinutes: 15,
    objective: "Choose the relative pronoun from its role inside the clause and send the conjugated verb to the end.",
    sections: [
      {
        heading: "Two decisions for one pronoun",
        explanation: "The noun you describe gives the relative pronoun its gender and number. Its job inside the relative clause gives it its case. Set the clause off with commas and put the finite verb last.",
        table: {
          headers: [
            "Case",
            "Masculine",
            "Feminine",
            "Neuter",
            "Plural"
          ],
          rows: [
            [
              "Nominative",
              "der",
              "die",
              "das",
              "die"
            ],
            [
              "Accusative",
              "den",
              "die",
              "das",
              "die"
            ],
            [
              "Dative",
              "dem",
              "der",
              "dem",
              "denen"
            ],
            [
              "Genitive",
              "dessen",
              "deren",
              "dessen",
              "deren"
            ]
          ]
        },
        bullets: [
          "Compare der Mann, der mich kennt with der Mann, den ich kenne. In the first clause he knows me. In the second I know him.",
          "Die Leute, denen ich helfe, wohnen hier. Helfen takes the dative, and the plural relative form is denen."
        ]
      },
      {
        heading: "Keep the preposition",
        explanation: "Rebuild a short statement first. Ich wohne in der Stadt becomes die Stadt, in der ich wohne. Keep the preposition directly before the relative pronoun.",
        table: {
          headers: [
            "Starting phrase",
            "Relative clause"
          ],
          rows: [
            [
              "in der Stadt wohnen",
              "die Stadt, in der ich wohne"
            ],
            [
              "an dem Projekt arbeiten",
              "das Projekt, an dem wir arbeiten"
            ],
            [
              "auf den Bus warten",
              "der Bus, auf den ich warte"
            ],
            [
              "mit den Leuten reden",
              "die Leute, mit denen ich rede"
            ]
          ]
        },
        bullets: [
          "Use the full forms in dem and an dem when dem is a relative pronoun. The contraction im cannot introduce a relative clause."
        ]
      }
    ],
    examples: [
      {
        de: "Das ist die Frau, die uns geholfen hat.",
        en: "That’s the woman who helped us."
      },
      {
        de: "Der Kurs, den ich besuche, ist kostenlos.",
        en: "The course I attend is free."
      },
      {
        de: "Ich mag die Stadt, in der ich wohne.",
        en: "I like the city I live in."
      },
      {
        de: "Das Projekt, an dem wir arbeiten, ist fast fertig.",
        en: "The project we’re working on is nearly finished."
      },
      {
        de: "Das sind die Gäste, denen ich geschrieben habe.",
        en: "Those are the guests I wrote to."
      },
      {
        de: "Der Mann, dessen Fahrrad hier steht, ist mein Nachbar.",
        en: "The man whose bike is parked here is my neighbor."
      }
    ],
    dialogue: {
      title: "Finding the right room",
      lines: [
        {
          speaker: "Rita",
          de: "Ist das der Raum, in dem der Kurs stattfindet?",
          en: "Is this the room where the course takes place?"
        },
        {
          speaker: "Ali",
          de: "Nein, das ist der Raum, den wir für die Prüfung brauchen.",
          en: "No, this is the room we need for the exam."
        },
        {
          speaker: "Rita",
          de: "Wo sind die Leute, mit denen ich lernen soll?",
          en: "Where are the people I’m supposed to study with?"
        },
        {
          speaker: "Ali",
          de: "Im Café, das gleich nebenan ist.",
          en: "In the café that’s right next door."
        }
      ]
    },
    commonMistake: {
      wrong: "Das ist der Mann, der ich gestern gesehen habe.",
      right: "Das ist der Mann, den ich gestern gesehen habe.",
      why: "Ich is the subject of gesehen habe. The man is the direct object, so use den."
    },
    checkpoint: [
      {
        prompt: "Die Kinder, ___ wir helfen, sind neu hier.",
        options: [
          "denen",
          "die",
          "den",
          "deren"
        ],
        correctIndex: 0,
        explanation: "Helfen takes a dative object. The plural relative pronoun is denen."
      },
      {
        prompt: "Das ist der Zug, auf ___ ich warte.",
        options: [
          "dem",
          "der",
          "dessen",
          "den"
        ],
        correctIndex: 3,
        explanation: "Warten auf takes the accusative. Zug is masculine."
      },
      {
        prompt: "Das ist die Stadt, ___ ich lebe.",
        options: [
          "in die",
          "in der",
          "in dem",
          "in denen"
        ],
        correctIndex: 1,
        explanation: "Living in a city describes a location. Stadt is feminine and in takes the dative here."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Relative Clauses"
    }
  },
  {
    id: "b1-04",
    level: "B1",
    order: 4,
    title: "Concessive & Causal Connectors",
    subtitle: "Explain a reason, an unexpected choice or a result.",
    estimatedMinutes: 13,
    objective: "Switch between obwohl and trotzdem without losing the verb position, and distinguish causes from consequences.",
    sections: [
      {
        heading: "One contrast, two structures",
        explanation: "Obwohl introduces a dependent clause and sends its finite verb to the end. Trotzdem means nevertheless and can start a main clause. In first position it is followed immediately by the finite verb.",
        table: {
          headers: [
            "Structure",
            "Example"
          ],
          rows: [
            [
              "Main clause first",
              "Wir gehen raus, obwohl es regnet."
            ],
            [
              "Dependent clause first",
              "Obwohl es regnet, gehen wir raus."
            ],
            [
              "Two statements",
              "Es regnet. Trotzdem gehen wir raus."
            ]
          ]
        },
        bullets: [
          "The entire opening obwohl clause counts as position one. Notice the two finite verbs around the comma in regnet, gehen."
        ]
      },
      {
        heading: "Trace the cause and effect",
        explanation: "Da can introduce a reason that is already known or provides background. Sodass introduces the result. In both clauses the finite verb goes last.",
        table: {
          headers: [
            "Relationship",
            "Sentence"
          ],
          rows: [
            [
              "Cause",
              "Da der Bus ausfällt, nehme ich ein Taxi."
            ],
            [
              "Result",
              "Der Bus fällt aus, sodass ich ein Taxi nehmen muss."
            ],
            [
              "Unexpected outcome",
              "Obwohl der Bus ausfällt, bin ich pünktlich."
            ]
          ]
        },
        bullets: [
          "Compare the outcomes before choosing a connector. Is taking a taxi a consequence of the cancellation, or are you surprised that someone still arrived on time?"
        ]
      }
    ],
    examples: [
      {
        de: "Obwohl es kalt ist, schwimmen wir im See.",
        en: "Although it’s cold, we’re swimming in the lake."
      },
      {
        de: "Es ist kalt. Trotzdem gehen wir schwimmen.",
        en: "It’s cold. We’re going swimming anyway."
      },
      {
        de: "Da ich morgen frei habe, kann ich länger bleiben.",
        en: "Since I have tomorrow off, I can stay longer."
      },
      {
        de: "Der Zug war voll, sodass wir stehen mussten.",
        en: "The train was full, so we had to stand."
      },
      {
        de: "Sie kam zur Arbeit, obwohl sie schlecht geschlafen hatte.",
        en: "She came to work even though she had slept badly."
      }
    ],
    dialogue: {
      title: "A rainy market day",
      lines: [
        {
          speaker: "Lina",
          de: "Findet der Markt statt, obwohl es regnet?",
          en: "Is the market going ahead despite the rain?"
        },
        {
          speaker: "Can",
          de: "Ja, die Stände sind überdacht, sodass alles trocken bleibt.",
          en: "Yes, the stalls are covered, so everything stays dry."
        },
        {
          speaker: "Lina",
          de: "Da ich noch Gemüse brauche, gehe ich gleich hin.",
          en: "Since I still need vegetables, I’ll go there now."
        },
        {
          speaker: "Can",
          de: "Ich brauche nichts. Trotzdem komme ich mit.",
          en: "I don’t need anything. I’ll come along anyway."
        }
      ]
    },
    commonMistake: {
      wrong: "Trotzdem ich gehe zur Arbeit.",
      right: "Trotzdem gehe ich zur Arbeit.",
      why: "Trotzdem occupies the first position of this main clause. Put gehe directly after it."
    },
    checkpoint: [
      {
        prompt: "Obwohl ich müde ___, lerne ich weiter.",
        options: [
          "habe",
          "bin",
          "sein",
          "ist"
        ],
        correctIndex: 1,
        explanation: "Obwohl requires the finite form bin at the end of its clause."
      },
      {
        prompt: "Es schneit. Trotzdem ___ mit dem Rad.",
        options: [
          "ich fahre",
          "fahren ich",
          "fahre ich",
          "ich fahren"
        ],
        correctIndex: 2,
        explanation: "In this main clause, fahre comes directly after trotzdem."
      },
      {
        prompt: "Introduce a consequence. Der Laden war geschlossen, ___ wir nichts kaufen konnten.",
        options: [
          "sodass",
          "obwohl",
          "trotzdem",
          "denn"
        ],
        correctIndex: 0,
        explanation: "Sodass introduces the result and konnten closes the clause."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Concessive and Causal Connectors"
    }
  },
  {
    id: "b1-05",
    level: "B1",
    order: 5,
    title: "Temporal Clauses (als, wenn, während, bevor, nachdem, seitdem)",
    subtitle: "Put events in order and distinguish one occasion from a routine.",
    estimatedMinutes: 15,
    objective: "Describe a past event, a repeated action and two events that happened at different times.",
    sections: [
      {
        heading: "One past occasion or a repeated pattern?",
        explanation: "Use als for one past occasion or one past period. Use wenn for repeated occasions in the past and for present or future situations. The finite verb closes the clause.",
        table: {
          headers: [
            "Time",
            "Example"
          ],
          rows: [
            [
              "One occurrence",
              "Als ich ankam, war es dunkel."
            ],
            [
              "One past period",
              "Als ich klein war, lebte ich in Kiel."
            ],
            [
              "Repeated past",
              "Immer wenn es schneite, gingen wir rodeln."
            ],
            [
              "Future",
              "Wenn ich morgen ankomme, rufe ich an."
            ]
          ]
        },
        bullets: [
          "A childhood can last many years and still count as one period. Add jedes Mal or immer when you want to emphasize repetition."
        ]
      },
      {
        heading: "Arrange two events",
        explanation: "Während marks overlap. Bevor introduces the later event, nachdem the earlier one. Seitdem marks the starting point of a situation that continues.",
        table: {
          headers: [
            "Connector",
            "Example"
          ],
          rows: [
            [
              "während",
              "Während ich koche, deckt Tom den Tisch."
            ],
            [
              "bevor",
              "Ich schließe das Fenster, bevor ich gehe."
            ],
            [
              "nachdem",
              "Nachdem ich gegessen habe, räume ich auf."
            ],
            [
              "seitdem",
              "Seitdem ich hier wohne, fahre ich öfter Rad."
            ]
          ]
        },
        bullets: [
          "For a completed action before a present routine, try Perfekt followed by present. For an earlier action in a past narrative, use Plusquamperfekt followed by Präteritum.",
          "Compare Nachdem ich gegessen hatte, räumte ich auf. Eating was already finished when the cleaning began."
        ]
      }
    ],
    examples: [
      {
        de: "Als ich zum ersten Mal flog, war ich nervös.",
        en: "When I flew for the first time, I was nervous."
      },
      {
        de: "Immer wenn wir Ferien hatten, besuchten wir Oma.",
        en: "Whenever we had school holidays, we visited Grandma."
      },
      {
        de: "Während ich lese, hört er Musik.",
        en: "While I read, he listens to music."
      },
      {
        de: "Ruf mich an, bevor du losfährst.",
        en: "Call me before you set off."
      },
      {
        de: "Nachdem sie angekommen war, schrieb sie mir.",
        en: "After she had arrived, she wrote to me."
      },
      {
        de: "Seitdem ich umgezogen bin, schlafe ich besser.",
        en: "I’ve been sleeping better since I moved."
      }
    ],
    dialogue: {
      title: "Meeting after a move",
      lines: [
        {
          speaker: "Toni",
          de: "Wie war es, als du neu in der Stadt warst?",
          en: "What was it like when you were new in town?"
        },
        {
          speaker: "Lena",
          de: "Am Anfang war ich oft allein.",
          en: "At first I was often alone."
        },
        {
          speaker: "Toni",
          de: "Und wie ist es jetzt?",
          en: "And what’s it like now?"
        },
        {
          speaker: "Lena",
          de: "Seitdem ich im Chor singe, kenne ich viele Leute.",
          en: "Since I joined the choir, I’ve gotten to know lots of people."
        }
      ]
    },
    commonMistake: {
      wrong: "Wenn ich gestern zum ersten Mal in Bonn ankam, regnete es.",
      right: "Als ich gestern zum ersten Mal in Bonn ankam, regnete es.",
      why: "Yesterday’s first arrival was a single past event. Choose als."
    },
    checkpoint: [
      {
        prompt: "___ ich gestern um acht ankam, war niemand da.",
        options: [
          "Wenn",
          "Als",
          "Bis",
          "Seit"
        ],
        correctIndex: 1,
        explanation: "One specific arrival in the past takes als."
      },
      {
        prompt: "Immer ___ wir dort waren, besuchten wir den Markt.",
        options: [
          "als",
          "nachdem",
          "bevor",
          "wenn"
        ],
        correctIndex: 3,
        explanation: "Immer wenn introduces repeated occasions."
      },
      {
        prompt: "Nachdem wir das Hotel gebucht ___, kauften wir die Fahrkarten. Choose the earlier past.",
        options: [
          "sind",
          "waren",
          "hatten",
          "werden"
        ],
        correctIndex: 2,
        explanation: "Buchen uses haben, so the earlier completed booking takes gebucht hatten."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Temporal Clauses"
    }
  },
  {
    id: "b1-06",
    level: "B1",
    order: 6,
    title: "Infinitive Clauses (zu, um … zu, ohne … zu, anstatt … zu)",
    subtitle: "Express intentions and contrast actions without repeating the subject.",
    estimatedMinutes: 14,
    objective: "Place zu correctly and choose a purpose clause according to who performs each action.",
    sections: [
      {
        heading: "Find the infinitive",
        explanation: "After expressions such as versuchen, vorhaben and es ist wichtig, a following infinitive often takes zu. Put zu before a simple verb but inside a separable one.",
        table: {
          headers: [
            "Verb",
            "Construction"
          ],
          rows: [
            [
              "lernen",
              "Ich versuche, jeden Tag zu lernen."
            ],
            [
              "aufstehen",
              "Ich versuche, früh aufzustehen."
            ],
            [
              "einkaufen",
              "Ich habe vor, heute einzukaufen."
            ],
            [
              "verstehen",
              "Es ist wichtig, die Frage zu verstehen."
            ]
          ]
        },
        bullets: [
          "With a separable prefix, write the whole form as one word. Compare aufstehen and aufzustehen.",
          "Modal verbs take a bare infinitive, as in Ich muss gehen. Also learn Ich gehe schwimmen, Ich höre ihn singen and Ich lasse das Rad reparieren."
        ]
      },
      {
        heading: "Who carries out the purpose?",
        explanation: "When the same person does both actions, um … zu is a compact way to give the purpose. With a different subject, use damit and a finite verb. Damit also works with the same subject.",
        table: {
          headers: [
            "Meaning",
            "Example"
          ],
          rows: [
            [
              "Purpose, same person",
              "Ich spare, um ein Rad zu kaufen."
            ],
            [
              "Purpose, two people",
              "Ich spreche langsam, damit du mich verstehst."
            ],
            [
              "Without doing something",
              "Sie ging, ohne sich zu verabschieden."
            ],
            [
              "Instead of doing something",
              "Er liest, anstatt fernzusehen."
            ]
          ]
        },
        bullets: [
          "Separate these clauses with a comma. Try combining Ich lerne Deutsch and Ich möchte in Berlin arbeiten. Say Ich lerne Deutsch, um in Berlin zu arbeiten."
        ]
      }
    ],
    examples: [
      {
        de: "Ich versuche, pünktlich aufzustehen.",
        en: "I try to get up on time."
      },
      {
        de: "Er hat vergessen, Milch einzukaufen.",
        en: "He forgot to buy milk."
      },
      {
        de: "Wir müssen heute länger bleiben.",
        en: "We have to stay longer today."
      },
      {
        de: "Ich fahre früher los, um den Zug zu erreichen.",
        en: "I leave earlier to catch the train."
      },
      {
        de: "Sie schreibt alles auf, damit wir nichts vergessen.",
        en: "She writes everything down so we won’t forget anything."
      },
      {
        de: "Er ging, ohne ein Wort zu sagen.",
        en: "He left without saying a word."
      }
    ],
    dialogue: {
      title: "Dividing up errands",
      lines: [
        {
          speaker: "Jo",
          de: "Hast du Zeit, heute einzukaufen?",
          en: "Do you have time to shop today?"
        },
        {
          speaker: "Kim",
          de: "Ja, ich fahre gleich los, um Brot zu holen.",
          en: "Yes, I’m leaving now to get bread."
        },
        {
          speaker: "Jo",
          de: "Ich schicke dir eine Liste, damit du weißt, was wir brauchen.",
          en: "I’ll send you a list so you know what we need."
        },
        {
          speaker: "Kim",
          de: "Gut, dann kann ich alles auf einmal kaufen.",
          en: "Good, then I can buy everything at once."
        }
      ]
    },
    commonMistake: {
      wrong: "Ich versuche, früh zu aufstehen.",
      right: "Ich versuche, früh aufzustehen.",
      why: "With separable aufstehen, insert zu between auf and stehen."
    },
    checkpoint: [
      {
        prompt: "Ich plane, morgen ___. (einkaufen)",
        options: [
          "einzukaufen",
          "zu einkaufen",
          "ein zu kaufen",
          "einkaufen zu"
        ],
        correctIndex: 0,
        explanation: "The separable prefix ein comes before zu in one word."
      },
      {
        prompt: "Ich öffne das Fenster, ___ du besser schlafen kannst.",
        options: [
          "um",
          "ohne",
          "damit",
          "anstatt"
        ],
        correctIndex: 2,
        explanation: "The subjects ich and du differ. Damit introduces the purpose with a finite verb."
      },
      {
        prompt: "Wir können heute länger ___.",
        options: [
          "zu bleiben",
          "bleiben",
          "geblieben",
          "bleibt"
        ],
        correctIndex: 1,
        explanation: "Können takes a bare infinitive."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "Infinitive Clauses"
    }
  },
  {
    id: "b1-07",
    level: "B1",
    order: 7,
    title: "Passive Voice (Vorgangspassiv & Zustandspassiv)",
    subtitle: "Distinguish work in progress from a finished state.",
    estimatedMinutes: 15,
    objective: "Report what happens to an object in four verb forms and explain who or what caused the event.",
    sections: [
      {
        heading: "Action or state?",
        explanation: "In Die Werkstatt prüft das Auto, the workshop acts. In Das Auto wird geprüft, the car becomes the subject. The process passive uses werden plus the past participle. A state passive uses sein to describe the result.",
        table: {
          headers: [
            "Focus",
            "Form",
            "Example"
          ],
          rows: [
            [
              "Process now",
              "wird + participle",
              "Die Tür wird geöffnet."
            ],
            [
              "Process in a report",
              "wurde + participle",
              "Die Tür wurde geöffnet."
            ],
            [
              "Completed process",
              "ist + participle + worden",
              "Die Tür ist geöffnet worden."
            ],
            [
              "Present state",
              "ist + participle",
              "Die Tür ist geöffnet."
            ]
          ]
        },
        bullets: [
          "In the passive Perfekt use worden. Compare Er ist Arzt geworden, where werden means become.",
          "A dative object stays dative. Man hilft dem Gast becomes Dem Gast wird geholfen."
        ]
      },
      {
        heading: "Add a modal or name the cause",
        explanation: "With a modal, put the participle before the final infinitive werden. Mention the agent with von plus dative. Durch plus accusative often introduces a means, an intermediary or a cause.",
        table: {
          headers: [
            "Purpose",
            "Example"
          ],
          rows: [
            [
              "Requirement",
              "Der Motor muss überprüft werden."
            ],
            [
              "Agent",
              "Der Motor wird von einer Mechanikerin geprüft."
            ],
            [
              "Cause",
              "Die Straße wurde durch einen Sturm beschädigt."
            ],
            [
              "Means",
              "Die Daten werden durch ein Passwort geschützt."
            ]
          ]
        },
        bullets: [
          "Ask what matters to the listener. At the repair shop, the customer may care more about when the bike will be ready than about who fixes it."
        ]
      }
    ],
    examples: [
      {
        de: "Das Rad wird gerade repariert.",
        en: "The bike is being repaired right now."
      },
      {
        de: "Die Bremsen wurden gestern geprüft.",
        en: "The brakes were checked yesterday."
      },
      {
        de: "Der Reifen ist gewechselt worden.",
        en: "The tire has been changed."
      },
      {
        de: "Der Laden ist geschlossen.",
        en: "The shop is closed."
      },
      {
        de: "Die Rechnung muss noch bezahlt werden.",
        en: "The bill still has to be paid."
      },
      {
        de: "Das Dach wurde durch den Sturm beschädigt.",
        en: "The roof was damaged by the storm."
      }
    ],
    dialogue: {
      title: "At the repair shop",
      lines: [
        {
          speaker: "Kundin",
          de: "Ist mein Fahrrad schon fertig?",
          en: "Is my bike ready yet?"
        },
        {
          speaker: "Mechaniker",
          de: "Fast. Die Kette ist schon ersetzt worden.",
          en: "Almost. The chain has already been replaced."
        },
        {
          speaker: "Kundin",
          de: "Was muss noch gemacht werden?",
          en: "What still needs to be done?"
        },
        {
          speaker: "Mechaniker",
          de: "Die Bremsen müssen noch überprüft werden.",
          en: "The brakes still need to be checked."
        }
      ]
    },
    commonMistake: {
      wrong: "Das Paket ist geliefert geworden.",
      right: "Das Paket ist geliefert worden.",
      why: "The passive Perfekt uses worden after the participle geliefert."
    },
    checkpoint: [
      {
        prompt: "Choose the process happening now. Das Fenster ___ gerade geöffnet.",
        options: [
          "war",
          "wurde",
          "wird",
          "wäre"
        ],
        correctIndex: 2,
        explanation: "Wird geöffnet describes an action in the present."
      },
      {
        prompt: "Das Gerät muss ___.",
        options: [
          "geprüft werden",
          "werden geprüft",
          "geprüft worden",
          "prüfen werden"
        ],
        correctIndex: 0,
        explanation: "After the modal, the passive infinitive is geprüft werden."
      },
      {
        prompt: "Der Brief ist gestern verschickt ___.",
        options: [
          "geworden",
          "worden",
          "werden",
          "wurde"
        ],
        correctIndex: 1,
        explanation: "The completed passive uses ist plus participle plus worden."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "Passive Voice"
    }
  },
  {
    id: "b1-08",
    level: "B1",
    order: 8,
    title: "Konjunktiv II — Wishes, Advice & Past Regrets",
    subtitle: "Imagine a different present or a different past.",
    estimatedMinutes: 15,
    objective: "Express a wish, offer advice and explain what you would have done differently.",
    sections: [
      {
        heading: "Imagining the present",
        explanation: "Use wäre for an imagined state, hätte for something you wish you had and könnte for an imagined possibility. With many other verbs, use würde plus the infinitive. Sollte is useful for advice.",
        table: {
          headers: [
            "Function",
            "Example"
          ],
          rows: [
            [
              "Wish",
              "Ich wäre gern am Meer."
            ],
            [
              "Possession",
              "Ich hätte gern mehr Freizeit."
            ],
            [
              "Possibility",
              "Wir könnten früher fahren."
            ],
            [
              "Advice",
              "Du solltest eine Pause machen."
            ],
            [
              "Imagined action",
              "Ich würde öfter kochen."
            ]
          ]
        },
        bullets: [
          "In an unreal condition, put the finite verb last after wenn. Wenn ich mehr Zeit hätte, würde ich öfter kochen. The main verb würde follows the comma."
        ]
      },
      {
        heading: "An alternative past",
        explanation: "Choose the same auxiliary as in the Perfekt, but use hätte or wäre plus the past participle. Both the missed condition and its imagined result can refer to the past.",
        table: {
          headers: [
            "What happened",
            "What could have happened"
          ],
          rows: [
            [
              "Ich habe es nicht gewusst.",
              "Wenn ich es gewusst hätte, …"
            ],
            [
              "Ich bin nicht gekommen.",
              "… wäre ich gekommen."
            ],
            [
              "Wir haben zu spät gebucht.",
              "Wir hätten früher gebucht."
            ]
          ]
        },
        bullets: [
          "Compare Ich würde kommen (I would come) with Ich wäre gekommen (I would have come). To express regret on its own, try Hätte ich doch früher angerufen!"
        ]
      }
    ],
    examples: [
      {
        de: "Ich wäre jetzt gern zu Hause.",
        en: "I wish I were home now."
      },
      {
        de: "Wenn ich ein Auto hätte, würde ich dich abholen.",
        en: "If I had a car, I would pick you up."
      },
      {
        de: "Wir könnten den Termin verschieben.",
        en: "We could reschedule the appointment."
      },
      {
        de: "Du solltest dich ausruhen.",
        en: "You should rest."
      },
      {
        de: "Wenn ich das gewusst hätte, wäre ich gekommen.",
        en: "If I’d known that, I would have come."
      },
      {
        de: "Ich hätte dir früher schreiben sollen.",
        en: "I should have written to you earlier.",
        note: "With a modal, schreiben sollen replaces the usual participle."
      }
    ],
    dialogue: {
      title: "A missed concert",
      lines: [
        {
          speaker: "Max",
          de: "Schade, dass du gestern nicht dabei warst.",
          en: "It’s a shame you weren’t there yesterday."
        },
        {
          speaker: "Rosa",
          de: "Wenn ich von dem Konzert gewusst hätte, wäre ich mitgekommen.",
          en: "If I’d known about the concert, I would have come along."
        },
        {
          speaker: "Max",
          de: "Du solltest unseren Newsletter lesen.",
          en: "You should read our newsletter."
        },
        {
          speaker: "Rosa",
          de: "Gute Idee! Dann würde ich nichts mehr verpassen.",
          en: "Good idea! Then I wouldn’t miss anything anymore."
        }
      ]
    },
    commonMistake: {
      wrong: "Wenn ich mehr Zeit hätte, ich würde reisen.",
      right: "Wenn ich mehr Zeit hätte, würde ich reisen.",
      why: "The whole condition occupies the first position. Put würde before the main subject ich."
    },
    checkpoint: [
      {
        prompt: "An deiner Stelle ___ ich zum Arzt gehen.",
        options: [
          "würde",
          "wäre",
          "hätte",
          "bin"
        ],
        correctIndex: 0,
        explanation: "Würde plus gehen describes what you would do."
      },
      {
        prompt: "Wenn ich das gewusst ___, hätte ich angerufen.",
        options: [
          "würde",
          "wäre",
          "hätte",
          "sei"
        ],
        correctIndex: 2,
        explanation: "Wissen uses haben in the Perfekt, so the unreal past uses hätte."
      },
      {
        prompt: "Mit einer Einladung ___ ich gekommen. (I would have come)",
        options: [
          "hätte",
          "würde",
          "war",
          "wäre"
        ],
        correctIndex: 3,
        explanation: "Kommen uses sein. Its unreal past is wäre gekommen."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Wishes and Past Regrets"
    }
  },
  {
    id: "b1-09",
    level: "B1",
    order: 9,
    title: "The Genitive Case & Key Prepositions",
    subtitle: "Identify possession and read formal notices about delays and deadlines.",
    estimatedMinutes: 15,
    objective: "Build a genitive noun phrase and use wegen, trotz, während and innerhalb in standard written German.",
    sections: [
      {
        heading: "Ask wessen: whose?",
        explanation: "Put the possessor after the thing it belongs to. Das Ende des Films means the end of the film. Masculine and neuter nouns usually add -s or -es. Feminine and plural nouns do not add a special genitive ending.",
        table: {
          headers: [
            "Group",
            "Definite",
            "Indefinite",
            "Possessive"
          ],
          rows: [
            [
              "Masculine",
              "des Mannes",
              "eines Mannes",
              "meines Vaters"
            ],
            [
              "Feminine",
              "der Frau",
              "einer Frau",
              "meiner Mutter"
            ],
            [
              "Neuter",
              "des Kindes",
              "eines Kindes",
              "meines Kindes"
            ],
            [
              "Plural",
              "der Kinder",
              "no plural ein",
              "meiner Kinder"
            ]
          ]
        },
        bullets: [
          "Common forms include des Tages, des Hauses and des Autos. After a sibilant, use -es in words such as Haus. Weak masculine nouns keep their special ending, as in des Kollegen.",
          "With an article, a following adjective normally takes -en here. Compare der Preis des neuen Autos and die Farbe der neuen Tasche."
        ]
      },
      {
        heading: "Four useful prepositions",
        explanation: "In standard written texts, learn these prepositions with the genitive. You may hear dative forms after wegen in conversation. Practice the genitive for formal notices and emails.",
        table: {
          headers: [
            "Preposition",
            "Meaning",
            "Example"
          ],
          rows: [
            [
              "wegen",
              "because of",
              "wegen des Staus"
            ],
            [
              "trotz",
              "despite",
              "trotz der hohen Kosten"
            ],
            [
              "während",
              "during",
              "während des Gesprächs"
            ],
            [
              "innerhalb",
              "within",
              "innerhalb einer Woche"
            ]
          ]
        },
        bullets: [
          "Distinguish während des Kurses, a noun phrase, from während der Kurs läuft, a clause with a finite verb."
        ]
      }
    ],
    examples: [
      {
        de: "Die Tür des Hauses ist offen.",
        en: "The door of the house is open."
      },
      {
        de: "Wegen des Staus kam ich zu spät.",
        en: "I was late because of the traffic jam."
      },
      {
        de: "Trotz der hohen Kosten ziehen wir um.",
        en: "Despite the high costs, we’re moving."
      },
      {
        de: "Während der Sitzung war mein Handy aus.",
        en: "My phone was off during the meeting."
      },
      {
        de: "Sie bekommen innerhalb eines Monats eine Antwort.",
        en: "You’ll get a reply within a month."
      },
      {
        de: "Das ist die Nummer meiner Kollegin.",
        en: "That’s my colleague’s number."
      }
    ],
    dialogue: {
      title: "Calling about a delivery",
      lines: [
        {
          speaker: "Kunde",
          de: "Wann kommt meine Bestellung?",
          en: "When will my order arrive?"
        },
        {
          speaker: "Service",
          de: "Wegen des Streiks gibt es leider Verzögerungen.",
          en: "Unfortunately, there are delays because of the strike."
        },
        {
          speaker: "Kunde",
          de: "Kommt das Paket noch innerhalb dieser Woche?",
          en: "Will the package still arrive this week?"
        },
        {
          speaker: "Service",
          de: "Ja, trotz der Probleme liefern wir bis Freitag.",
          en: "Yes, despite the problems, we’ll deliver by Friday."
        }
      ]
    },
    commonMistake: {
      wrong: "Wegen des Stau kam der Bus zu spät.",
      right: "Wegen des Staus kam der Bus zu spät.",
      why: "After wegen in this formal sentence, masculine Stau needs both des and the noun ending -s."
    },
    checkpoint: [
      {
        prompt: "Choose the standard written form. Während ___ blieb die Tür zu. (the conversation)",
        options: [
          "dem Gespräch",
          "des Gesprächs",
          "den Gespräch",
          "der Gespräch"
        ],
        correctIndex: 1,
        explanation: "Gespräch is neuter, so use des Gesprächs."
      },
      {
        prompt: "Trotz ___ hohen Kosten fährt sie mit.",
        options: [
          "den",
          "die",
          "der",
          "des"
        ],
        correctIndex: 2,
        explanation: "The genitive plural article is der."
      },
      {
        prompt: "Wir antworten innerhalb ___ Woche.",
        options: [
          "einer",
          "einen",
          "einem",
          "eines"
        ],
        correctIndex: 0,
        explanation: "Woche is feminine. The genitive form is einer Woche."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "Genitive Prepositions"
    }
  },
  {
    id: "b1-10",
    level: "B1",
    order: 10,
    title: "Prepositional Verbs & da- / wo- Compounds",
    subtitle: "Ask what someone is waiting for and whom they’re talking about.",
    estimatedMinutes: 14,
    objective: "Learn verbs with their fixed preposition and case, then refer back to people, things and whole ideas.",
    sections: [
      {
        heading: "Learn the verb, preposition and case together",
        explanation: "A fixed preposition belongs to the verb phrase. The location and destination test for physical space does not decide the case in these expressions.",
        table: {
          headers: [
            "Expression",
            "Meaning",
            "Example"
          ],
          rows: [
            [
              "sich freuen auf + Akk.",
              "look forward to",
              "Ich freue mich auf den Besuch."
            ],
            [
              "sich freuen über + Akk.",
              "be pleased about",
              "Ich freue mich über den Brief."
            ],
            [
              "warten auf + Akk.",
              "wait for",
              "Wir warten auf den Bus."
            ],
            [
              "teilnehmen an + Dat.",
              "take part in",
              "Sie nimmt an dem Kurs teil."
            ],
            [
              "sprechen über + Akk.",
              "talk about",
              "Er spricht über den Plan."
            ],
            [
              "arbeiten an + Dat.",
              "work on",
              "Ich arbeite an einem Bericht."
            ]
          ]
        },
        bullets: [
          "Use auf when anticipating something. Use über when reacting to something that gives you pleasure, including news you just received."
        ]
      },
      {
        heading: "Things and ideas versus people",
        explanation: "For things, ask with wo- plus the preposition and answer with da- plus the preposition. Insert r before a vowel. For people, keep the preposition and choose a personal or question pronoun in the required case.",
        table: {
          headers: [
            "Reference",
            "Question",
            "Answer"
          ],
          rows: [
            [
              "Bus",
              "Worauf wartest du?",
              "Ich warte darauf."
            ],
            [
              "Plan",
              "Worüber sprecht ihr?",
              "Wir sprechen darüber."
            ],
            [
              "Kurs",
              "Woran nimmst du teil?",
              "Ich nehme daran teil."
            ],
            [
              "Friend",
              "Auf wen wartest du?",
              "Ich warte auf ihn."
            ],
            [
              "Colleague",
              "Mit wem redest du?",
              "Ich rede mit ihr."
            ]
          ]
        },
        bullets: [
          "A da-word can point forward to a clause. Ich freue mich darauf, dich zu sehen means I’m looking forward to seeing you."
        ]
      }
    ],
    examples: [
      {
        de: "Worauf freust du dich?",
        en: "What are you looking forward to?"
      },
      {
        de: "Ich freue mich darauf, euch wiederzusehen.",
        en: "I’m looking forward to seeing you all again."
      },
      {
        de: "Wir haben uns sehr darüber gefreut.",
        en: "We were delighted about it."
      },
      {
        de: "An welchem Kurs nimmst du teil?",
        en: "Which course are you taking part in?"
      },
      {
        de: "Über wen sprecht ihr?",
        en: "Who are you talking about?"
      },
      {
        de: "Wir sprechen über ihn.",
        en: "We’re talking about him."
      }
    ],
    dialogue: {
      title: "Before a workshop",
      lines: [
        {
          speaker: "Ines",
          de: "Nimmst du am Workshop teil?",
          en: "Are you taking part in the workshop?"
        },
        {
          speaker: "Malik",
          de: "Ja, ich freue mich schon darauf.",
          en: "Yes, I’m already looking forward to it."
        },
        {
          speaker: "Ines",
          de: "Auf wen wartest du noch?",
          en: "Who else are you waiting for?"
        },
        {
          speaker: "Malik",
          de: "Auf meine Kollegin. Wir gehen zusammen rein.",
          en: "For my colleague. We’re going in together."
        }
      ]
    },
    commonMistake: {
      wrong: "Ich warte darauf. (meaning my brother)",
      right: "Ich warte auf ihn.",
      why: "For a person, use auf plus the accusative pronoun ihn. Darauf normally refers to a thing or situation."
    },
    checkpoint: [
      {
        prompt: "Ich nehme an ___ Seminar teil.",
        options: [
          "das",
          "den",
          "dem",
          "der"
        ],
        correctIndex: 2,
        explanation: "Teilnehmen an requires the dative. Seminar is neuter."
      },
      {
        prompt: "Ask about a topic. ___ sprecht ihr?",
        options: [
          "Worüber",
          "Über wen",
          "Wem",
          "Woraus"
        ],
        correctIndex: 0,
        explanation: "Sprechen über becomes worüber for a thing or idea."
      },
      {
        prompt: "Ich warte auf meine Schwester. Ich warte ___.",
        options: [
          "darauf",
          "auf ihr",
          "über sie",
          "auf sie"
        ],
        correctIndex: 3,
        explanation: "Use auf plus the accusative pronoun sie for this person."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Prepositional Verbs and da-words"
    }
  },
  {
    id: "b1-11",
    level: "B1",
    order: 11,
    title: "Narrative Past (Präteritum) & Plusquamperfekt",
    subtitle: "Follow a news report and reconstruct what happened first.",
    estimatedMinutes: 15,
    objective: "Recognize seven irregular past forms and distinguish a story’s main events from earlier background events.",
    sections: [
      {
        heading: "The main storyline",
        explanation: "News articles and stories often use the simple past to move the action forward. Strong verbs change their stem vowel. The first and third persons singular usually have no extra ending.",
        table: {
          headers: [
            "Infinitive",
            "ich / er / sie",
            "wir / sie plural"
          ],
          rows: [
            [
              "gehen",
              "ging",
              "gingen"
            ],
            [
              "kommen",
              "kam",
              "kamen"
            ],
            [
              "sehen",
              "sah",
              "sahen"
            ],
            [
              "nehmen",
              "nahm",
              "nahmen"
            ],
            [
              "sprechen",
              "sprach",
              "sprachen"
            ],
            [
              "bleiben",
              "blieb",
              "blieben"
            ],
            [
              "geben",
              "gab",
              "gaben"
            ]
          ]
        },
        bullets: [
          "Read the sequence aloud. Eine Frau kam zum Bahnhof, sah den Unfall und nahm ihr Handy. Each past verb adds the next event.",
          "Regular verbs use -te, as in meldete and wartete. A separable prefix can still stand at the end, as in Die Polizei traf ein."
        ]
      },
      {
        heading: "Step back in time",
        explanation: "For something already completed before the main past event, use hatte or war with the past participle. Choose the auxiliary you would use in the Perfekt. This earlier tense is called the Plusquamperfekt.",
        table: {
          headers: [
            "Perfekt",
            "Plusquamperfekt"
          ],
          rows: [
            [
              "Sie hat alles erledigt.",
              "Sie hatte alles erledigt."
            ],
            [
              "Er ist angekommen.",
              "Er war angekommen."
            ],
            [
              "Der Zug ist abgefahren.",
              "Der Zug war abgefahren."
            ]
          ]
        },
        bullets: [
          "In Als ich ankam, war der Zug schon abgefahren, the train left first even though that detail comes second in the sentence.",
          "Try retelling the story in chronological order. Der Zug fuhr ab. Danach kam ich an."
        ]
      }
    ],
    examples: [
      {
        de: "Die Polizei kam kurz nach neun.",
        en: "The police arrived shortly after nine."
      },
      {
        de: "Eine Zeugin sah den Unfall.",
        en: "A witness saw the accident."
      },
      {
        de: "Der Fahrer blieb am Unfallort.",
        en: "The driver stayed at the scene."
      },
      {
        de: "Die Sprecherin gab ein Interview.",
        en: "The spokesperson gave an interview."
      },
      {
        de: "Er ging nach Hause, nachdem er alles erledigt hatte.",
        en: "He went home after he had finished everything."
      },
      {
        de: "Als wir ankamen, war der Bus schon abgefahren.",
        en: "When we arrived, the bus had already left."
      }
    ],
    dialogue: {
      title: "A report from the station",
      lines: [
        {
          speaker: "Journalistin",
          de: "Was sahen Sie, als Sie ankamen?",
          en: "What did you see when you arrived?"
        },
        {
          speaker: "Zeuge",
          de: "Ein Mann saß auf dem Boden. Eine Frau sprach mit ihm.",
          en: "A man was sitting on the ground. A woman was talking to him."
        },
        {
          speaker: "Journalistin",
          de: "Hatte schon jemand Hilfe gerufen?",
          en: "Had someone already called for help?"
        },
        {
          speaker: "Zeuge",
          de: "Ja, ein Passant hatte den Notruf gewählt.",
          en: "Yes, a passerby had called emergency services."
        }
      ]
    },
    commonMistake: {
      wrong: "Als ich ankam, hatte der Zug schon abgefahren.",
      right: "Als ich ankam, war der Zug schon abgefahren.",
      why: "Abfahren uses sein for the train’s departure. In the earlier past, use war abgefahren."
    },
    checkpoint: [
      {
        prompt: "Choose the simple past. Die Zeugin ___ den Bus.",
        options: [
          "sieht",
          "gesehen",
          "sah",
          "sehen"
        ],
        correctIndex: 2,
        explanation: "The irregular singular past of sehen is sah."
      },
      {
        prompt: "Which event happened first? Als Tom kam, hatte Mia schon bezahlt.",
        options: [
          "Tom arrived.",
          "Mia paid.",
          "They paid together.",
          "The order is unknown."
        ],
        correctIndex: 1,
        explanation: "Hatte bezahlt places the payment before Tom’s arrival."
      },
      {
        prompt: "Nachdem er alles ___, ging er nach Hause. (had finished)",
        options: [
          "erledigte hatte",
          "hatte erledigt",
          "erledigt war",
          "erledigt hatte"
        ],
        correctIndex: 3,
        explanation: "Erledigen takes haben. In the nachdem clause, hatte comes last."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Narrative Past and Plusquamperfekt"
    }
  },
  {
    id: "b1-12",
    level: "B1",
    order: 12,
    title: "B1 Gate & Independent Communication Mastery",
    subtitle: "Defend a position, respond to objections and agree on a plan.",
    estimatedMinutes: 15,
    objective: "Give a supported opinion and negotiate a shared task with a partner, then assess your independent reading, listening, writing and speaking skills.",
    sections: [
      {
        heading: "Make a case for your opinion",
        explanation: "Imagine your neighborhood wants to organize a car-free Sunday. State your view, give a reason, acknowledge a drawback and suggest a solution. Make the link between each idea clear.",
        table: {
          headers: [
            "Move",
            "Useful language"
          ],
          rows: [
            [
              "State a view",
              "Meiner Meinung nach ist ein autofreier Sonntag sinnvoll."
            ],
            [
              "Give a reason",
              "Die Kinder könnten draußen spielen, weil weniger Autos unterwegs wären."
            ],
            [
              "Weigh both sides",
              "Einerseits wäre es ruhiger, andererseits müssten manche Leute zu Fuß gehen."
            ],
            [
              "Concede a point",
              "Das stimmt, aber wir könnten einen Bus anbieten."
            ],
            [
              "Draw a conclusion",
              "Deshalb bin ich für einen Versuch."
            ]
          ]
        },
        bullets: [
          "Meiner Meinung nach fills position one, so the verb follows immediately. After weil, the finite verb moves to the end.",
          "Try arguing the opposite view. Give a specific example of someone who might need a car."
        ]
      },
      {
        heading: "Plan something together",
        explanation: "A joint plan needs more than a series of proposals. Ask what your partner thinks, respond to a concern and confirm who will do what by when.",
        table: {
          headers: [
            "Move",
            "Example"
          ],
          rows: [
            [
              "Suggest",
              "Was hältst du davon, wenn wir ein Straßenfest organisieren?"
            ],
            [
              "Ask for details",
              "Wo könnten wir die Tische aufstellen?"
            ],
            [
              "Object politely",
              "Ich bin mir nicht sicher, ob der Platz groß genug ist."
            ],
            [
              "Compromise",
              "Wie wäre es stattdessen mit dem Schulhof?"
            ],
            [
              "Share tasks",
              "Ich frage die Schule. Könntest du die Nachbarn informieren?"
            ],
            [
              "Confirm",
              "Dann treffen wir uns am Freitag um fünf."
            ]
          ]
        },
        bullets: [
          "For a second round, imagine rain is forecast. Agree on an alternative location and a deadline for telling everyone."
        ]
      },
      {
        heading: "Goethe B1 readiness check",
        explanation: "Work through these tasks independently. Use the dialogue as a listening prompt before revealing the English. This is a practice check, separate from an official exam score or a Roadmap gate.",
        table: {
          headers: [
            "Skill",
            "Independent task"
          ],
          rows: [
            [
              "Reading",
              "Read the two sides of the car-free Sunday proposal. Identify a benefit, a drawback and the proposed solution."
            ],
            [
              "Listening",
              "Play the dialogue. Note the final location, the two tasks and the meeting time."
            ],
            [
              "Writing",
              "Write a short forum post giving your view and one example. Then email the school politely to request permission."
            ],
            [
              "Speaking",
              "Plan the event with a partner. Give a short talk on car-free streets and answer a follow-up question."
            ]
          ]
        },
        bullets: [
          "Check your work. Could a reader identify your position and reason? Did both partners contribute? Can you summarize the final agreement without looking?"
        ]
      }
    ],
    examples: [
      {
        de: "Meiner Meinung nach brauchen wir mehr Platz für Kinder.",
        en: "In my opinion, we need more space for children."
      },
      {
        de: "Einerseits ist das günstig, andererseits dauert es länger.",
        en: "On the one hand it’s inexpensive, on the other it takes longer."
      },
      {
        de: "Ich verstehe deinen Einwand, aber ich sehe das anders.",
        en: "I understand your objection, but I see it differently."
      },
      {
        de: "Was hältst du davon, wenn wir früher anfangen?",
        en: "What do you think about starting earlier?"
      },
      {
        de: "Ich könnte mich um die Getränke kümmern.",
        en: "I could take care of the drinks."
      },
      {
        de: "Dann sind wir uns einig.",
        en: "Then we’re agreed."
      }
    ],
    dialogue: {
      title: "Planning a neighborhood event",
      lines: [
        {
          speaker: "Mina",
          de: "Was hältst du davon, wenn wir das Fest im Park feiern?",
          en: "What do you think about holding the party in the park?"
        },
        {
          speaker: "Leo",
          de: "Der Park ist schön, aber dort gibt es keine Toiletten.",
          en: "The park is nice, but there are no restrooms there."
        },
        {
          speaker: "Mina",
          de: "Stimmt. Wie wäre es mit dem Schulhof? Ich könnte die Schule fragen.",
          en: "True. How about the schoolyard? I could ask the school."
        },
        {
          speaker: "Leo",
          de: "Einverstanden. Dann informiere ich die Nachbarn. Wann treffen wir uns wieder?",
          en: "Agreed. Then I’ll inform the neighbors. When shall we meet again?"
        },
        {
          speaker: "Mina",
          de: "Passt dir Freitag um fünf?",
          en: "Does Friday at five work for you?"
        },
        {
          speaker: "Leo",
          de: "Ja, bis Freitag!",
          en: "Yes, see you Friday!"
        }
      ]
    },
    commonMistake: {
      wrong: "Meiner Meinung nach wir brauchen mehr Zeit.",
      right: "Meiner Meinung nach brauchen wir mehr Zeit.",
      why: "The opening phrase occupies the first position. Put the finite verb brauchen before wir."
    },
    checkpoint: [
      {
        prompt: "Einerseits ist der Park schön, ___ gibt es dort keine Toiletten.",
        options: [
          "andererseits",
          "obwohl",
          "weil",
          "dass"
        ],
        correctIndex: 0,
        explanation: "Andererseits introduces the second side of the contrast and is followed by gibt."
      },
      {
        prompt: "Was hältst du davon, wenn wir ___?",
        options: [
          "treffen uns früher",
          "uns früher treffen",
          "früher treffen uns",
          "uns treffen früher"
        ],
        correctIndex: 1,
        explanation: "In the wenn clause, the finite verb treffen comes last."
      },
      {
        prompt: "What does Leo agree to do?",
        options: [
          "Ask the school.",
          "Reserve the park.",
          "Inform the neighbors.",
          "Buy drinks."
        ],
        correctIndex: 2,
        explanation: "Leo says Dann informiere ich die Nachbarn. Mina offers to contact the school."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "B1 Opinions and Planning"
    }
  }
];
