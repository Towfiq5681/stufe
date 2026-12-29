import type { Lesson } from "./types";

export const a1: Lesson[] = [
  {
    id: "a1-01",
    level: "A1",
    order: 1,
    title: "Alphabet, Umlauts & Core Sounds",
    subtitle: "Hear the difference between mein and Wien.",
    estimatedMinutes: 15,
    objective: "Spell your name and read unfamiliar German words aloud using common sound patterns.",
    sections: [
      {
        heading: "The alphabet",
        explanation: "German uses the 26 letters A–Z plus ä, ö, ü and ß. When spelling a name, say the letter names. When reading a word, listen for groups of letters.",
        alphabet: [
          ["A", "a", "Ah"],
          ["B", "be", "Beh"],
          ["C", "ce", "Zeh"],
          ["D", "de", "Deh"],
          ["E", "e", "Eh"],
          ["F", "ef", "Eff"],
          ["G", "ge", "Geh"],
          ["H", "ha", "Ha"],
          ["I", "i", "Ih"],
          ["J", "jot", "Jott"],
          ["K", "ka", "Kah"],
          ["L", "el", "Ell"],
          ["M", "em", "Emm"],
          ["N", "en", "Enn"],
          ["O", "o", "Oh"],
          ["P", "pe", "Peh"],
          ["Q", "ku", "Kuh"],
          ["R", "er", "Err"],
          ["S", "es", "Ess"],
          ["T", "te", "Teh"],
          ["U", "u", "Uh"],
          ["V", "vau", "Fau"],
          ["W", "we", "Weh"],
          ["X", "iks", "Iks"],
          ["Y", "ypsilon", "Ypsilon"],
          ["Z", "zett", "Zett"],
          ["Ä", "ä", "Äh"],
          ["Ö", "ö", "Öh"],
          ["Ü", "ü", "Üh"],
          ["ß", "eszett", "Eszett"],
        ],
        bullets: [
          "Say Müller slowly as M, Ü, L, L, E, R. You can call the second letter U-Umlaut."
        ]
      },
      {
        heading: "Shape the vowel",
        explanation: "For ö and ü, keep your tongue forward and round your lips. Changing the dots can change the word.",
        table: {
          headers: [
            "Sound",
            "Try it",
            "Cue"
          ],
          rows: [
            [
              "ä",
              { sounds: ["Bäcker"] },
              "Like e in bed here"
            ],
            [
              "ö",
              { sounds: ["schön"] },
              "Say a long e with rounded lips"
            ],
            [
              "ü",
              { sounds: ["Tür"] },
              "Say a long i with rounded lips"
            ],
            [
              "ei",
              { sounds: ["mein"] },
              "Like English eye"
            ],
            [
              "ie",
              { sounds: ["Wien"] },
              "Long German i"
            ],
            [
              "eu / äu",
              { sounds: ["Euro", "Häuser"] },
              "Like oy in boy"
            ]
          ]
        },
        bullets: [
          "Compare schon (already) with schön (beautiful). ß is called Eszett and is a consonant, not an umlaut."
        ]
      },
      {
        heading: "Consonant groups",
        explanation: "For the soft ch, raise the middle of your tongue toward the roof of your mouth. For the stronger ch, move the friction farther back.",
        table: {
          headers: [
            "Letters",
            "Example",
            "Listen for"
          ],
          rows: [
            [
              "ch",
              { sounds: ["ich", "Bücher"] },
              "Soft after i or an umlaut"
            ],
            [
              "ch",
              { sounds: ["Bach", "Buch", "auch"] },
              "Farther back after a, o, u, au"
            ],
            [
              "sch",
              { sounds: ["Schule"] },
              "English sh"
            ],
            [
              "sp / st",
              { sounds: ["Sport", "Stadt"] },
              "shp / sht at the start of a stressed stem"
            ],
            [
              "v / w",
              { sounds: ["Vater", "Wasser"] },
              "Often f for v, English v for w"
            ],
            [
              "Initial s",
              { sounds: ["Sonne", "sieben"] },
              "Often voiced like English z before a vowel in standard German"
            ],
            [
              "ss / ß",
              { sounds: ["Wasser", "Straße"] },
              "Both sound like s in sun. In these words, ss follows a short vowel and ß follows a long one."
            ],
            [
              "r",
              { sounds: ["rot", "Reise"] },
              "Often formed at the back of the mouth. A tapped or rolled r is also common."
            ],
            [
              "-er",
              { sounds: ["Vater", "Lehrer"] },
              "Unstressed -er often sounds like a short, relaxed ah [ɐ]. Listen to the ending."
            ],
            [
              "z",
              { sounds: ["Zeit"] },
              "ts"
            ]
          ]
        },
        bullets: [
          "Some borrowed words use a voiced v, as in Vase. Repeat ich, ach, ich without adding a k."
        ]
      }
    ],
    examples: [
      {
        de: "Ich heiße Ute.",
        en: "My name is Ute."
      },
      {
        de: "Wie heißt du?",
        en: "What’s your name?",
        note: "Listen for ie, then ei."
      },
      {
        de: "Die Tür ist grün.",
        en: "The door is green."
      },
      {
        de: "Das Buch ist schön.",
        en: "The book is beautiful."
      },
      {
        de: "Wir spielen Schach.",
        en: "We play chess."
      },
      {
        de: "Die Straße ist zu.",
        en: "The street is closed."
      }
    ],
    dialogue: {
      title: "Spelling a name",
      lines: [
        {
          speaker: "Mia",
          de: "Wie heißt du?",
          en: "What’s your name?"
        },
        {
          speaker: "Jörg",
          de: "Jörg Weiß.",
          en: "Jörg Weiß."
        },
        {
          speaker: "Mia",
          de: "Wie schreibt man Weiß?",
          en: "How do you spell Weiß?"
        },
        {
          speaker: "Jörg",
          de: "W, E, I, Eszett.",
          en: "W, E, I, sharp S."
        }
      ]
    },
    commonMistake: {
      wrong: "Wien sounds like English wine.",
      right: "Wien sounds like English veen.",
      why: "German w sounds like English v, and ie is a long i."
    },
    checkpoint: [
      {
        prompt: "Which word has the vowel in English eye?",
        options: [
          "Wien",
          "mein",
          "sie",
          "wie"
        ],
        correctIndex: 1,
        explanation: "The letters ei sound like eye."
      },
      {
        prompt: "Which word has the back ch sound?",
        options: [
          "ich",
          "Licht",
          "Buch",
          "Milch"
        ],
        correctIndex: 2,
        explanation: "After u, the ch in Buch is formed farther back."
      },
      {
        prompt: "Which word starts with a ts sound?",
        options: [
          "Zeit",
          "Stadt",
          "Vater",
          "Wasser"
        ],
        correctIndex: 0,
        explanation: "German z combines t and s."
      }
    ],
    nextPractice: {
      voiceScenario: "pronunciation"
    }
  },
  {
    id: "a1-02",
    level: "A1",
    order: 2,
    title: "Greetings, Introductions & Sie vs. du",
    subtitle: "Choose the right greeting for a first meeting.",
    estimatedMinutes: 10,
    objective: "Introduce yourself, ask where someone is from and switch between formal and informal speech.",
    sections: [
      {
        heading: "Open and close a conversation",
        explanation: "Use Guten Tag with an unfamiliar adult in a formal setting. Hallo works with friends and in many casual situations.",
        table: {
          headers: [
            "Situation",
            "Greeting",
            "Goodbye"
          ],
          rows: [
            [
              "Morning",
              "Guten Morgen!",
              "Auf Wiedersehen!"
            ],
            [
              "Daytime",
              "Guten Tag!",
              "Auf Wiedersehen!"
            ],
            [
              "Evening",
              "Guten Abend!",
              "Auf Wiedersehen!"
            ],
            [
              "Friends",
              "Hallo!",
              "Tschüss!"
            ]
          ]
        },
        bullets: [
          "Gute Nacht is usually a farewell before bed."
        ]
      },
      {
        heading: "Choose your form of address",
        explanation: "Formal Sie takes the same verb form as plural sie. Capitalize Sie when addressing someone formally. Use du with one friend or when invited to use first names informally.",
        table: {
          headers: [
            "Meaning",
            "Informal",
            "Formal"
          ],
          rows: [
            [
              "Name",
              "Wie heißt du?",
              "Wie heißen Sie?"
            ],
            [
              "Origin",
              "Woher kommst du?",
              "Woher kommen Sie?"
            ],
            [
              "Home",
              "Wo wohnst du?",
              "Wo wohnen Sie?"
            ],
            [
              "Well-being",
              "Wie geht es dir?",
              "Wie geht es Ihnen?"
            ]
          ]
        },
        bullets: [
          "Answer with Ich heiße …, Ich komme aus … or Ich wohne in … . Try introducing yourself twice, once to a classmate and once to a receptionist."
        ]
      }
    ],
    examples: [
      {
        de: "Guten Morgen, Frau Klein!",
        en: "Good morning, Ms. Klein!"
      },
      {
        de: "Ich heiße Alex.",
        en: "My name is Alex."
      },
      {
        de: "Ich komme aus Indien.",
        en: "I’m from India."
      },
      {
        de: "Ich wohne in Köln.",
        en: "I live in Cologne."
      },
      {
        de: "Wie geht’s dir?",
        en: "How are you?",
        note: "Casual, to one person."
      }
    ],
    dialogue: {
      title: "At the language school",
      lines: [
        {
          speaker: "Frau Lang",
          de: "Guten Tag! Wie heißen Sie?",
          en: "Hello! What’s your name?"
        },
        {
          speaker: "Herr Ali",
          de: "Ich heiße Sami Ali. Und Sie?",
          en: "My name is Sami Ali. And you?"
        },
        {
          speaker: "Frau Lang",
          de: "Ich bin Eva Lang. Woher kommen Sie?",
          en: "I’m Eva Lang. Where are you from?"
        },
        {
          speaker: "Herr Ali",
          de: "Ich komme aus Ägypten.",
          en: "I’m from Egypt."
        }
      ]
    },
    commonMistake: {
      wrong: "Woher kommst Sie?",
      right: "Woher kommen Sie?",
      why: "Kommst goes with du. Formal Sie takes kommen."
    },
    checkpoint: [
      {
        prompt: "At reception, ask formally for a name.",
        options: [
          "Wie heißt du?",
          "Wie heißen Sie?",
          "Wie heißt ihr?",
          "Wie heiße ich?"
        ],
        correctIndex: 1,
        explanation: "Sie takes heißen."
      },
      {
        prompt: "Ich ___ aus Peru.",
        options: [
          "wohne",
          "kommst",
          "heiße",
          "komme"
        ],
        correctIndex: 3,
        explanation: "Use kommen aus to give your origin."
      },
      {
        prompt: "Address one friend. Wie geht es ___?",
        options: [
          "dir",
          "Ihnen",
          "Sie",
          "du"
        ],
        correctIndex: 0,
        explanation: "The informal expression uses dir."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Personal pronouns"
    }
  },
  {
    id: "a1-03",
    level: "A1",
    order: 3,
    title: "Numbers, Time, Days & Dates",
    subtitle: "Read prices and agree on a meeting time.",
    estimatedMinutes: 15,
    objective: "Understand numbers through 1,000 and give a weekday, calendar date, time and price.",
    sections: [
      {
        heading: "Build a number",
        explanation: "Learn zero through twelve first. For 21–99, say the ones before the tens and join them with und. Write numbers below a million as one word.",
        table: {
          headers: [
            "Range",
            "Forms"
          ],
          rows: [
            [
              "0–5",
              "null, eins, zwei, drei, vier, fünf"
            ],
            [
              "6–12",
              "sechs, sieben, acht, neun, zehn, elf, zwölf"
            ],
            [
              "13–19",
              "dreizehn, vierzehn, fünfzehn, sechzehn, siebzehn, achtzehn, neunzehn"
            ],
            [
              "20–50",
              "zwanzig, dreißig, vierzig, fünfzig"
            ],
            [
              "60–90",
              "sechzig, siebzig, achtzig, neunzig"
            ],
            [
              "21 / 47",
              "einundzwanzig / siebenundvierzig"
            ],
            [
              "100 / 325",
              "einhundert / dreihundertfünfundzwanzig"
            ],
            [
              "1,000",
              "eintausend"
            ]
          ]
        },
        bullets: [
          "Use ein Euro but eins when counting. Read 3,50 € as drei Euro fünfzig."
        ]
      },
      {
        heading: "Set a time and date",
        explanation: "Ask Wie spät ist es? for the current time and Wann? for an event. Use um with clock times and am with days and dates.",
        table: {
          headers: [
            "When",
            "German"
          ],
          rows: [
            [
              "Weekdays",
              "Montag, Dienstag, Mittwoch, Donnerstag, Freitag"
            ],
            [
              "Weekend",
              "Samstag, Sonntag"
            ],
            [
              "14:00",
              "vierzehn Uhr"
            ],
            [
              "14:30",
              "vierzehn Uhr dreißig / halb drei"
            ],
            [
              "am 1. Mai",
              "am ersten Mai"
            ],
            [
              "am 3. Juni",
              "am dritten Juni"
            ],
            [
              "am 21. Juli",
              "am einundzwanzigsten Juli"
            ]
          ]
        },
        bullets: [
          "After am, most dates 1–19 end in -ten and 20–31 in -sten. Watch ersten, dritten, siebten and achten.",
          "Say the time of your next class in both the 12-hour and 24-hour systems."
        ]
      }
    ],
    examples: [
      {
        de: "Wie spät ist es?",
        en: "What time is it?"
      },
      {
        de: "Es ist halb neun.",
        en: "It’s eight thirty."
      },
      {
        de: "Am Montag arbeite ich.",
        en: "I work on Monday."
      },
      {
        de: "Der Kurs beginnt um 14 Uhr.",
        en: "The course starts at 2 p.m."
      },
      {
        de: "Das kostet vier Euro zwanzig.",
        en: "That costs €4.20."
      },
      {
        de: "Heute ist der erste Mai.",
        en: "Today is May first."
      }
    ],
    dialogue: {
      title: "Buying tickets",
      lines: [
        {
          speaker: "Tom",
          de: "Wann beginnt der Film?",
          en: "When does the movie start?"
        },
        {
          speaker: "Lea",
          de: "Am Freitag um halb acht.",
          en: "On Friday at seven thirty."
        },
        {
          speaker: "Tom",
          de: "Was kosten zwei Karten?",
          en: "How much are two tickets?"
        },
        {
          speaker: "Lea",
          de: "Zusammen achtzehn Euro.",
          en: "Eighteen euros altogether."
        }
      ]
    },
    commonMistake: {
      wrong: "Halb acht means 8:30.",
      right: "Halb acht means 7:30.",
      why: "The half hour is counted toward the upcoming hour."
    },
    checkpoint: [
      {
        prompt: "How do you write 64?",
        options: [
          "sechsundvierzig",
          "viersechzig",
          "vierundsechzig",
          "sechzigvier"
        ],
        correctIndex: 2,
        explanation: "Say four, und, then sixty."
      },
      {
        prompt: "Wir treffen uns ___ Montag ___ 14 Uhr.",
        options: [
          "um / am",
          "am / um",
          "im / am",
          "am / am"
        ],
        correctIndex: 1,
        explanation: "Use am for the day and um for the hour."
      },
      {
        prompt: "Read am 3. Mai aloud.",
        options: [
          "am drei Mai",
          "am dritte Mai",
          "am dreiten Mai",
          "am dritten Mai"
        ],
        correctIndex: 3,
        explanation: "Drei has the irregular ordinal stem dritt-."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "Time expressions"
    }
  },
  {
    id: "a1-04",
    level: "A1",
    order: 4,
    title: "Personal Pronouns, sein, haben & Regular Verbs",
    subtitle: "Match a subject to its verb.",
    estimatedMinutes: 13,
    objective: "Say who people are, what they have and what they do using the present tense.",
    sections: [
      {
        heading: "Find the stem",
        explanation: "Remove -en from lernen to get lern-. Add the ending for the subject. German uses the same present tense for I learn and I am learning.",
        table: {
          headers: [
            "Subject",
            "Meaning",
            "lernen"
          ],
          rows: [
            [
              "ich",
              "I",
              "lerne"
            ],
            [
              "du",
              "you, singular",
              "lernst"
            ],
            [
              "er / sie / es",
              "he / she / it",
              "lernt"
            ],
            [
              "wir",
              "we",
              "lernen"
            ],
            [
              "ihr",
              "you, plural",
              "lernt"
            ],
            [
              "sie / Sie",
              "they / formal you",
              "lernen"
            ]
          ]
        },
        bullets: [
          "With arbeiten, add an extra e for easier pronunciation in du arbeitest, er arbeitet and ihr arbeitet."
        ]
      },
      {
        heading: "Two essential verbs",
        explanation: "Memorize sein (to be) and haben (to have) as complete forms. Use sein for identity and description, haben for possession and expressions such as Hunger haben.",
        table: {
          headers: [
            "Subject",
            "sein",
            "haben"
          ],
          rows: [
            [
              "ich",
              "bin",
              "habe"
            ],
            [
              "du",
              "bist",
              "hast"
            ],
            [
              "er / sie / es",
              "ist",
              "hat"
            ],
            [
              "wir",
              "sind",
              "haben"
            ],
            [
              "ihr",
              "seid",
              "habt"
            ],
            [
              "sie / Sie",
              "sind",
              "haben"
            ]
          ]
        },
        bullets: [
          "Compare sie ist (she is) with sie sind (they are). At the beginning of a sentence, context helps distinguish Sie sind from sie sind."
        ]
      }
    ],
    examples: [
      {
        de: "Ich bin müde.",
        en: "I’m tired."
      },
      {
        de: "Du hast Zeit.",
        en: "You have time."
      },
      {
        de: "Sie lernt Deutsch.",
        en: "She’s learning German."
      },
      {
        de: "Wir haben Hunger.",
        en: "We’re hungry."
      },
      {
        de: "Ihr seid früh hier.",
        en: "You’re here early.",
        note: "Speaking to several friends."
      },
      {
        de: "Wo arbeiten Sie?",
        en: "Where do you work?"
      }
    ],
    dialogue: {
      title: "Before class",
      lines: [
        {
          speaker: "Ben",
          de: "Bist du neu hier?",
          en: "Are you new here?"
        },
        {
          speaker: "Ada",
          de: "Ja, ich bin Ada. Lernst du auch Deutsch?",
          en: "Yes, I’m Ada. Are you learning German too?"
        },
        {
          speaker: "Ben",
          de: "Ja. Wir haben heute Unterricht.",
          en: "Yes. We have class today."
        },
        {
          speaker: "Ada",
          de: "Super! Wo ist der Kursraum?",
          en: "Great! Where’s the classroom?"
        }
      ]
    },
    commonMistake: {
      wrong: "Ihr sind müde.",
      right: "Ihr seid müde.",
      why: "Seid belongs to ihr. Use sind with wir, sie or Sie."
    },
    checkpoint: [
      {
        prompt: "Du ___ ein Fahrrad.",
        options: [
          "habt",
          "hast",
          "hat",
          "haben"
        ],
        correctIndex: 1,
        explanation: "Du hast is irregular."
      },
      {
        prompt: "Meine Eltern ___ in Berlin.",
        options: [
          "lebt",
          "lebst",
          "lebe",
          "leben"
        ],
        correctIndex: 3,
        explanation: "A plural subject like meine Eltern takes the sie plural form."
      },
      {
        prompt: "Wir ___ im Kurs.",
        options: [
          "sind",
          "ist",
          "seid",
          "bin"
        ],
        correctIndex: 0,
        explanation: "Wir takes sind."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Present tense"
    }
  },
  {
    id: "a1-05",
    level: "A1",
    order: 5,
    title: "German Word Order (V2 Rule & Questions)",
    subtitle: "Move time to the front without losing the verb.",
    estimatedMinutes: 12,
    objective: "Build statements, information questions and yes/no questions with the finite verb in the right position.",
    sections: [
      {
        heading: "Count units, not words",
        explanation: "In an ordinary main-clause statement, the conjugated verb occupies the second position. The first unit can be the subject or a whole time expression. If time comes first, the subject normally follows the verb.",
        table: {
          headers: [
            "First unit",
            "Verb",
            "Rest"
          ],
          rows: [
            [
              "Ich",
              "fahre",
              "morgen nach Bonn."
            ],
            [
              "Morgen",
              "fahre",
              "ich nach Bonn."
            ],
            [
              "Am Montag",
              "fahre",
              "ich nach Bonn."
            ],
            [
              "Um acht Uhr",
              "beginnt",
              "der Kurs."
            ]
          ]
        },
        bullets: [
          "Read each row aloud, tapping once per column. Am Montag is one unit."
        ]
      },
      {
        heading: "Ask for information",
        explanation: "A W-question starts with a question word or phrase followed by the finite verb. In a yes/no question, start with the verb.",
        table: {
          headers: [
            "Question",
            "Meaning"
          ],
          rows: [
            [
              "Wo wohnst du?",
              "Where do you live?"
            ],
            [
              "Wohin fährst du?",
              "Where are you going?"
            ],
            [
              "Wann beginnt der Kurs?",
              "When does the class start?"
            ],
            [
              "Wie viel kostet das?",
              "How much is that?"
            ],
            [
              "Kommst du heute?",
              "Are you coming today?"
            ]
          ]
        },
        bullets: [
          "Wo asks about a location, wohin about a destination and woher about an origin."
        ]
      }
    ],
    examples: [
      {
        de: "Ich fahre morgen nach Hamburg.",
        en: "I’m going to Hamburg tomorrow."
      },
      {
        de: "Morgen fahre ich nach Hamburg.",
        en: "Tomorrow I’m going to Hamburg."
      },
      {
        de: "Am Abend kocht Tom.",
        en: "Tom cooks in the evening."
      },
      {
        de: "Wann kommt der Zug?",
        en: "When does the train arrive?"
      },
      {
        de: "Wohnst du hier?",
        en: "Do you live here?"
      }
    ],
    dialogue: {
      title: "A train trip",
      lines: [
        {
          speaker: "Eva",
          de: "Wohin fährst du heute?",
          en: "Where are you going today?"
        },
        {
          speaker: "Jan",
          de: "Heute fahre ich nach Bonn.",
          en: "Today I’m going to Bonn."
        },
        {
          speaker: "Eva",
          de: "Fährst du mit dem Zug?",
          en: "Are you taking the train?"
        },
        {
          speaker: "Jan",
          de: "Ja, um zehn Uhr fährt mein Zug.",
          en: "Yes, my train leaves at ten."
        }
      ]
    },
    commonMistake: {
      wrong: "Morgen ich fahre nach Bonn.",
      right: "Morgen fahre ich nach Bonn.",
      why: "Morgen fills position one, so fahre comes before ich."
    },
    checkpoint: [
      {
        prompt: "Am Freitag ___ ins Kino.",
        options: [
          "ich gehe",
          "gehen ich",
          "gehe ich",
          "ich gehen"
        ],
        correctIndex: 2,
        explanation: "Am Freitag occupies one position, then comes gehe."
      },
      {
        prompt: "Which is a neutral yes/no question?",
        options: [
          "Kommst du mit?",
          "Wann kommst du?",
          "Wo bist du?",
          "Wer kommt mit?"
        ],
        correctIndex: 0,
        explanation: "Kommst comes first and invites a yes/no answer."
      },
      {
        prompt: "Ask about a destination. ___ fährst du?",
        options: [
          "Wer",
          "Wie viel",
          "Woher",
          "Wohin"
        ],
        correctIndex: 3,
        explanation: "Wohin asks where someone is headed."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Verb position"
    }
  },
  {
    id: "a1-06",
    level: "A1",
    order: 6,
    title: "Nouns, Gender (der / die / das) & Plurals",
    subtitle: "Learn each noun with its article and plural.",
    estimatedMinutes: 14,
    objective: "Recognize useful gender clues and recall five common ways to form plurals.",
    sections: [
      {
        heading: "Store three pieces together",
        explanation: "Capitalize German nouns. Learn the article, singular and plural as a unit. In the nominative, all definite plurals take die regardless of singular gender.",
        table: {
          headers: [
            "Article",
            "Gender",
            "Singular",
            "Plural"
          ],
          rows: [
            [
              { nominative: "der" },
              "Masculine",
              "Tisch",
              "Tische"
            ],
            [
              { nominative: "die" },
              "Feminine",
              "Tür",
              "Türen"
            ],
            [
              { nominative: "das" },
              "Neuter",
              "Kind",
              "Kinder"
            ]
          ]
        },
        bullets: [
          "True suffixes -ung, -heit, -keit and -schaft signal feminine nouns, as in die Zeitung, die Freiheit, die Möglichkeit and die Freundschaft.",
          "Diminutives in -chen or -lein are neuter, as in das Mädchen and das Büchlein.",
          "-ismus is masculine (der Tourismus). Agent nouns in -er such as der Lehrer are often masculine, but final letters alone are unreliable. Compare die Mutter and das Fenster."
        ]
      },
      {
        heading: "Five plural families",
        explanation: "There is no single plural ending. Listen for a vowel change as well as an ending. A dash in a dictionary may mean the plural is unchanged.",
        table: {
          headers: [
            "Pattern",
            "Singular",
            "Plural"
          ],
          rows: [
            [
              "-e",
              "der Stuhl",
              "die Stühle"
            ],
            [
              "-(e)n",
              "die Frau",
              "die Frauen"
            ],
            [
              "-er",
              "das Buch",
              "die Bücher"
            ],
            [
              "-s",
              "das Auto",
              "die Autos"
            ],
            [
              "No ending",
              "das Fenster",
              "die Fenster"
            ]
          ]
        },
        bullets: [
          "An umlaut can appear even without a new ending, as in der Vater and die Väter. Name three objects nearby in both forms."
        ]
      }
    ],
    examples: [
      {
        de: "Der Tisch ist groß.",
        en: "The table is large."
      },
      {
        de: "Die Türen sind offen.",
        en: "The doors are open."
      },
      {
        de: "Das Kind spielt.",
        en: "The child is playing."
      },
      {
        de: "Die Bücher sind neu.",
        en: "The books are new."
      },
      {
        de: "Zwei Fenster sind offen.",
        en: "Two windows are open."
      }
    ],
    dialogue: {
      title: "Moving in",
      lines: [
        {
          speaker: "Ali",
          de: "Wo ist der Tisch?",
          en: "Where is the table?"
        },
        {
          speaker: "Lea",
          de: "Der Tisch ist in der Küche.",
          en: "The table is in the kitchen."
        },
        {
          speaker: "Ali",
          de: "Und wo sind die Stühle?",
          en: "And where are the chairs?"
        },
        {
          speaker: "Lea",
          de: "Die Stühle sind noch im Auto.",
          en: "The chairs are still in the car."
        }
      ]
    },
    commonMistake: {
      wrong: "Die Mädchen ist hier.",
      right: "Das Mädchen ist hier.",
      why: "The singular diminutive takes das. For multiple girls, say Die Mädchen sind hier."
    },
    checkpoint: [
      {
        prompt: "___ Zeitung ist neu.",
        options: [
          "Der",
          "Das",
          "Die",
          "Den"
        ],
        correctIndex: 2,
        explanation: "The suffix -ung signals feminine gender."
      },
      {
        prompt: "Choose the plural of das Buch.",
        options: [
          "die Bucher",
          "die Bücher",
          "die Buche",
          "die Buchen"
        ],
        correctIndex: 1,
        explanation: "Buch adds -er and changes u to ü."
      },
      {
        prompt: "Which noun has an unchanged plural form?",
        options: [
          "Kind",
          "Auto",
          "Frau",
          "Fenster"
        ],
        correctIndex: 3,
        explanation: "Das Fenster becomes die Fenster."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Noun gender and plurals"
    }
  },
  {
    id: "a1-07",
    level: "A1",
    order: 7,
    title: "Articles & Negation (ein / kein / nicht)",
    subtitle: "Say what something is and what it isn’t.",
    estimatedMinutes: 12,
    objective: "Choose a nominative article and make negative statements about nouns, actions and qualities.",
    sections: [
      {
        heading: "From a thing to no such thing",
        explanation: "Use ein or eine for an unspecified singular countable noun. There is no plural form of the indefinite article. Kein follows the ein pattern and also has a plural.",
        table: {
          headers: [
            "Gender",
            "Definite",
            "Indefinite",
            "Negative"
          ],
          rows: [
            [
              "Masculine",
              { nominative: "der", noun: "Hund" },
              "ein Hund",
              "kein Hund"
            ],
            [
              "Feminine",
              { nominative: "die", noun: "Lampe" },
              "eine Lampe",
              "keine Lampe"
            ],
            [
              "Neuter",
              { nominative: "das", noun: "Bett" },
              "ein Bett",
              "kein Bett"
            ],
            [
              "Plural",
              "die Betten",
              "Betten",
              "keine Betten"
            ]
          ]
        },
        bullets: [
          "Use kein with a noun that would have ein or no article, including uncountable nouns such as Milch."
        ]
      },
      {
        heading: "Where nicht goes",
        explanation: "Put nicht directly before a quality or phrase you want to negate. For a whole action with one simple verb and no other elements, nicht usually comes last.",
        table: {
          headers: [
            "Positive",
            "Negative"
          ],
          rows: [
            [
              "Das ist teuer.",
              "Das ist nicht teuer."
            ],
            [
              "Ich komme.",
              "Ich komme nicht."
            ],
            [
              "Ich wohne in Bonn.",
              "Ich wohne nicht in Bonn."
            ],
            [
              "Ich kenne den Mann.",
              "Ich kenne den Mann nicht."
            ]
          ]
        },
        bullets: [
          "A definite noun keeps its article. Compare Ich habe kein Auto with Ich kaufe das Auto nicht."
        ]
      }
    ],
    examples: [
      {
        de: "Das ist eine Tasche.",
        en: "That’s a bag."
      },
      {
        de: "Das ist kein Hotel.",
        en: "That’s not a hotel."
      },
      {
        de: "Wir haben keine Kinder.",
        en: "We don’t have children."
      },
      {
        de: "Der Kaffee ist nicht heiß.",
        en: "The coffee isn’t hot."
      },
      {
        de: "Ich arbeite heute nicht.",
        en: "I’m not working today."
      }
    ],
    dialogue: {
      title: "At the breakfast table",
      lines: [
        {
          speaker: "Nora",
          de: "Ist das Milch?",
          en: "Is that milk?"
        },
        {
          speaker: "Luis",
          de: "Nein, das ist keine Milch. Das ist Sahne.",
          en: "No, it isn’t milk. It’s cream."
        },
        {
          speaker: "Nora",
          de: "Ist der Tee heiß?",
          en: "Is the tea hot?"
        },
        {
          speaker: "Luis",
          de: "Nein, er ist nicht heiß.",
          en: "No, it isn’t hot."
        }
      ]
    },
    commonMistake: {
      wrong: "Das ist kein teuer.",
      right: "Das ist nicht teuer.",
      why: "Teuer is an adjective. Negate it with nicht."
    },
    checkpoint: [
      {
        prompt: "Das ist ___ Uhr. (a clock)",
        options: [
          "ein",
          "eine",
          "einen",
          "einem"
        ],
        correctIndex: 1,
        explanation: "Uhr is feminine and takes eine."
      },
      {
        prompt: "Wir haben ___ Haustiere. (no pets)",
        options: [
          "nicht",
          "kein",
          "keinen",
          "keine"
        ],
        correctIndex: 3,
        explanation: "The negative plural is keine here."
      },
      {
        prompt: "Ich bin ___ müde.",
        options: [
          "nicht",
          "kein",
          "keine",
          "keinen"
        ],
        correctIndex: 0,
        explanation: "Place nicht before the adjective müde."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Articles and negation"
    }
  },
  {
    id: "a1-08",
    level: "A1",
    order: 8,
    title: "The Accusative Case (den / einen / keinen)",
    subtitle: "Identify who acts and what receives the action.",
    estimatedMinutes: 12,
    objective: "Choose the right article for a direct object and ask about it with wen or was.",
    sections: [
      {
        heading: "Locate the object",
        explanation: "In Der Mann kauft einen Apfel, the man acts and the apple is what he buys. Ask Wer kauft? for the subject and Was kauft er? for the object. Only the masculine singular articles change in this table.",
        table: {
          headers: [
            "Gender",
            "Subject",
            "Object",
            "A / no"
          ],
          rows: [
            [
              "Masculine",
              "der",
              "den",
              "einen / keinen"
            ],
            [
              "Feminine",
              "die",
              "die",
              "eine / keine"
            ],
            [
              "Neuter",
              "das",
              "das",
              "ein / kein"
            ],
            [
              "Plural",
              "die",
              "die",
              "— / keine"
            ]
          ]
        },
        bullets: [
          "Wen asks about a person as an accusative object. Wen suchst du? Ich suche den Lehrer."
        ]
      },
      {
        heading: "Practice with six verbs",
        explanation: "These verbs commonly take an accusative object. Learn each verb with a concrete noun. A mass noun like Wasser can appear without an article.",
        table: {
          headers: [
            "Verb",
            "Object in context"
          ],
          rows: [
            [
              "haben",
              "Ich habe einen Hund."
            ],
            [
              "brauchen",
              "Wir brauchen den Schlüssel."
            ],
            [
              "suchen",
              "Sie sucht die Tasche."
            ],
            [
              "kaufen",
              "Er kauft ein Brot."
            ],
            [
              "essen",
              "Ich esse einen Apfel."
            ],
            [
              "trinken",
              "Du trinkst Wasser."
            ]
          ]
        },
        bullets: [
          "Contrast Das ist ein Hund with Ich habe einen Hund. Sein links two descriptions of the same subject and does not take a direct object here."
        ]
      }
    ],
    examples: [
      {
        de: "Ich brauche einen Stift.",
        en: "I need a pen."
      },
      {
        de: "Wo ist der Schlüssel?",
        en: "Where is the key?"
      },
      {
        de: "Ich suche den Schlüssel.",
        en: "I’m looking for the key."
      },
      {
        de: "Wir kaufen keine Milch.",
        en: "We aren’t buying milk."
      },
      {
        de: "Sie hat keinen Bruder.",
        en: "She doesn’t have a brother."
      }
    ],
    dialogue: {
      title: "At a stationery store",
      lines: [
        {
          speaker: "Kunde",
          de: "Guten Tag, ich suche einen Kalender.",
          en: "Hello, I’m looking for a calendar."
        },
        {
          speaker: "Verkäuferin",
          de: "Hier ist ein Kalender für zehn Euro.",
          en: "Here’s a calendar for ten euros."
        },
        {
          speaker: "Kunde",
          de: "Gut, ich nehme den Kalender.",
          en: "Great, I’ll take the calendar."
        },
        {
          speaker: "Verkäuferin",
          de: "Brauchen Sie eine Tasche?",
          en: "Do you need a bag?"
        }
      ]
    },
    commonMistake: {
      wrong: "Ich kaufe ein Apfel.",
      right: "Ich kaufe einen Apfel.",
      why: "Der Apfel is masculine. As the object of kaufen, it takes einen."
    },
    checkpoint: [
      {
        prompt: "Ich suche ___ Bahnhof. (the station)",
        options: [
          "der",
          "das",
          "den",
          "dem"
        ],
        correctIndex: 2,
        explanation: "Der Bahnhof becomes den Bahnhof."
      },
      {
        prompt: "Sie braucht ___ Ticket. (a ticket)",
        options: [
          "einen",
          "ein",
          "eine",
          "einem"
        ],
        correctIndex: 1,
        explanation: "Das Ticket stays neuter in the accusative."
      },
      {
        prompt: "Ich habe ___ Hund. (no dog)",
        options: [
          "kein",
          "keine",
          "keinem",
          "keinen"
        ],
        correctIndex: 3,
        explanation: "Masculine Hund needs keinen as an accusative object."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "Accusative articles"
    }
  },
  {
    id: "a1-09",
    level: "A1",
    order: 9,
    title: "Stem-Changing Verbs (a → ä, e → i, e → ie)",
    subtitle: "Hear the vowel change in du and er forms.",
    estimatedMinutes: 12,
    objective: "Use seven common irregular verbs and keep the original stem in the plural.",
    sections: [
      {
        heading: "Change the vowel, then add the ending",
        explanation: "In these present-tense verbs, only du and er, sie, es change the stem vowel. Learn each infinitive together with its third-person form. Not every a or e changes.",
        table: {
          headers: [
            "Infinitive",
            "ich",
            "du",
            "er / sie / es"
          ],
          rows: [
            [
              "fahren",
              "fahre",
              "fährst",
              "fährt"
            ],
            [
              "schlafen",
              "schlafe",
              "schläfst",
              "schläft"
            ],
            [
              "sprechen",
              "spreche",
              "sprichst",
              "spricht"
            ],
            [
              "essen",
              "esse",
              "isst",
              "isst"
            ],
            [
              "geben",
              "gebe",
              "gibst",
              "gibt"
            ],
            [
              "lesen",
              "lese",
              "liest",
              "liest"
            ],
            [
              "sehen",
              "sehe",
              "siehst",
              "sieht"
            ]
          ]
        },
        bullets: [
          "The s sound in lesen and essen means the du form adds only -t to the changed stem. Du liest and er liest sound identical."
        ]
      },
      {
        heading: "Return to the base vowel",
        explanation: "Use the unchanged stem for wir, ihr, sie and formal Sie. The ending -t alone does not guarantee a vowel change.",
        table: {
          headers: [
            "Singular",
            "Plural"
          ],
          rows: [
            [
              "Du fährst.",
              "Ihr fahrt."
            ],
            [
              "Er schläft.",
              "Sie schlafen."
            ],
            [
              "Sie spricht.",
              "Wir sprechen."
            ],
            [
              "Du liest.",
              "Ihr lest."
            ],
            [
              "Er sieht.",
              "Sie sehen."
            ]
          ]
        },
        bullets: [
          "Change each du example to ihr aloud. Keep the same meaning while addressing two friends."
        ]
      }
    ],
    examples: [
      {
        de: "Du sprichst sehr gut Deutsch.",
        en: "You speak German very well."
      },
      {
        de: "Er fährt mit dem Bus.",
        en: "He takes the bus."
      },
      {
        de: "Mia liest ein Buch.",
        en: "Mia is reading a book."
      },
      {
        de: "Was isst du?",
        en: "What are you eating?"
      },
      {
        de: "Ihr seht den See.",
        en: "You can see the lake."
      },
      {
        de: "Sie gibt mir das Brot.",
        en: "She gives me the bread."
      }
    ],
    dialogue: {
      title: "Weekend plans",
      lines: [
        {
          speaker: "Max",
          de: "Fährst du morgen nach Kiel?",
          en: "Are you going to Kiel tomorrow?"
        },
        {
          speaker: "Ida",
          de: "Ja, ich fahre früh. Und du?",
          en: "Yes, I’m leaving early. And you?"
        },
        {
          speaker: "Max",
          de: "Ich schlafe lange und lese dann.",
          en: "I’ll sleep in and then read."
        },
        {
          speaker: "Ida",
          de: "Was liest du gerade?",
          en: "What are you reading at the moment?"
        }
      ]
    },
    commonMistake: {
      wrong: "Ihr fährt nach Köln.",
      right: "Ihr fahrt nach Köln.",
      why: "Ihr keeps the original a. Er fährt has the umlaut."
    },
    checkpoint: [
      {
        prompt: "Du ___ gut Deutsch.",
        options: [
          "sprechst",
          "spricht",
          "sprichst",
          "sprechen"
        ],
        correctIndex: 2,
        explanation: "Sprechen changes e to i with du."
      },
      {
        prompt: "Paul ___ die Zeitung.",
        options: [
          "liest",
          "lest",
          "leset",
          "lesen"
        ],
        correctIndex: 0,
        explanation: "Lesen changes e to ie with er."
      },
      {
        prompt: "Ihr ___ im Zug.",
        options: [
          "schläft",
          "schlafen",
          "schläfst",
          "schlaft"
        ],
        correctIndex: 3,
        explanation: "The plural ihr keeps a and takes -t."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Stem-changing verbs"
    }
  },
  {
    id: "a1-10",
    level: "A1",
    order: 10,
    title: "Modal Verbs (können, müssen, wollen, möchten, dürfen, sollen)",
    subtitle: "Express ability, plans, permission and polite wishes.",
    estimatedMinutes: 15,
    objective: "Frame a sentence with a conjugated modal and an infinitive at the end.",
    sections: [
      {
        heading: "Choose the meaning",
        explanation: "Können expresses ability or possibility. Müssen signals necessity, wollen a strong intention, dürfen permission and sollen an instruction or expectation. Möchten is a polite would like form of mögen.",
        table: {
          headers: [
            "Verb",
            "ich / er / sie / es",
            "du",
            "wir / sie / Sie",
            "ihr"
          ],
          rows: [
            [
              "können",
              "kann",
              "kannst",
              "können",
              "könnt"
            ],
            [
              "müssen",
              "muss",
              "musst",
              "müssen",
              "müsst"
            ],
            [
              "wollen",
              "will",
              "willst",
              "wollen",
              "wollt"
            ],
            [
              "möchten",
              "möchte",
              "möchtest",
              "möchten",
              "möchtet"
            ],
            [
              "dürfen",
              "darf",
              "darfst",
              "dürfen",
              "dürft"
            ],
            [
              "sollen",
              "soll",
              "sollst",
              "sollen",
              "sollt"
            ]
          ]
        },
        bullets: [
          "The ich and er forms match. Compare Ich möchte einen Tee (polite request) with Ich will einen Tee (more direct)."
        ]
      },
      {
        heading: "Build a Satzklammer",
        explanation: "The modal and main verb form a bracket around the middle of the clause. Conjugate the modal and put the unchanged infinitive at the end, without zu.",
        table: {
          headers: [
            "Opening",
            "Middle",
            "Infinitive"
          ],
          rows: [
            [
              "Ich kann",
              "gut",
              "schwimmen."
            ],
            [
              "Morgen muss",
              "ich früh",
              "arbeiten."
            ],
            [
              "Darf ich",
              "hier",
              "sitzen?"
            ],
            [
              "Wann soll",
              "ich",
              "kommen?"
            ]
          ]
        },
        bullets: [
          "Du musst nicht gehen means you don’t have to go. Du darfst nicht gehen means you must not go."
        ]
      }
    ],
    examples: [
      {
        de: "Ich kann ein bisschen Deutsch sprechen.",
        en: "I can speak a little German."
      },
      {
        de: "Wir müssen jetzt gehen.",
        en: "We have to go now."
      },
      {
        de: "Willst du mit uns spielen?",
        en: "Do you want to play with us?"
      },
      {
        de: "Ich möchte bitte bezahlen.",
        en: "I’d like to pay, please."
      },
      {
        de: "Darf ich das Fenster öffnen?",
        en: "May I open the window?"
      },
      {
        de: "Du sollst mehr Wasser trinken.",
        en: "You’re supposed to drink more water."
      }
    ],
    dialogue: {
      title: "In the library",
      lines: [
        {
          speaker: "Mira",
          de: "Darf ich hier lernen?",
          en: "May I study here?"
        },
        {
          speaker: "Herr Roth",
          de: "Ja, aber Sie müssen leise sein.",
          en: "Yes, but you must be quiet."
        },
        {
          speaker: "Mira",
          de: "Kann ich auch Bücher ausleihen?",
          en: "Can I borrow books too?"
        },
        {
          speaker: "Herr Roth",
          de: "Ja, Sie brauchen nur einen Ausweis.",
          en: "Yes, you just need a library card."
        }
      ]
    },
    commonMistake: {
      wrong: "Ich kann spreche Deutsch.",
      right: "Ich kann Deutsch sprechen.",
      why: "Kann carries the person ending. The infinitive sprechen closes the sentence."
    },
    checkpoint: [
      {
        prompt: "Wir ___ morgen arbeiten. (have to)",
        options: [
          "müsst",
          "muss",
          "musst",
          "müssen"
        ],
        correctIndex: 3,
        explanation: "Wir takes müssen."
      },
      {
        prompt: "How do you ask permission politely?",
        options: [
          "Muss ich gehen?",
          "Darf ich gehen?",
          "Will ich gehen?",
          "Soll ich gehen?"
        ],
        correctIndex: 1,
        explanation: "Dürfen asks whether an action is allowed."
      },
      {
        prompt: "Ich möchte heute Deutsch ___.",
        options: [
          "lernen",
          "lerne",
          "lernst",
          "gelernt"
        ],
        correctIndex: 0,
        explanation: "The final verb stays in the infinitive."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "Modal verbs"
    }
  },
  {
    id: "a1-11",
    level: "A1",
    order: 11,
    title: "Separable Prefix Verbs",
    subtitle: "Plan a day with aufstehen, einkaufen, mitkommen and anrufen.",
    estimatedMinutes: 12,
    objective: "Split a separable verb in a simple main clause and put it back together after a modal.",
    sections: [
      {
        heading: "Listen for the stressed prefix",
        explanation: "The prefix changes the meaning. In a simple present-tense main clause, conjugate the stem and put the prefix at the end. Stress the prefix when saying the infinitive.",
        table: {
          headers: [
            "Infinitive",
            "Meaning",
            "Main clause"
          ],
          rows: [
            [
              "aufstehen",
              "get up",
              "Ich stehe früh auf."
            ],
            [
              "einkaufen",
              "shop",
              "Wir kaufen heute ein."
            ],
            [
              "mitkommen",
              "come along",
              "Kommst du mit?"
            ],
            [
              "anrufen",
              "call",
              "Sie ruft Tom an."
            ]
          ]
        },
        bullets: [
          "Keep the prefix even in a question. Without an, rufen often means to shout or call out."
        ]
      },
      {
        heading: "What happens after a modal?",
        explanation: "The modal takes the conjugated position. The full infinitive stays together at the end. In a statement, the first position is still free for a time expression.",
        table: {
          headers: [
            "Without a modal",
            "With a modal"
          ],
          rows: [
            [
              "Ich stehe um sechs auf.",
              "Ich muss um sechs aufstehen."
            ],
            [
              "Wir kaufen ein.",
              "Wir wollen einkaufen."
            ],
            [
              "Kommst du mit?",
              "Kannst du mitkommen?"
            ],
            [
              "Er ruft mich an.",
              "Er soll mich anrufen."
            ]
          ]
        },
        bullets: [
          "Say your usual wake-up time, then say when you have to get up tomorrow."
        ]
      }
    ],
    examples: [
      {
        de: "Ich stehe um sieben Uhr auf.",
        en: "I get up at seven."
      },
      {
        de: "Wann kaufst du ein?",
        en: "When do you go shopping?"
      },
      {
        de: "Heute kommt Anna mit.",
        en: "Anna is coming along today."
      },
      {
        de: "Ich rufe dich später an.",
        en: "I’ll call you later."
      },
      {
        de: "Wir müssen noch einkaufen.",
        en: "We still have to go shopping."
      }
    ],
    dialogue: {
      title: "A Saturday call",
      lines: [
        {
          speaker: "Sina",
          de: "Wann stehst du morgen auf?",
          en: "When are you getting up tomorrow?"
        },
        {
          speaker: "Leo",
          de: "Um acht. Dann kaufe ich ein.",
          en: "At eight. Then I’m going shopping."
        },
        {
          speaker: "Sina",
          de: "Kann ich mitkommen?",
          en: "Can I come along?"
        },
        {
          speaker: "Leo",
          de: "Klar! Ich rufe dich vorher an.",
          en: "Sure! I’ll call you beforehand."
        }
      ]
    },
    commonMistake: {
      wrong: "Ich muss um sechs stehen auf.",
      right: "Ich muss um sechs aufstehen.",
      why: "After muss, use the complete infinitive aufstehen at the end."
    },
    checkpoint: [
      {
        prompt: "Ich ___ dich heute ___. (anrufen)",
        options: [
          "anrufe / an",
          "rufe / auf",
          "rufe / an",
          "rufen / an"
        ],
        correctIndex: 2,
        explanation: "The ich form is rufe and the prefix is an."
      },
      {
        prompt: "Kannst du morgen ___? (come along)",
        options: [
          "mitkommst",
          "mitkommen",
          "kommst mit",
          "kommen mit"
        ],
        correctIndex: 1,
        explanation: "Kannst takes the intact infinitive mitkommen."
      },
      {
        prompt: "Um sieben ___ ich auf.",
        options: [
          "stehe",
          "aufstehe",
          "stehen",
          "steht"
        ],
        correctIndex: 0,
        explanation: "Um sieben fills position one, then comes stehe."
      }
    ],
    nextPractice: {
      voiceScenario: "conversation",
      drillTopic: "Separable verbs"
    }
  },
  {
    id: "a1-12",
    level: "A1",
    order: 12,
    title: "A1 Everyday Survival & Checkpoint Review",
    subtitle: "Order at a café, find your way and make an appointment.",
    estimatedMinutes: 15,
    objective: "Handle three everyday exchanges, ask for clarification and assess your next practice priorities.",
    sections: [
      {
        heading: "Make a polite request",
        explanation: "Start with a greeting, name what you need, then confirm the details. Use bitte and formal Sie with unfamiliar adults. If you miss a word, ask to hear it again.",
        table: {
          headers: [
            "Situation",
            "What to say",
            "Meaning"
          ],
          rows: [
            [
              "Café",
              "Ich hätte gern einen Tee.",
              "I’d like a tea."
            ],
            [
              "Payment",
              "Die Rechnung, bitte.",
              "The check, please."
            ],
            [
              "Directions",
              "Wo ist der Bahnhof?",
              "Where is the station?"
            ],
            [
              "Route",
              "Gehen Sie geradeaus und dann links.",
              "Go straight and then left."
            ],
            [
              "Appointment",
              "Haben Sie am Montag einen Termin frei?",
              "Do you have an opening on Monday?"
            ],
            [
              "Clarification",
              "Noch einmal, bitte.",
              "Once more, please."
            ]
          ]
        },
        bullets: [
          "In einen Tee, the masculine article marks the object. In am Montag um zehn Uhr, the day comes before the clock time."
        ]
      },
      {
        heading: "Check your A1 skills",
        explanation: "Try each task without looking at the English. Repeat any task that still needs a script. These are practice goals for Goethe A1 preparation, not an exam result.",
        table: {
          headers: [
            "Skill",
            "Try this independently"
          ],
          rows: [
            [
              "Listening",
              "Pick out a time and a price from the dialogue."
            ],
            [
              "Reading",
              "Read Mo.–Fr. 9–17 Uhr and decide if Saturday is possible."
            ],
            [
              "Writing",
              "Write a short message asking for a meeting. Give a reason, day and time."
            ],
            [
              "Speaking",
              "Introduce yourself, spell your name and ask for directions."
            ]
          ]
        },
        bullets: [
          "Mo.–Fr. means Monday through Friday, so Saturday is outside these hours.",
          "For a final roleplay, change the drink, price and appointment time. Ask your partner to repeat one detail."
        ]
      }
    ],
    examples: [
      {
        de: "Ich möchte einen Kaffee, bitte.",
        en: "I’d like a coffee, please."
      },
      {
        de: "Was kostet das zusammen?",
        en: "How much is that altogether?"
      },
      {
        de: "Entschuldigung, wo ist die Post?",
        en: "Excuse me, where is the post office?"
      },
      {
        de: "Biegen Sie rechts ab.",
        en: "Turn right."
      },
      {
        de: "Passt Ihnen Dienstag um zehn Uhr?",
        en: "Does Tuesday at ten work for you?"
      },
      {
        de: "Können Sie das bitte wiederholen?",
        en: "Could you repeat that, please?"
      }
    ],
    dialogue: {
      title: "A quick stop before an appointment",
      lines: [
        {
          speaker: "Gast",
          de: "Guten Morgen! Einen Tee, bitte.",
          en: "Good morning! A tea, please."
        },
        {
          speaker: "Kellnerin",
          de: "Gern. Möchten Sie auch ein Brötchen?",
          en: "Of course. Would you like a bread roll too?"
        },
        {
          speaker: "Gast",
          de: "Nein, danke. Ich habe um halb zehn einen Termin. Was kostet der Tee?",
          en: "No, thanks. I have an appointment at nine thirty. How much is the tea?"
        },
        {
          speaker: "Kellnerin",
          de: "Zwei Euro fünfzig.",
          en: "Two euros fifty."
        },
        {
          speaker: "Gast",
          de: "Hier, bitte. Wo ist die Arztpraxis?",
          en: "Here you are. Where is the doctor’s office?"
        },
        {
          speaker: "Kellnerin",
          de: "Gehen Sie geradeaus und dann rechts.",
          en: "Go straight and then right."
        }
      ]
    },
    commonMistake: {
      wrong: "Ich möchte ein Kaffee.",
      right: "Ich möchte einen Kaffee.",
      why: "Der Kaffee is masculine and the request takes an accusative object."
    },
    checkpoint: [
      {
        prompt: "When is the guest’s appointment?",
        options: [
          "10:30",
          "9:30",
          "9:15",
          "10:00"
        ],
        correctIndex: 1,
        explanation: "Halb zehn is halfway to ten."
      },
      {
        prompt: "What does geradeaus und dann rechts mean?",
        options: [
          "Left, then right",
          "Straight, then left",
          "Straight, then right",
          "Turn around"
        ],
        correctIndex: 2,
        explanation: "Geradeaus means straight ahead and rechts means right."
      },
      {
        prompt: "Book a time. Ich möchte ___ Dienstag ___ zehn Uhr kommen.",
        options: [
          "um / am",
          "im / um",
          "an / im",
          "am / um"
        ],
        correctIndex: 3,
        explanation: "Use am for a weekday and um for clock time."
      }
    ],
    nextPractice: {
      voiceScenario: "roleplay",
      drillTopic: "A1 review"
    }
  }
];
