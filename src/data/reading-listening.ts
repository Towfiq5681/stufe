import type { Passage } from "@/lib/passage";

export const passages: Passage[] = [
  {
    "id": "a1-studio-01",
    "level": "A1",
    "format": "Announcement",
    "title": "Kurz vor Ladenschluss",
    "estimatedMinutes": 4,
    "recommendedMode": "Hören",
    "paragraphs": [
      "Liebe Kundinnen und Kunden, unser Supermarkt schließt heute schon um sieben Uhr. Morgen sind wir wieder ab acht Uhr für Sie da.",
      "An der Kasse bekommen Kinder heute einen Apfel gratis.",
      "Die Bäckerei ist noch zehn Minuten offen. Dort kostet jedes Brot jetzt nur zwei Euro.",
      "Bitte bringen Sie Ihren Einkaufswagen zurück zum Eingang. Vielen Dank und einen schönen Abend!"
    ],
    "englishSummary": "Dear customers, our supermarket closes early today at seven. Tomorrow we’ll be here again from eight.\n\nAt the checkout children get a free apple today.\n\nThe bakery is open for another ten minutes. Every loaf there now costs just two euros.\n\nPlease return your shopping cart to the entrance. Thank you and have a lovely evening!",
    "glossary": [
      {
        "german": "Supermarkt",
        "gender": "der",
        "plural": "Supermärkte",
        "partOfSpeech": "noun",
        "english": "supermarket",
        "exampleDe": "Liebe Kundinnen und Kunden, unser Supermarkt schließt heute schon um sieben Uhr.",
        "exampleEn": "Dear customers, our supermarket closes early today at seven."
      },
      {
        "german": "Kasse",
        "gender": "die",
        "plural": "Kassen",
        "partOfSpeech": "noun",
        "english": "checkout",
        "exampleDe": "An der Kasse bekommen Kinder heute einen Apfel gratis.",
        "exampleEn": "At the checkout children get a free apple today."
      },
      {
        "german": "Apfel",
        "gender": "der",
        "plural": "Äpfel",
        "partOfSpeech": "noun",
        "english": "apple",
        "exampleDe": "An der Kasse bekommen Kinder heute einen Apfel gratis.",
        "exampleEn": "At the checkout children get a free apple today."
      },
      {
        "german": "Bäckerei",
        "gender": "die",
        "plural": "Bäckereien",
        "partOfSpeech": "noun",
        "english": "bakery",
        "exampleDe": "Die Bäckerei ist noch zehn Minuten offen.",
        "exampleEn": "The bakery is open for another ten minutes."
      },
      {
        "german": "Einkaufswagen",
        "gender": "der",
        "plural": "Einkaufswagen",
        "partOfSpeech": "noun",
        "english": "shopping cart",
        "exampleDe": "Bitte bringen Sie Ihren Einkaufswagen zurück zum Eingang.",
        "exampleEn": "Please return your shopping cart to the entrance."
      },
      {
        "german": "gratis",
        "english": "free of charge",
        "partOfSpeech": "adverb",
        "exampleDe": "Die zweite Karte ist gratis.",
        "exampleEn": "The second ticket is free.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Heute schließt der Markt um acht Uhr.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "Seven is closing time today.",
        "proofQuoteDe": "Liebe Kundinnen und Kunden, unser Supermarkt schließt heute schon um sieben Uhr."
      },
      {
        "prompt": "Was bekommen Kinder kostenlos?",
        "options": [
          "Brot",
          "Milch",
          "Einen Apfel"
        ],
        "correctIndex": 2,
        "explanation": "Gratis means free of charge.",
        "proofQuoteDe": "An der Kasse bekommen Kinder heute einen Apfel gratis."
      },
      {
        "prompt": "Ein Brot kostet zwei Euro.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "The offer applies to every loaf.",
        "proofQuoteDe": "Dort kostet jedes Brot jetzt nur zwei Euro."
      },
      {
        "prompt": "Wohin kommt der Wagen?",
        "options": [
          "Zum Parkplatz",
          "Zum Eingang",
          "Zur Kasse"
        ],
        "correctIndex": 1,
        "explanation": "Return the cart to the entrance.",
        "proofQuoteDe": "Bitte bringen Sie Ihren Einkaufswagen zurück zum Eingang."
      }
    ]
  },
  {
    "id": "a1-studio-02",
    "level": "A1",
    "format": "Email",
    "title": "Der Schlüssel für die Wohnung",
    "estimatedMinutes": 4,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "Hallo Eva, ich bin heute bis sechs Uhr bei meiner Mutter. Du kommst ja schon um vier. Ich habe dein Zimmer schon fertig gemacht.",
      "Der Schlüssel liegt bei Frau Klein im zweiten Stock. Bitte klingel zweimal.",
      "Meine Wohnung ist direkt über ihrer Wohnung. Die Tür rechts ist blau, die links ist grün.",
      "Nimm die blaue Tür! Im Kühlschrank steht Saft für dich. Bis später, Mia"
    ],
    "englishSummary": "Hi Eva, I’m at my mother’s until six today. You’re arriving at four. I’ve already prepared your room.\n\nThe key is with Ms. Klein on the second floor. Please ring twice.\n\nMy apartment is directly above hers. The door on the right is blue, the one on the left green.\n\nTake the blue door! There’s juice in the fridge for you. See you later, Mia",
    "glossary": [
      {
        "german": "Schlüssel",
        "gender": "der",
        "plural": "Schlüssel",
        "partOfSpeech": "noun",
        "english": "key",
        "exampleDe": "Der Schlüssel liegt bei Frau Klein im zweiten Stock. Bitte klingel zweimal.",
        "exampleEn": "The key is with Ms. Klein on the second floor. Please ring twice."
      },
      {
        "german": "Mutter",
        "gender": "die",
        "plural": "Mütter",
        "partOfSpeech": "noun",
        "english": "mother",
        "exampleDe": "Hallo Eva, ich bin heute bis sechs Uhr bei meiner Mutter.",
        "exampleEn": "Hi Eva, I’m at my mother’s until six today."
      },
      {
        "german": "Wohnung",
        "gender": "die",
        "plural": "Wohnungen",
        "partOfSpeech": "noun",
        "english": "apartment",
        "exampleDe": "Meine Wohnung ist direkt über ihrer Wohnung.",
        "exampleEn": "My apartment is directly above hers."
      },
      {
        "german": "Tür",
        "gender": "die",
        "plural": "Türen",
        "partOfSpeech": "noun",
        "english": "door",
        "exampleDe": "Die Tür rechts ist blau, die links ist grün.",
        "exampleEn": "The door on the right is blue, the one on the left green."
      },
      {
        "german": "Kühlschrank",
        "gender": "der",
        "plural": "Kühlschränke",
        "partOfSpeech": "noun",
        "english": "refrigerator",
        "exampleDe": "Im Kühlschrank steht Saft für dich.",
        "exampleEn": "There’s juice in the fridge for you."
      },
      {
        "german": "klingeln",
        "english": "to ring the bell",
        "partOfSpeech": "verb",
        "exampleDe": "Bitte klingeln Sie zweimal.",
        "exampleEn": "Please ring twice.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Mia ist um vier zu Hause.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "Mia is away until six.",
        "proofQuoteDe": "Hallo Eva, ich bin heute bis sechs Uhr bei meiner Mutter."
      },
      {
        "prompt": "Wer hat den Schlüssel?",
        "options": [
          "Frau Klein",
          "Eva",
          "Mias Mutter"
        ],
        "correctIndex": 0,
        "explanation": "The neighbor is keeping the key.",
        "proofQuoteDe": "Der Schlüssel liegt bei Frau Klein im zweiten Stock."
      },
      {
        "prompt": "Eva soll zweimal klingeln.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "Zweimal means twice.",
        "proofQuoteDe": "Bitte klingel zweimal."
      },
      {
        "prompt": "Welche Tür ist richtig?",
        "options": [
          "Die grüne",
          "Die weiße",
          "Die blaue"
        ],
        "correctIndex": 2,
        "explanation": "Mia specifies the blue door.",
        "proofQuoteDe": "Nimm die blaue Tür!"
      }
    ]
  },
  {
    "id": "a1-studio-03",
    "level": "A1",
    "format": "Announcement",
    "title": "Eine Nachricht vom Café Rosenrot",
    "estimatedMinutes": 5,
    "recommendedMode": "Hören",
    "paragraphs": [
      "Guten Morgen, Herr Beck! Hier ist Rosa vom Café Rosenrot. Sie haben für Sonntag einen Tisch für fünf Personen bestellt.",
      "Leider ist der Garten am Sonntag geschlossen. Wir haben aber einen schönen Platz am Fenster für Sie.",
      "Das Frühstück beginnt um neun Uhr. Kaffee und Tee sind im Preis dabei.",
      "Bitte rufen Sie uns heute vor fünf Uhr an. Unsere Nummer finden Sie auf der Karte. Danke!"
    ],
    "englishSummary": "Good morning, Mr. Beck! Rosa here from Café Rosenrot. You booked a table for five on Sunday.\n\nUnfortunately the garden is closed on Sunday. But we have a nice spot by the window for you.\n\nBreakfast starts at nine. Coffee and tea are included in the price.\n\nPlease call us before five today. You’ll find our number on the card. Thanks!",
    "glossary": [
      {
        "german": "Tisch",
        "gender": "der",
        "plural": "Tische",
        "partOfSpeech": "noun",
        "english": "table",
        "exampleDe": "Guten Morgen, Herr Beck! Hier ist Rosa vom Café Rosenrot. Sie haben für Sonntag einen Tisch für fünf Personen bestellt.",
        "exampleEn": "Good morning, Mr. Beck! Rosa here from Café Rosenrot. You booked a table for five on Sunday."
      },
      {
        "german": "Garten",
        "gender": "der",
        "plural": "Gärten",
        "partOfSpeech": "noun",
        "english": "garden",
        "exampleDe": "Leider ist der Garten am Sonntag geschlossen.",
        "exampleEn": "Unfortunately the garden is closed on Sunday."
      },
      {
        "german": "Platz",
        "gender": "der",
        "plural": "Plätze",
        "partOfSpeech": "noun",
        "english": "seat",
        "exampleDe": "Wir haben aber einen schönen Platz am Fenster für Sie.",
        "exampleEn": "But we have a nice spot by the window for you."
      },
      {
        "german": "Fenster",
        "gender": "das",
        "plural": "Fenster",
        "partOfSpeech": "noun",
        "english": "window",
        "exampleDe": "Wir haben aber einen schönen Platz am Fenster für Sie.",
        "exampleEn": "But we have a nice spot by the window for you."
      },
      {
        "german": "Preis",
        "gender": "der",
        "plural": "Preise",
        "partOfSpeech": "noun",
        "english": "price",
        "exampleDe": "Kaffee und Tee sind im Preis dabei.",
        "exampleEn": "Coffee and tea are included in the price."
      },
      {
        "german": "anrufen",
        "english": "to call",
        "partOfSpeech": "verb",
        "exampleDe": "Ich rufe dich am Abend an.",
        "exampleEn": "I’ll call you this evening.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Für wie viele Personen ist der Tisch?",
        "options": [
          "Vier",
          "Fünf",
          "Sechs"
        ],
        "correctIndex": 1,
        "explanation": "Fünf Personen gives the party size.",
        "proofQuoteDe": "Sie haben für Sonntag einen Tisch für fünf Personen bestellt."
      },
      {
        "prompt": "Die Gäste können im Garten sitzen.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "The garden will be closed.",
        "proofQuoteDe": "Leider ist der Garten am Sonntag geschlossen."
      },
      {
        "prompt": "Tee kostet nichts extra.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "The price includes tea.",
        "proofQuoteDe": "Kaffee und Tee sind im Preis dabei."
      },
      {
        "prompt": "Wann soll Herr Beck anrufen?",
        "options": [
          "Heute vor fünf",
          "Sonntag um neun",
          "Morgen Abend"
        ],
        "correctIndex": 0,
        "explanation": "The café wants a call today.",
        "proofQuoteDe": "Bitte rufen Sie uns heute vor fünf Uhr an."
      }
    ]
  },
  {
    "id": "a1-studio-04",
    "level": "A1",
    "format": "Announcement",
    "title": "Neue Zeiten in der Praxis",
    "estimatedMinutes": 5,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "Praxis Dr. Wolf, Gartenstraße zwölf. Ab Montag haben wir neue Zeiten für Sie.",
      "Am Dienstag und Donnerstag ist die Praxis von acht bis zwölf Uhr geöffnet. Am Montag und Freitag sind wir von zwei bis sechs Uhr da.",
      "Am Mittwoch bleibt die Praxis zu. Einen Termin bekommen Sie am Telefon.",
      "Bitte bringen Sie Ihre Karte mit. Der Eingang ist neben der Apotheke."
    ],
    "englishSummary": "Dr. Wolf’s practice, 12 Gartenstraße. From Monday our hours are changing.\n\nOn Tuesday and Thursday the practice is open from eight to noon. On Monday and Friday we’re here from two to six.\n\nThe practice stays closed on Wednesday. You can book an appointment by phone.\n\nPlease bring your card. The entrance is next to the pharmacy.",
    "glossary": [
      {
        "german": "Praxis",
        "gender": "die",
        "plural": "Praxen",
        "partOfSpeech": "noun",
        "english": "practice",
        "exampleDe": "Praxis Dr.",
        "exampleEn": "Dr."
      },
      {
        "german": "Termin",
        "gender": "der",
        "plural": "Termine",
        "partOfSpeech": "noun",
        "english": "appointment",
        "exampleDe": "Einen Termin bekommen Sie am Telefon.",
        "exampleEn": "You can book an appointment by phone."
      },
      {
        "german": "Telefon",
        "gender": "das",
        "plural": "Telefone",
        "partOfSpeech": "noun",
        "english": "telephone",
        "exampleDe": "Einen Termin bekommen Sie am Telefon.",
        "exampleEn": "You can book an appointment by phone."
      },
      {
        "german": "Eingang",
        "gender": "der",
        "plural": "Eingänge",
        "partOfSpeech": "noun",
        "english": "entrance",
        "exampleDe": "Der Eingang ist neben der Apotheke.",
        "exampleEn": "The entrance is next to the pharmacy."
      },
      {
        "german": "Apotheke",
        "gender": "die",
        "plural": "Apotheken",
        "partOfSpeech": "noun",
        "english": "pharmacy",
        "exampleDe": "Der Eingang ist neben der Apotheke.",
        "exampleEn": "The entrance is next to the pharmacy."
      },
      {
        "german": "mitbringen",
        "english": "to bring along",
        "partOfSpeech": "verb",
        "exampleDe": "Bitte bring deine Karte mit.",
        "exampleEn": "Please bring your card.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Am Donnerstag ist die Praxis vormittags offen.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "Eight to noon is in the morning.",
        "proofQuoteDe": "Am Dienstag und Donnerstag ist die Praxis von acht bis zwölf Uhr geöffnet."
      },
      {
        "prompt": "Wann kann man am Freitag kommen?",
        "options": [
          "Um neun",
          "Um zwölf",
          "Um vier nachmittags"
        ],
        "correctIndex": 2,
        "explanation": "Four falls between two and six.",
        "proofQuoteDe": "Am Montag und Freitag sind wir von zwei bis sechs Uhr da."
      },
      {
        "prompt": "Am Mittwoch gibt es eine Sprechstunde.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "Zu means closed here.",
        "proofQuoteDe": "Am Mittwoch bleibt die Praxis zu."
      },
      {
        "prompt": "Wo ist der Eingang?",
        "options": [
          "Hinter dem Haus",
          "Neben der Apotheke",
          "Im Garten"
        ],
        "correctIndex": 1,
        "explanation": "Neben means next to.",
        "proofQuoteDe": "Der Eingang ist neben der Apotheke."
      }
    ]
  },
  {
    "id": "a1-studio-05",
    "level": "A1",
    "format": "Announcement",
    "title": "Ein anderes Gleis",
    "estimatedMinutes": 5,
    "recommendedMode": "Hören",
    "paragraphs": [
      "Achtung, eine wichtige Nachricht für alle Reisenden nach Bremen! Der Zug nach Bremen fährt heute von Gleis acht, nicht von Gleis drei.",
      "Bitte gehen Sie durch den Tunnel. Am Ende finden Sie links einen Aufzug.",
      "Der Zug kommt zehn Minuten später. Die Abfahrt ist jetzt um halb elf.",
      "Sie können Ihre Fahrkarte auch am Automaten kaufen. Wir wünschen Ihnen eine gute Fahrt!"
    ],
    "englishSummary": "Attention, an important message for everyone traveling to Bremen! The train to Bremen leaves from platform eight today, not three.\n\nPlease go through the tunnel. At the end you’ll find an elevator on the left.\n\nThe train is ten minutes late. Departure is now at half past ten.\n\nYou can also buy your ticket at the machine. Have a good journey!",
    "glossary": [
      {
        "german": "Nachricht",
        "gender": "die",
        "plural": "Nachrichten",
        "partOfSpeech": "noun",
        "english": "message",
        "exampleDe": "Achtung, eine wichtige Nachricht für alle Reisenden nach Bremen!",
        "exampleEn": "Attention, an important message for everyone traveling to Bremen!"
      },
      {
        "german": "Zug",
        "gender": "der",
        "plural": "Züge",
        "partOfSpeech": "noun",
        "english": "train",
        "exampleDe": "Der Zug nach Bremen fährt heute von Gleis acht, nicht von Gleis drei.",
        "exampleEn": "The train to Bremen leaves from platform eight today, not three."
      },
      {
        "german": "Tunnel",
        "gender": "der",
        "plural": "Tunnel",
        "partOfSpeech": "noun",
        "english": "tunnel",
        "exampleDe": "Bitte gehen Sie durch den Tunnel.",
        "exampleEn": "Please go through the tunnel."
      },
      {
        "german": "Aufzug",
        "gender": "der",
        "plural": "Aufzüge",
        "partOfSpeech": "noun",
        "english": "elevator",
        "exampleDe": "Am Ende finden Sie links einen Aufzug.",
        "exampleEn": "At the end you’ll find an elevator on the left."
      },
      {
        "german": "Fahrkarte",
        "gender": "die",
        "plural": "Fahrkarten",
        "partOfSpeech": "noun",
        "english": "ticket",
        "exampleDe": "Sie können Ihre Fahrkarte auch am Automaten kaufen.",
        "exampleEn": "You can also buy your ticket at the machine."
      },
      {
        "german": "links",
        "english": "on the left",
        "partOfSpeech": "adverb",
        "exampleDe": "Die Post ist links.",
        "exampleEn": "The post office is on the left.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Wo fährt der Zug ab?",
        "options": [
          "Gleis drei",
          "Gleis zehn",
          "Gleis acht"
        ],
        "correctIndex": 2,
        "explanation": "Eight replaces three.",
        "proofQuoteDe": "Der Zug nach Bremen fährt heute von Gleis acht, nicht von Gleis drei."
      },
      {
        "prompt": "Der Aufzug ist rechts.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "Links means on the left.",
        "proofQuoteDe": "Am Ende finden Sie links einen Aufzug."
      },
      {
        "prompt": "Wann fährt der Zug jetzt?",
        "options": [
          "10:30 Uhr",
          "11:30 Uhr",
          "10:10 Uhr"
        ],
        "correctIndex": 0,
        "explanation": "Halb elf is half an hour before eleven.",
        "proofQuoteDe": "Die Abfahrt ist jetzt um halb elf."
      },
      {
        "prompt": "Es gibt Fahrkarten am Automaten.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "The machine sells tickets.",
        "proofQuoteDe": "Sie können Ihre Fahrkarte auch am Automaten kaufen."
      }
    ]
  },
  {
    "id": "a1-studio-06",
    "level": "A1",
    "format": "Email",
    "title": "Meine erste Woche in Mainz",
    "estimatedMinutes": 5,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "Lieber Jan, seit Montag wohne ich in Mainz. Mein Zimmer ist klein, aber sehr hell.",
      "Jeden Morgen fahre ich mit dem Fahrrad zur Schule. Der Weg dauert nur zehn Minuten.",
      "In der Pause spiele ich mit Ali und Ben Fußball. Beide wohnen auch in meiner Straße.",
      "Am Samstag machen wir ein Picknick am Fluss. Hast du Zeit? Bring bitte deine Gitarre mit! Liebe Grüße, Tom"
    ],
    "englishSummary": "Dear Jan, I’ve lived in Mainz since Monday. My room is small but very bright.\n\nEvery morning I cycle to school. The journey takes only ten minutes.\n\nAt break I play soccer with Ali and Ben. Both live on my street too.\n\nOn Saturday we’re having a picnic by the river. Are you free? Please bring your guitar! Best wishes, Tom",
    "glossary": [
      {
        "german": "Zimmer",
        "gender": "das",
        "plural": "Zimmer",
        "partOfSpeech": "noun",
        "english": "room",
        "exampleDe": "Mein Zimmer ist klein, aber sehr hell.",
        "exampleEn": "My room is small but very bright."
      },
      {
        "german": "Fahrrad",
        "gender": "das",
        "plural": "Fahrräder",
        "partOfSpeech": "noun",
        "english": "bicycle",
        "exampleDe": "Jeden Morgen fahre ich mit dem Fahrrad zur Schule.",
        "exampleEn": "Every morning I cycle to school."
      },
      {
        "german": "Pause",
        "gender": "die",
        "plural": "Pausen",
        "partOfSpeech": "noun",
        "english": "break",
        "exampleDe": "In der Pause spiele ich mit Ali und Ben Fußball.",
        "exampleEn": "At break I play soccer with Ali and Ben."
      },
      {
        "german": "Fluss",
        "gender": "der",
        "plural": "Flüsse",
        "partOfSpeech": "noun",
        "english": "river",
        "exampleDe": "Am Samstag machen wir ein Picknick am Fluss.",
        "exampleEn": "On Saturday we’re having a picnic by the river."
      },
      {
        "german": "Gitarre",
        "gender": "die",
        "plural": "Gitarren",
        "partOfSpeech": "noun",
        "english": "guitar",
        "exampleDe": "Bring bitte deine Gitarre mit!",
        "exampleEn": "Please bring your guitar!"
      },
      {
        "german": "hell",
        "english": "bright",
        "partOfSpeech": "adj",
        "exampleDe": "Meine Küche ist sehr hell.",
        "exampleEn": "My kitchen is very bright.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Toms Zimmer ist dunkel.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "Hell means bright.",
        "proofQuoteDe": "Mein Zimmer ist klein, aber sehr hell."
      },
      {
        "prompt": "Wie kommt Tom zur Schule?",
        "options": [
          "Zu Fuß",
          "Mit dem Rad",
          "Mit dem Bus"
        ],
        "correctIndex": 1,
        "explanation": "Fahrrad means bicycle.",
        "proofQuoteDe": "Jeden Morgen fahre ich mit dem Fahrrad zur Schule."
      },
      {
        "prompt": "Ali und Ben wohnen in Toms Straße.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "Beide refers to both friends.",
        "proofQuoteDe": "Beide wohnen auch in meiner Straße."
      },
      {
        "prompt": "Was soll Jan mitbringen?",
        "options": [
          "Einen Ball",
          "Brot",
          "Eine Gitarre"
        ],
        "correctIndex": 2,
        "explanation": "Tom asks for a musical instrument.",
        "proofQuoteDe": "Bring bitte deine Gitarre mit!"
      }
    ]
  },
  {
    "id": "a2-studio-01",
    "level": "A2",
    "format": "Dialogue",
    "title": "Ein neuer Zahnarzttermin",
    "estimatedMinutes": 5,
    "recommendedMode": "Hören",
    "paragraphs": [
      {
        "speaker": "Praxis",
        "text": "Zahnarztpraxis Brandt, guten Morgen. Sie sprechen mit Frau Lenz. Was kann ich für Sie tun?"
      },
      {
        "speaker": "Nils",
        "text": "Hier ist Nils Hahn. Ich habe am Donnerstag um zehn Uhr einen Termin zur Kontrolle. Leider muss ich an diesem Vormittag meine Tochter vom Bahnhof abholen."
      },
      {
        "speaker": "Praxis",
        "text": "Am selben Tag ist um vier Uhr noch etwas frei. Passt Ihnen das besser?"
      },
      {
        "speaker": "Nils",
        "text": "Ab drei arbeite ich in der Küche eines Hotels. Haben Sie vielleicht nächste Woche einen frühen Termin?"
      },
      {
        "speaker": "Praxis",
        "text": "Am Dienstag können Sie gleich um acht kommen. Die Untersuchung dauert ungefähr eine halbe Stunde."
      },
      {
        "speaker": "Nils",
        "text": "Gut, dann nehme ich den Dienstag. Können Sie mir auch eine Bestätigung per Mail schicken?"
      },
      {
        "speaker": "Praxis",
        "text": "Natürlich, die bekommen Sie noch heute. Bitte denken Sie auch an Ihre Versichertenkarte."
      }
    ],
    "englishSummary": "Praxis: Brandt dental practice, good morning. This is Ms. Lenz. How can I help?\n\nNils: This is Nils Hahn. I have a checkup on Thursday at ten. Unfortunately I have to pick my daughter up from the station that morning.\n\nPraxis: There’s an opening at four that same day. Would that work better?\n\nNils: From three I work in a hotel kitchen. Do you have an early appointment next week?\n\nPraxis: You can come at eight sharp on Tuesday. The examination takes about half an hour.\n\nNils: Great, I’ll take Tuesday. Could you also email me confirmation?\n\nPraxis: Of course, you’ll get it today. Please remember your insurance card too.",
    "glossary": [
      {
        "german": "Kontrolle",
        "gender": "die",
        "plural": "Kontrollen",
        "partOfSpeech": "noun",
        "english": "checkup",
        "exampleDe": "Ich habe am Donnerstag um zehn Uhr einen Termin zur Kontrolle.",
        "exampleEn": "I have a checkup on Thursday at ten."
      },
      {
        "german": "Tochter",
        "gender": "die",
        "plural": "Töchter",
        "partOfSpeech": "noun",
        "english": "daughter",
        "exampleDe": "Leider muss ich an diesem Vormittag meine Tochter vom Bahnhof abholen.",
        "exampleEn": "Unfortunately I have to pick my daughter up from the station that morning."
      },
      {
        "german": "Bahnhof",
        "gender": "der",
        "plural": "Bahnhöfe",
        "partOfSpeech": "noun",
        "english": "train station",
        "exampleDe": "Leider muss ich an diesem Vormittag meine Tochter vom Bahnhof abholen.",
        "exampleEn": "Unfortunately I have to pick my daughter up from the station that morning."
      },
      {
        "german": "Untersuchung",
        "gender": "die",
        "plural": "Untersuchungen",
        "partOfSpeech": "noun",
        "english": "examination",
        "exampleDe": "Die Untersuchung dauert ungefähr eine halbe Stunde.",
        "exampleEn": "The examination takes about half an hour."
      },
      {
        "german": "Bestätigung",
        "gender": "die",
        "plural": "Bestätigungen",
        "partOfSpeech": "noun",
        "english": "confirmation",
        "exampleDe": "Können Sie mir auch eine Bestätigung per Mail schicken?",
        "exampleEn": "Could you also email me confirmation?"
      },
      {
        "german": "abholen",
        "english": "to pick up",
        "partOfSpeech": "verb",
        "exampleDe": "Wir holen Max vom Bahnhof ab.",
        "exampleEn": "We’re picking Max up at the station.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Warum möchte Nils den Termin ändern?",
        "options": [
          "Er ist krank.",
          "Er holt jemanden ab.",
          "Er verreist."
        ],
        "correctIndex": 1,
        "explanation": "He has to meet his daughter.",
        "proofQuoteDe": "Leider muss ich an diesem Vormittag meine Tochter vom Bahnhof abholen."
      },
      {
        "prompt": "Nils hat am Nachmittag frei.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "His shift begins at three.",
        "proofQuoteDe": "Ab drei arbeite ich in der Küche eines Hotels."
      },
      {
        "prompt": "Wann ist der neue Termin?",
        "options": [
          "Dienstag um acht",
          "Donnerstag um vier",
          "Dienstag um zehn"
        ],
        "correctIndex": 0,
        "explanation": "The early Tuesday slot is offered and accepted.",
        "proofQuoteDe": "Am Dienstag können Sie gleich um acht kommen."
      },
      {
        "prompt": "Die Praxis schickt die Bestätigung heute.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "Noch heute promises delivery today.",
        "proofQuoteDe": "Natürlich, die bekommen Sie noch heute."
      }
    ]
  },
  {
    "id": "a2-studio-02",
    "level": "A2",
    "format": "Article",
    "title": "Mit leichtem Gepäck an die Ostsee",
    "estimatedMinutes": 5,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "Am Freitag nach der Arbeit bin ich mit meiner Schwester nach Lübeck gefahren. Wir wollten eigentlich am Meer zelten, aber für die Nacht war ein Gewitter gemeldet. Deshalb haben wir ein kleines Zimmer in der Altstadt gebucht.",
      "Am Samstag war der Himmel wieder blau. Wir haben uns am Bahnhof zwei Räder geliehen und sind bis zum Strand gefahren. In meinem Rucksack waren nur ein Handtuch und eine Flasche Wasser.",
      "Zum Baden war das Wasser noch zu kalt. Dafür haben wir am Hafen frischen Fisch gegessen und lange in der Sonne gesessen. Der kleine Markt direkt am Wasser hat uns besonders gefallen.",
      "Am Sonntag haben wir vor der Rückfahrt noch das Holstentor fotografiert. Beim nächsten Mal bleiben wir länger!"
    ],
    "englishSummary": "After work on Friday I traveled to Lübeck with my sister. We wanted to camp by the sea, but a thunderstorm was forecast overnight. So we booked a little room in the old town.\n\nOn Saturday the sky was blue again. We rented two bikes at the station and rode to the beach. My backpack held only a towel and a bottle of water.\n\nThe water was still too cold for swimming. Instead we ate fresh fish at the harbor and sat in the sun for ages. We particularly liked the little market right by the water.\n\nOn Sunday we photographed the Holsten Gate before heading back. Next time we’ll stay longer!",
    "glossary": [
      {
        "german": "Gewitter",
        "gender": "das",
        "plural": "Gewitter",
        "partOfSpeech": "noun",
        "english": "thunderstorm",
        "exampleDe": "Wir wollten eigentlich am Meer zelten, aber für die Nacht war ein Gewitter gemeldet.",
        "exampleEn": "We wanted to camp by the sea, but a thunderstorm was forecast overnight."
      },
      {
        "german": "Altstadt",
        "gender": "die",
        "plural": "Altstädte",
        "partOfSpeech": "noun",
        "english": "old town",
        "exampleDe": "Deshalb haben wir ein kleines Zimmer in der Altstadt gebucht.",
        "exampleEn": "So we booked a little room in the old town."
      },
      {
        "german": "Strand",
        "gender": "der",
        "plural": "Strände",
        "partOfSpeech": "noun",
        "english": "beach",
        "exampleDe": "Wir haben uns am Bahnhof zwei Räder geliehen und sind bis zum Strand gefahren.",
        "exampleEn": "We rented two bikes at the station and rode to the beach."
      },
      {
        "german": "Handtuch",
        "gender": "das",
        "plural": "Handtücher",
        "partOfSpeech": "noun",
        "english": "towel",
        "exampleDe": "In meinem Rucksack waren nur ein Handtuch und eine Flasche Wasser.",
        "exampleEn": "My backpack held only a towel and a bottle of water."
      },
      {
        "german": "Hafen",
        "gender": "der",
        "plural": "Häfen",
        "partOfSpeech": "noun",
        "english": "harbor",
        "exampleDe": "Dafür haben wir am Hafen frischen Fisch gegessen und lange in der Sonne gesessen.",
        "exampleEn": "Instead we ate fresh fish at the harbor and sat in the sun for ages."
      },
      {
        "german": "zelten",
        "english": "to camp",
        "partOfSpeech": "verb",
        "exampleDe": "Darf man hier zelten?",
        "exampleEn": "Is camping allowed here?",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Warum haben die beiden nicht gezeltet?",
        "options": [
          "Das Zelt war kaputt.",
          "Der Platz war voll.",
          "Es sollte ein Gewitter geben."
        ],
        "correctIndex": 2,
        "explanation": "A storm was forecast.",
        "proofQuoteDe": "Wir wollten eigentlich am Meer zelten, aber für die Nacht war ein Gewitter gemeldet."
      },
      {
        "prompt": "Die Räder waren gemietet.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "Geliehen indicates borrowed or rented bikes.",
        "proofQuoteDe": "Wir haben uns am Bahnhof zwei Räder geliehen und sind bis zum Strand gefahren."
      },
      {
        "prompt": "Die beiden sind im Meer geschwommen.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "The water was too cold to swim.",
        "proofQuoteDe": "Zum Baden war das Wasser noch zu kalt."
      },
      {
        "prompt": "Was haben sie am Sonntag gemacht?",
        "options": [
          "Fisch gekauft",
          "Ein Foto gemacht",
          "Ein Zelt aufgebaut"
        ],
        "correctIndex": 1,
        "explanation": "They took a photo before leaving.",
        "proofQuoteDe": "Am Sonntag haben wir vor der Rückfahrt noch das Holstentor fotografiert."
      }
    ]
  },
  {
    "id": "a2-studio-03",
    "level": "A2",
    "format": "Announcement",
    "title": "Zimmer frei in unserer WG",
    "estimatedMinutes": 5,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "Ab dem ersten Mai suchen wir eine dritte Person für unsere WG in Bonn. Das Zimmer hat sechzehn Quadratmeter und geht zum ruhigen Hof. Ein Schrank und ein Bett bleiben kostenlos im Zimmer.",
      "Die Miete beträgt monatlich vierhundert Euro inklusive Heizung. Für Strom und Internet kommen zusammen noch dreißig Euro dazu. Eine Kaution von achthundert Euro ist beim Einzug fällig.",
      "Wir kochen oft zusammen, aber jeder hat auch Zeit für sich. Auf dem Balkon darf man rauchen, in der Wohnung nicht. Einmal in der Woche putzen wir gemeinsam die Küche und das Bad.",
      "Schreib uns bitte kurz, wer du bist und was du machst. Am Sonntag zeigen wir das Zimmer zwischen elf und zwei Uhr."
    ],
    "englishSummary": "From May first we’re looking for a third person for our shared apartment in Bonn. The room is sixteen square meters and faces the quiet courtyard. A wardrobe and a bed stay free of charge.\n\nMonthly rent is four hundred euros including heating. Electricity and internet cost another thirty euros combined. A deposit of eight hundred euros is due when you move in.\n\nWe often cook together, but everyone has time to themselves. Smoking is allowed on the balcony but not inside. Once a week we clean the kitchen and bathroom together.\n\nPlease tell us briefly who you are and what you do. On Sunday we’re showing the room between eleven and two.",
    "glossary": [
      {
        "german": "Hof",
        "gender": "der",
        "plural": "Höfe",
        "partOfSpeech": "noun",
        "english": "courtyard",
        "exampleDe": "Das Zimmer hat sechzehn Quadratmeter und geht zum ruhigen Hof.",
        "exampleEn": "The room is sixteen square meters and faces the quiet courtyard."
      },
      {
        "german": "Schrank",
        "gender": "der",
        "plural": "Schränke",
        "partOfSpeech": "noun",
        "english": "wardrobe",
        "exampleDe": "Ein Schrank und ein Bett bleiben kostenlos im Zimmer.",
        "exampleEn": "A wardrobe and a bed stay free of charge."
      },
      {
        "german": "Miete",
        "gender": "die",
        "plural": "Mieten",
        "partOfSpeech": "noun",
        "english": "rent",
        "exampleDe": "Die Miete beträgt monatlich vierhundert Euro inklusive Heizung.",
        "exampleEn": "Monthly rent is four hundred euros including heating."
      },
      {
        "german": "Kaution",
        "gender": "die",
        "plural": "Kautionen",
        "partOfSpeech": "noun",
        "english": "security deposit",
        "exampleDe": "Eine Kaution von achthundert Euro ist beim Einzug fällig.",
        "exampleEn": "A deposit of eight hundred euros is due when you move in."
      },
      {
        "german": "Balkon",
        "gender": "der",
        "plural": "Balkone",
        "partOfSpeech": "noun",
        "english": "balcony",
        "exampleDe": "Auf dem Balkon darf man rauchen, in der Wohnung nicht.",
        "exampleEn": "Smoking is allowed on the balcony but not inside."
      },
      {
        "german": "fällig",
        "english": "due",
        "partOfSpeech": "adj",
        "exampleDe": "Die erste Rate ist morgen fällig.",
        "exampleEn": "The first installment is due tomorrow.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Für die Möbel zahlt man nichts extra.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "Kostenlos means free.",
        "proofQuoteDe": "Ein Schrank und ein Bett bleiben kostenlos im Zimmer."
      },
      {
        "prompt": "Was kostet zusätzlich Geld?",
        "options": [
          "Die Heizung",
          "Das Internet",
          "Das Bett"
        ],
        "correctIndex": 1,
        "explanation": "Electricity and internet cost extra.",
        "proofQuoteDe": "Für Strom und Internet kommen zusammen noch dreißig Euro dazu."
      },
      {
        "prompt": "In der Küche darf man rauchen.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "Smoking is only allowed outside on the balcony.",
        "proofQuoteDe": "Auf dem Balkon darf man rauchen, in der Wohnung nicht."
      },
      {
        "prompt": "Wann kann man das Zimmer ansehen?",
        "options": [
          "Sonntagmittag",
          "Sonntagabend",
          "Samstagmorgen"
        ],
        "correctIndex": 0,
        "explanation": "Noon falls within the viewing hours.",
        "proofQuoteDe": "Am Sonntag zeigen wir das Zimmer zwischen elf und zwei Uhr."
      }
    ]
  },
  {
    "id": "a2-studio-04",
    "level": "A2",
    "format": "Dialogue",
    "title": "Die falsche Lieferung",
    "estimatedMinutes": 5,
    "recommendedMode": "Hören",
    "paragraphs": [
      {
        "speaker": "Service",
        "text": "Willkommen beim Kundenservice von Küchenwelt. Mein Name ist Toni Lang. Haben Sie Ihre Bestellnummer zur Hand?"
      },
      {
        "speaker": "Kundin",
        "text": "Ja, sie lautet sieben fünf drei neun. Gestern ist mein Paket angekommen. Ich habe eine rote Kaffeemaschine bestellt, aber im Karton war eine schwarze."
      },
      {
        "speaker": "Service",
        "text": "Das tut mir leid. Wir schicken Ihnen morgen die richtige Maschine. Sie müssen dafür keine neue Bestellung aufgeben."
      },
      {
        "speaker": "Kundin",
        "text": "Muss ich mit dem schweren Paket selbst zur Post gehen? Ich habe im Moment kein Auto und der Weg ist ziemlich weit."
      },
      {
        "speaker": "Service",
        "text": "Nein, unser Fahrer holt das Paket am Freitag bei Ihnen ab. Bitte kleben Sie den Rücksendeschein auf den Karton."
      },
      {
        "speaker": "Kundin",
        "text": "Prima, dann stelle ich alles gleich neben die Tür. Vielen Dank für Ihre Hilfe!"
      }
    ],
    "englishSummary": "Service: Welcome to Küchenwelt customer service. My name is Toni Lang. Do you have your order number handy?\n\nKundin: Yes, it’s seven five three nine. My package arrived yesterday. I ordered a red coffee maker but the box contained a black one.\n\nService: I’m sorry. We’ll send the right machine tomorrow. You don’t need to place a new order.\n\nKundin: Do I have to take the heavy parcel to the post office myself? I don’t have a car right now and it’s quite far.\n\nService: No, our driver will collect it from your home on Friday. Please stick the return label on the box.\n\nKundin: Great, I’ll put everything by the door now. Thanks for your help!",
    "glossary": [
      {
        "german": "Bestellnummer",
        "gender": "die",
        "plural": "Bestellnummern",
        "partOfSpeech": "noun",
        "english": "order number",
        "exampleDe": "Haben Sie Ihre Bestellnummer zur Hand?",
        "exampleEn": "Do you have your order number handy?"
      },
      {
        "german": "Paket",
        "gender": "das",
        "plural": "Pakete",
        "partOfSpeech": "noun",
        "english": "parcel",
        "exampleDe": "Gestern ist mein Paket angekommen.",
        "exampleEn": "My package arrived yesterday."
      },
      {
        "german": "Kaffeemaschine",
        "gender": "die",
        "plural": "Kaffeemaschinen",
        "partOfSpeech": "noun",
        "english": "coffee maker",
        "exampleDe": "Ich habe eine rote Kaffeemaschine bestellt, aber im Karton war eine schwarze.",
        "exampleEn": "I ordered a red coffee maker but the box contained a black one."
      },
      {
        "german": "Karton",
        "gender": "der",
        "plural": "Kartons",
        "partOfSpeech": "noun",
        "english": "box",
        "exampleDe": "Ich habe eine rote Kaffeemaschine bestellt, aber im Karton war eine schwarze.",
        "exampleEn": "I ordered a red coffee maker but the box contained a black one."
      },
      {
        "german": "Rücksendeschein",
        "gender": "der",
        "plural": "Rücksendescheine",
        "partOfSpeech": "noun",
        "english": "return label",
        "exampleDe": "Bitte kleben Sie den Rücksendeschein auf den Karton.",
        "exampleEn": "Please stick the return label on the box."
      },
      {
        "german": "bestellen",
        "english": "to order",
        "partOfSpeech": "verb",
        "exampleDe": "Wir bestellen die Maschine online.",
        "exampleEn": "We order the machine online.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Was stimmt nicht?",
        "options": [
          "Die Farbe",
          "Die Größe",
          "Die Adresse"
        ],
        "correctIndex": 0,
        "explanation": "The machine is black instead of red.",
        "proofQuoteDe": "Ich habe eine rote Kaffeemaschine bestellt, aber im Karton war eine schwarze."
      },
      {
        "prompt": "Die Kundin muss noch einmal bestellen.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "The service handles the replacement.",
        "proofQuoteDe": "Sie müssen dafür keine neue Bestellung aufgeben."
      },
      {
        "prompt": "Wer holt die Ware?",
        "options": [
          "Die Nachbarin",
          "Die Kundin",
          "Ein Fahrer"
        ],
        "correctIndex": 2,
        "explanation": "The company sends a driver.",
        "proofQuoteDe": "Nein, unser Fahrer holt das Paket am Freitag bei Ihnen ab."
      },
      {
        "prompt": "Die Kundin soll einen Schein aufkleben.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "The return label goes on the box.",
        "proofQuoteDe": "Bitte kleben Sie den Rücksendeschein auf den Karton."
      }
    ]
  },
  {
    "id": "a2-studio-05",
    "level": "A2",
    "format": "Announcement",
    "title": "Im alten Druckhaus",
    "estimatedMinutes": 5,
    "recommendedMode": "Hören",
    "paragraphs": [
      "Willkommen im Stadtmuseum! Sie stehen jetzt in der alten Druckerei. Hier hat die Familie Winter über hundert Jahre lang Bücher und Zeitungen für unsere Stadt gedruckt.",
      "Schauen Sie zuerst auf den großen Tisch vor dem Fenster. In jeder kleinen Schublade liegt ein anderer Buchstabe aus Metall. Für eine einzige Seite brauchte man damals oft mehrere Stunden.",
      "Die schwarze Maschine in der Mitte funktioniert noch heute. Jeden Samstag um drei zeigt Ihnen ein Mitarbeiter, wie man damit eine Postkarte druckt. Die Karte dürfen Sie als Geschenk mitnehmen. Für Kinder gibt es außerdem einen Kurs in den Ferien.",
      "Gehen Sie nun durch die schmale Tür links. Im nächsten Raum hören Sie die Geschichte der ersten Fotografin unserer Stadt."
    ],
    "englishSummary": "Welcome to the city museum! You’re in the old print shop. For over a hundred years the Winter family printed books and newspapers here for our city.\n\nFirst look at the large table by the window. Each small drawer holds a different metal letter. Back then a single page often took several hours.\n\nThe black machine in the middle still works. Every Saturday at three an employee shows you how to print a postcard with it. You may keep the card as a gift. There’s also a course for children during school holidays.\n\nNow go through the narrow door on the left. In the next room you’ll hear the story of our city’s first female photographer.",
    "glossary": [
      {
        "german": "Druckerei",
        "gender": "die",
        "plural": "Druckereien",
        "partOfSpeech": "noun",
        "english": "print shop",
        "exampleDe": "Sie stehen jetzt in der alten Druckerei.",
        "exampleEn": "You’re in the old print shop."
      },
      {
        "german": "Schublade",
        "gender": "die",
        "plural": "Schubladen",
        "partOfSpeech": "noun",
        "english": "drawer",
        "exampleDe": "In jeder kleinen Schublade liegt ein anderer Buchstabe aus Metall.",
        "exampleEn": "Each small drawer holds a different metal letter."
      },
      {
        "german": "Seite",
        "gender": "die",
        "plural": "Seiten",
        "partOfSpeech": "noun",
        "english": "page",
        "exampleDe": "Für eine einzige Seite brauchte man damals oft mehrere Stunden.",
        "exampleEn": "Back then a single page often took several hours."
      },
      {
        "german": "Postkarte",
        "gender": "die",
        "plural": "Postkarten",
        "partOfSpeech": "noun",
        "english": "postcard",
        "exampleDe": "Jeden Samstag um drei zeigt Ihnen ein Mitarbeiter, wie man damit eine Postkarte druckt.",
        "exampleEn": "Every Saturday at three an employee shows you how to print a postcard with it."
      },
      {
        "german": "Geschenk",
        "gender": "das",
        "plural": "Geschenke",
        "partOfSpeech": "noun",
        "english": "gift",
        "exampleDe": "Die Karte dürfen Sie als Geschenk mitnehmen.",
        "exampleEn": "You may keep the card as a gift."
      },
      {
        "german": "drucken",
        "english": "to print",
        "partOfSpeech": "verb",
        "exampleDe": "Die Kinder drucken ihre eigenen Karten.",
        "exampleEn": "The children print their own cards.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Woraus sind die Buchstaben?",
        "options": [
          "Holz",
          "Metall",
          "Papier"
        ],
        "correctIndex": 1,
        "explanation": "The letters are made of metal.",
        "proofQuoteDe": "In jeder kleinen Schublade liegt ein anderer Buchstabe aus Metall."
      },
      {
        "prompt": "Die Maschine ist kaputt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "It still works.",
        "proofQuoteDe": "Die schwarze Maschine in der Mitte funktioniert noch heute."
      },
      {
        "prompt": "Wann gibt es eine Vorführung?",
        "options": [
          "Täglich",
          "Sonntag",
          "Samstag"
        ],
        "correctIndex": 2,
        "explanation": "The demonstration takes place every Saturday.",
        "proofQuoteDe": "Jeden Samstag um drei zeigt Ihnen ein Mitarbeiter, wie man damit eine Postkarte druckt."
      },
      {
        "prompt": "Es geht links weiter.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "The guide directs visitors to the left.",
        "proofQuoteDe": "Gehen Sie nun durch die schmale Tür links."
      }
    ]
  },
  {
    "id": "a2-studio-06",
    "level": "A2",
    "format": "Email",
    "title": "Eine Feier am Kanal",
    "estimatedMinutes": 5,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "Liebe Paula, dieses Jahr möchte ich meinen Geburtstag draußen feiern. Wir treffen uns am Samstag ab vier Uhr auf der Wiese am Kanal. Bring gern deinen Bruder mit, er kennt ja schon fast alle Gäste.",
      "Nimm vom Bahnhof den Bus bis zur Haltestelle Markt. Geh dann über die Brücke und gleich danach nach rechts. Nach hundert Metern siehst du einen großen Baum mit bunten Luftballons.",
      "Ich kümmere mich um Getränke und Kuchen. Kannst du deinen tollen Salat mitbringen? Teller haben wir schon genug. Wenn du möchtest, können wir nach dem Essen zusammen am Wasser spazieren gehen.",
      "Bei Regen feiern wir in meiner Wohnung. Ich schreibe dir am Samstagmorgen noch eine Nachricht. Bis bald, Emma"
    ],
    "englishSummary": "Dear Paula, this year I’d like to celebrate my birthday outdoors. We’re meeting on Saturday from four on the lawn by the canal. Feel free to bring your brother, he knows almost everyone already.\n\nTake the bus from the station to the Market stop. Cross the bridge and turn right immediately afterward. After a hundred meters you’ll see a large tree with colorful balloons.\n\nI’ll take care of drinks and cake. Can you bring your wonderful salad? We already have enough plates. If you like, we can walk by the water together after we eat.\n\nIf it rains we’ll celebrate at my apartment. I’ll send you a message on Saturday morning. See you soon, Emma",
    "glossary": [
      {
        "german": "Geburtstag",
        "gender": "der",
        "plural": "Geburtstage",
        "partOfSpeech": "noun",
        "english": "birthday",
        "exampleDe": "Liebe Paula, dieses Jahr möchte ich meinen Geburtstag draußen feiern.",
        "exampleEn": "Dear Paula, this year I’d like to celebrate my birthday outdoors."
      },
      {
        "german": "Wiese",
        "gender": "die",
        "plural": "Wiesen",
        "partOfSpeech": "noun",
        "english": "meadow",
        "exampleDe": "Wir treffen uns am Samstag ab vier Uhr auf der Wiese am Kanal.",
        "exampleEn": "We’re meeting on Saturday from four on the lawn by the canal."
      },
      {
        "german": "Kanal",
        "gender": "der",
        "plural": "Kanäle",
        "partOfSpeech": "noun",
        "english": "canal",
        "exampleDe": "Wir treffen uns am Samstag ab vier Uhr auf der Wiese am Kanal.",
        "exampleEn": "We’re meeting on Saturday from four on the lawn by the canal."
      },
      {
        "german": "Haltestelle",
        "gender": "die",
        "plural": "Haltestellen",
        "partOfSpeech": "noun",
        "english": "stop",
        "exampleDe": "Nimm vom Bahnhof den Bus bis zur Haltestelle Markt.",
        "exampleEn": "Take the bus from the station to the Market stop."
      },
      {
        "german": "Brücke",
        "gender": "die",
        "plural": "Brücken",
        "partOfSpeech": "noun",
        "english": "bridge",
        "exampleDe": "Geh dann über die Brücke und gleich danach nach rechts.",
        "exampleEn": "Cross the bridge and turn right immediately afterward."
      },
      {
        "german": "sich kümmern um",
        "english": "to take care of",
        "partOfSpeech": "verb",
        "exampleDe": "Ich kümmere mich um die Musik.",
        "exampleEn": "I’ll take care of the music.",
        "gender": null,
        "caseHint": "+ Akk."
      }
    ],
    "questions": [
      {
        "prompt": "Paulas Bruder ist auch eingeladen.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "Emma invites him along.",
        "proofQuoteDe": "Bring gern deinen Bruder mit, er kennt ja schon fast alle Gäste."
      },
      {
        "prompt": "Wohin geht Paula nach der Brücke?",
        "options": [
          "Geradeaus",
          "Nach rechts",
          "Nach links"
        ],
        "correctIndex": 1,
        "explanation": "The right turn is just after the bridge.",
        "proofQuoteDe": "Geh dann über die Brücke und gleich danach nach rechts."
      },
      {
        "prompt": "Was soll Paula mitbringen?",
        "options": [
          "Salat",
          "Teller",
          "Getränke"
        ],
        "correctIndex": 0,
        "explanation": "Emma asks for salad.",
        "proofQuoteDe": "Kannst du deinen tollen Salat mitbringen?"
      },
      {
        "prompt": "Bei Regen fällt die Feier aus.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "The venue changes if it rains.",
        "proofQuoteDe": "Bei Regen feiern wir in meiner Wohnung."
      }
    ]
  },
  {
    "id": "b1-studio-01",
    "level": "B1",
    "format": "Article",
    "title": "Der letzte Bus fährt später",
    "estimatedMinutes": 6,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "Wer in Lindenau nach einem Kinobesuch den letzten Bus verpasst, muss bisher fast vier Kilometer zu Fuß gehen. Ab September testet die Stadt deshalb einen neuen Abendfahrplan. Auf der Linie sechs fahren die Busse freitags und samstags bis ein Uhr nachts im Abstand von dreißig Minuten.",
      "Den Vorschlag hatten ursprünglich mehrere Auszubildende gemacht, die in Restaurants am Marktplatz arbeiten. Ihre Schicht endet häufig erst um Mitternacht. Bei einer öffentlichen Sitzung berichteten sie, dass ein großer Teil ihres Lohns für Taxifahrten verloren gehe. Auch der örtliche Sportverein unterstützt den Plan, weil viele Mitglieder nach dem Training bisher auf ein Auto angewiesen sind.",
      "Für die zusätzlichen Fahrten gilt der normale Tarif. Allerdings hält der Nachtbus aus Rücksicht auf die Anwohner nicht direkt vor der Schule. Stattdessen wird an der Ecke zur Post eine beleuchtete Haltestelle eingerichtet. Von dort führt ein neuer Fußweg zum Wohngebiet.",
      "Ob das Angebot im Winter bestehen bleibt, entscheidet der Stadtrat erst im November. Neben der Zahl der Fahrgäste spielen dabei auch die Erfahrungen des Fahrpersonals eine Rolle. Wer eine Fahrt bewerten möchte, findet ab Freitag einen kurzen Fragebogen in der Stadtbibliothek und auf der Internetseite der Verkehrsbetriebe."
    ],
    "englishSummary": "Anyone in Lindenau who misses the last bus after a movie currently has to walk nearly four kilometers. So the city will test a new evening timetable starting in September. On Fridays and Saturdays buses on route six will run every thirty minutes until one in the morning.\n\nSeveral apprentices working in restaurants on the market square originally proposed the idea. Their shifts often end at midnight. At a public meeting they reported spending much of their wages on taxis. The local sports club also supports the plan because many members have had to rely on a car after training.\n\nNormal fares apply to the extra trips. Out of consideration for residents the night bus won’t stop right outside the school. Instead a well-lit stop will be installed by the post office. A new footpath leads from there to the residential area.\n\nThe council won’t decide until November whether to keep the service in winter. Drivers’ experiences will count alongside passenger numbers. Riders can give feedback from Friday via a short questionnaire at the city library or on the transit company’s website.",
    "glossary": [
      {
        "german": "Kinobesuch",
        "gender": "der",
        "plural": "Kinobesuche",
        "partOfSpeech": "noun",
        "english": "trip to the movies",
        "exampleDe": "Wer in Lindenau nach einem Kinobesuch den letzten Bus verpasst, muss bisher fast vier Kilometer zu Fuß gehen.",
        "exampleEn": "Anyone in Lindenau who misses the last bus after a movie currently has to walk nearly four kilometers."
      },
      {
        "german": "Vorschlag",
        "gender": "der",
        "plural": "Vorschläge",
        "partOfSpeech": "noun",
        "english": "proposal",
        "exampleDe": "Den Vorschlag hatten ursprünglich mehrere Auszubildende gemacht, die in Restaurants am Marktplatz arbeiten.",
        "exampleEn": "Several apprentices working in restaurants on the market square originally proposed the idea."
      },
      {
        "german": "Schicht",
        "gender": "die",
        "plural": "Schichten",
        "partOfSpeech": "noun",
        "english": "shift",
        "exampleDe": "Ihre Schicht endet häufig erst um Mitternacht.",
        "exampleEn": "Their shifts often end at midnight."
      },
      {
        "german": "Tarif",
        "gender": "der",
        "plural": "Tarife",
        "partOfSpeech": "noun",
        "english": "fare",
        "exampleDe": "Für die zusätzlichen Fahrten gilt der normale Tarif.",
        "exampleEn": "Normal fares apply to the extra trips."
      },
      {
        "german": "Fragebogen",
        "gender": "der",
        "plural": "Fragebögen",
        "partOfSpeech": "noun",
        "english": "questionnaire",
        "exampleDe": "Wer eine Fahrt bewerten möchte, findet ab Freitag einen kurzen Fragebogen in der Stadtbibliothek und auf der Internetseite der Verkehrsbetriebe.",
        "exampleEn": "Riders can give feedback from Friday via a short questionnaire at the city library or on the transit company’s website."
      },
      {
        "german": "aus Rücksicht auf",
        "english": "out of consideration for",
        "partOfSpeech": "phrase",
        "exampleDe": "Aus Rücksicht auf die Gäste schließen wir das Fenster.",
        "exampleEn": "We close the window out of consideration for the guests.",
        "gender": null,
        "caseHint": "+ Akk."
      }
    ],
    "questions": [
      {
        "prompt": "Wann gilt der längere Fahrplan?",
        "options": [
          "Jede Nacht",
          "Freitags und samstags",
          "Nur sonntags"
        ],
        "correctIndex": 1,
        "explanation": "The trial covers two nights a week.",
        "proofQuoteDe": "Auf der Linie sechs fahren die Busse freitags und samstags bis ein Uhr nachts im Abstand von dreißig Minuten."
      },
      {
        "prompt": "Der Stadtrat hatte die Idee zuerst.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "Restaurant trainees initiated the proposal.",
        "proofQuoteDe": "Den Vorschlag hatten ursprünglich mehrere Auszubildende gemacht, die in Restaurants am Marktplatz arbeiten."
      },
      {
        "prompt": "Fahrgäste zahlen keinen Nachtzuschlag.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "Normal fares still apply.",
        "proofQuoteDe": "Für die zusätzlichen Fahrten gilt der normale Tarif."
      },
      {
        "prompt": "Was zählt außer der Nachfrage?",
        "options": [
          "Die Zahl der Schulen",
          "Das Wetter",
          "Die Meinung der Fahrer"
        ],
        "correctIndex": 2,
        "explanation": "The staff’s experience also matters.",
        "proofQuoteDe": "Neben der Zahl der Fahrgäste spielen dabei auch die Erfahrungen des Fahrpersonals eine Rolle."
      }
    ]
  },
  {
    "id": "b1-studio-02",
    "level": "B1",
    "format": "Interview",
    "title": "Wenn die Küche zum Büro wird",
    "estimatedMinutes": 7,
    "recommendedMode": "Hören",
    "paragraphs": [
      {
        "speaker": "Mara",
        "text": "Willkommen beim Morgenradio. Heute sprechen wir mit dem Grafiker Daniel Jung, der seit einem Jahr fast nur noch von zu Hause aus arbeitet. Daniel, was vermissen Sie am meisten, wenn Sie an Ihr früheres Büro denken?"
      },
      {
        "speaker": "Daniel",
        "text": "Eigentlich die kurzen Gespräche auf dem Flur. Wenn ich früher bei einem Entwurf unsicher war, konnte ich einfach jemanden fragen. Heute muss ich dafür meistens erst einen Videoanruf vereinbaren, obwohl die Frage oft in zwei Minuten geklärt wäre."
      },
      {
        "speaker": "Mara",
        "text": "Viele Menschen sagen, dass sie zu Hause mehr Ruhe haben. Können Sie sich in Ihrer Wohnung tatsächlich besser konzentrieren oder ist das mit zwei Kindern eher schwierig?"
      },
      {
        "speaker": "Daniel",
        "text": "Vormittags klappt es wunderbar, weil beide Kinder in der Schule sind. Nach dem Mittagessen gehe ich oft mit meinem Laptop in die Bibliothek. Dort habe ich einen festen Platz am Fenster und kann in Ruhe meine Aufträge bearbeiten."
      },
      {
        "speaker": "Mara",
        "text": "Würden Sie gern wieder jeden Tag in die Firma fahren, wenn Sie die Wahl hätten?"
      },
      {
        "speaker": "Daniel",
        "text": "Nein, dafür ist mir die Zeit mit meiner Familie zu wichtig. Aber einen gemeinsamen Bürotag pro Woche wünsche ich mir schon. Meine Chefin hat zugesagt, dass wir das im Herbst ausprobieren."
      }
    ],
    "englishSummary": "Mara: Welcome to morning radio. Today we’re talking to graphic designer Daniel Jung, who has worked almost entirely from home for a year. Daniel, what do you miss most about your old office?\n\nDaniel: Really the brief chats in the hallway. When I was unsure about a design, I could just ask someone. Now I usually have to arrange a video call even though the question could be settled in two minutes.\n\nMara: Many people say they have more peace at home. Can you actually concentrate better in your apartment or is that difficult with two children?\n\nDaniel: Mornings work wonderfully because both children are at school. After lunch I often take my laptop to the library. There I have a regular window seat and can work on my commissions in peace.\n\nMara: Would you like to commute every day again if you had the choice?\n\nDaniel: No, my family time is too important. But I would like one shared office day a week. My boss has promised we’ll try it in the fall.",
    "glossary": [
      {
        "german": "Flur",
        "gender": "der",
        "plural": "Flure",
        "partOfSpeech": "noun",
        "english": "hallway",
        "exampleDe": "Eigentlich die kurzen Gespräche auf dem Flur.",
        "exampleEn": "Really the brief chats in the hallway."
      },
      {
        "german": "Entwurf",
        "gender": "der",
        "plural": "Entwürfe",
        "partOfSpeech": "noun",
        "english": "design draft",
        "exampleDe": "Wenn ich früher bei einem Entwurf unsicher war, konnte ich einfach jemanden fragen.",
        "exampleEn": "When I was unsure about a design, I could just ask someone."
      },
      {
        "german": "Videoanruf",
        "gender": "der",
        "plural": "Videoanrufe",
        "partOfSpeech": "noun",
        "english": "video call",
        "exampleDe": "Heute muss ich dafür meistens erst einen Videoanruf vereinbaren, obwohl die Frage oft in zwei Minuten geklärt wäre.",
        "exampleEn": "Now I usually have to arrange a video call even though the question could be settled in two minutes."
      },
      {
        "german": "Bibliothek",
        "gender": "die",
        "plural": "Bibliotheken",
        "partOfSpeech": "noun",
        "english": "library",
        "exampleDe": "Nach dem Mittagessen gehe ich oft mit meinem Laptop in die Bibliothek.",
        "exampleEn": "After lunch I often take my laptop to the library."
      },
      {
        "german": "Bürotag",
        "gender": "der",
        "plural": "Bürotage",
        "partOfSpeech": "noun",
        "english": "office day",
        "exampleDe": "Aber einen gemeinsamen Bürotag pro Woche wünsche ich mir schon.",
        "exampleEn": "But I would like one shared office day a week."
      },
      {
        "german": "vereinbaren",
        "english": "to arrange",
        "partOfSpeech": "verb",
        "exampleDe": "Wir haben ein kurzes Treffen vereinbart.",
        "exampleEn": "We arranged a short meeting.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Was fehlt Daniel?",
        "options": [
          "Spontaner Austausch",
          "Die Kantine",
          "Ein großer Bildschirm"
        ],
        "correctIndex": 0,
        "explanation": "He misses informal hallway conversations.",
        "proofQuoteDe": "Eigentlich die kurzen Gespräche auf dem Flur."
      },
      {
        "prompt": "Die Kinder stören Daniel jeden Vormittag.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "They are at school then.",
        "proofQuoteDe": "Vormittags klappt es wunderbar, weil beide Kinder in der Schule sind."
      },
      {
        "prompt": "Wo arbeitet Daniel oft nachmittags?",
        "options": [
          "Im Büro",
          "Im Café",
          "In der Bibliothek"
        ],
        "correctIndex": 2,
        "explanation": "He takes his computer to the library after lunch.",
        "proofQuoteDe": "Nach dem Mittagessen gehe ich oft mit meinem Laptop in die Bibliothek."
      },
      {
        "prompt": "Daniel möchte seine Kollegen wöchentlich im Büro treffen.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "He wants one shared day per week.",
        "proofQuoteDe": "Aber einen gemeinsamen Bürotag pro Woche wünsche ich mir schon."
      }
    ]
  },
  {
    "id": "b1-studio-03",
    "level": "B1",
    "format": "Article",
    "title": "Zwei Räder, zwei sehr verschiedene Wege",
    "estimatedMinutes": 6,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "Bevor ich mich für ein neues E-Bike entschieden habe, durfte ich beim Händler zwei Modelle jeweils eine Woche lang testen. Für mich war vor allem wichtig, ob ich damit sowohl meinen täglichen Arbeitsweg als auch längere Ausflüge am Wochenende schaffen würde. Deshalb bin ich mit beiden Rädern genau dieselben Strecken gefahren und habe dabei auch das Wetter notiert.",
      "Das Modell Stadtwind hat einen tiefen Einstieg und einen bequemen Sattel. Selbst mit einer vollen Einkaufstasche konnte ich an der Ampel problemlos anhalten. Der Motor reagiert allerdings etwas spät, wenn man an einem steilen Berg wieder losfahren will.",
      "Beim Bergfuchs gefiel mir besonders die kräftige Unterstützung auf dem Weg zu meinen Eltern, die oben am Hang wohnen. Leider lässt sich der Akku zum Laden nicht herausnehmen. Da es im Keller unseres Hauses keine Steckdose gibt, müsste ich das ganze Rad in den dritten Stock tragen.",
      "Am Ende habe ich trotz des schwächeren Motors den Stadtwind gekauft. Die Ersparnis von zweihundert Euro habe ich in ein gutes Schloss und einen zweiten Akku investiert. Wer eine eigene Garage mit Stromanschluss hat, sollte meiner Meinung nach aber auch den Bergfuchs ausprobieren."
    ],
    "englishSummary": "Before deciding on a new e-bike I got to try two models at the dealer’s for a week each. Above all I wanted to know whether I could use one for both my daily commute and longer weekend rides. So I rode exactly the same routes on both bikes and noted the weather too.\n\nThe Stadtwind has a low frame and a comfortable saddle. Even with a full shopping bag I could stop at traffic lights easily. But the motor responds a little late when starting again on a steep hill.\n\nI especially liked the Bergfuchs’s powerful assistance on the way to my parents’ house up the hill. Unfortunately its battery cannot be removed for charging. Since our basement has no outlet I would have to carry the whole bike up three flights.\n\nIn the end I bought the Stadtwind despite its weaker motor. I put the two hundred euros I saved toward a good lock and a second battery. Anyone with a garage with power should try the Bergfuchs too, in my opinion.",
    "glossary": [
      {
        "german": "Händler",
        "gender": "der",
        "plural": "Händler",
        "partOfSpeech": "noun",
        "english": "dealer",
        "exampleDe": "Bevor ich mich für ein neues E-Bike entschieden habe, durfte ich beim Händler zwei Modelle jeweils eine Woche lang testen.",
        "exampleEn": "Before deciding on a new e-bike I got to try two models at the dealer’s for a week each."
      },
      {
        "german": "Sattel",
        "gender": "der",
        "plural": "Sättel",
        "partOfSpeech": "noun",
        "english": "saddle",
        "exampleDe": "Das Modell Stadtwind hat einen tiefen Einstieg und einen bequemen Sattel.",
        "exampleEn": "The Stadtwind has a low frame and a comfortable saddle."
      },
      {
        "german": "Ampel",
        "gender": "die",
        "plural": "Ampeln",
        "partOfSpeech": "noun",
        "english": "traffic light",
        "exampleDe": "Selbst mit einer vollen Einkaufstasche konnte ich an der Ampel problemlos anhalten.",
        "exampleEn": "Even with a full shopping bag I could stop at traffic lights easily."
      },
      {
        "german": "Steckdose",
        "gender": "die",
        "plural": "Steckdosen",
        "partOfSpeech": "noun",
        "english": "power outlet",
        "exampleDe": "Da es im Keller unseres Hauses keine Steckdose gibt, müsste ich das ganze Rad in den dritten Stock tragen.",
        "exampleEn": "Since our basement has no outlet I would have to carry the whole bike up three flights."
      },
      {
        "german": "Ersparnis",
        "gender": "die",
        "plural": "Ersparnisse",
        "partOfSpeech": "noun",
        "english": "saving",
        "exampleDe": "Die Ersparnis von zweihundert Euro habe ich in ein gutes Schloss und einen zweiten Akku investiert.",
        "exampleEn": "I put the two hundred euros I saved toward a good lock and a second battery."
      },
      {
        "german": "sich entscheiden für",
        "english": "to opt for",
        "partOfSpeech": "verb",
        "exampleDe": "Ich habe mich für das leichtere Rad entschieden.",
        "exampleEn": "I opted for the lighter bike.",
        "gender": null,
        "caseHint": "+ Akk."
      }
    ],
    "questions": [
      {
        "prompt": "Beide Modelle standen gleich lange zum Testen bereit.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "Jeweils means each got a week.",
        "proofQuoteDe": "Bevor ich mich für ein neues E-Bike entschieden habe, durfte ich beim Händler zwei Modelle jeweils eine Woche lang testen."
      },
      {
        "prompt": "Wann reagiert der Stadtwind langsam?",
        "options": [
          "Beim Bremsen",
          "Beim Anfahren am Berg",
          "Beim Laden"
        ],
        "correctIndex": 1,
        "explanation": "The delay occurs when starting uphill.",
        "proofQuoteDe": "Der Motor reagiert allerdings etwas spät, wenn man an einem steilen Berg wieder losfahren will."
      },
      {
        "prompt": "Den Akku des Bergfuchses kann man separat laden.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "It cannot be taken out.",
        "proofQuoteDe": "Leider lässt sich der Akku zum Laden nicht herausnehmen."
      },
      {
        "prompt": "Wofür wurde das gesparte Geld verwendet?",
        "options": [
          "Reparaturen",
          "Eine Garage",
          "Zubehör"
        ],
        "correctIndex": 2,
        "explanation": "The lock and spare battery are accessories.",
        "proofQuoteDe": "Die Ersparnis von zweihundert Euro habe ich in ein gutes Schloss und einen zweiten Akku investiert."
      }
    ]
  },
  {
    "id": "b1-studio-04",
    "level": "B1",
    "format": "Announcement",
    "title": "Mehr Zeit zum Lesen",
    "estimatedMinutes": 6,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "Liebe Leserinnen und Leser, nach dem Umbau öffnen wir am kommenden Montag wieder beide Stockwerke unserer Stadtbibliothek. In den vergangenen Monaten haben uns viele Wünsche erreicht. Einige davon konnten wir bereits erfüllen, andere möchten wir zunächst bis zum Jahresende gemeinsam mit Ihnen testen. Bei Fragen zu den neuen Regeln helfen Ihnen unsere Mitarbeiter gerne weiter, auch telefonisch während der üblichen Öffnungszeiten.",
      "Wer einen gültigen Ausweis besitzt, kann Bücher künftig sechs statt vier Wochen behalten. Für Filme und Spiele bleibt die bisherige Frist von zwei Wochen bestehen. Eine Verlängerung ist möglich, solange niemand den betreffenden Titel vorgemerkt hat.",
      "Im ersten Stock finden Sie nun einen Raum für Gruppenarbeiten. Bitte reservieren Sie ihn spätestens am Vortag über unsere Webseite oder persönlich an der Information. Für einzelne Arbeitsplätze am Fenster ist dagegen keine Anmeldung erforderlich. Dort bitten wir Sie, auch auf leise Telefongespräche zu verzichten.",
      "Außerhalb der Öffnungszeiten können Sie Medien durch die Klappe neben dem Haupteingang zurückgeben. Was nach acht Uhr abends eingeworfen wird, buchen wir erst am folgenden Werktag zurück. Bitte beachten Sie das besonders vor Feiertagen, damit Ihnen keine zusätzlichen Gebühren entstehen."
    ],
    "englishSummary": "Dear readers, next Monday we’ll reopen both floors of our city library after renovation. We received many requests over the past months. We’ve already met some and would like to test others with you until the end of the year. Our staff will gladly answer questions about the new rules, including by phone during regular opening hours.\n\nAnyone with a valid card can now keep books for six weeks instead of four. Films and games retain their two-week loan period. You can renew an item unless someone else has reserved it.\n\nOn the second level there’s now a group study room. Please reserve it by the previous day online or at the information desk. Individual window seats require no booking. Please refrain even from quiet phone calls there.\n\nOutside opening hours you can return items through the slot by the main entrance. Items deposited after eight in the evening are processed on the next working day. Bear this in mind before holidays to avoid extra charges.",
    "glossary": [
      {
        "german": "Umbau",
        "gender": "der",
        "plural": "Umbauten",
        "partOfSpeech": "noun",
        "english": "renovation",
        "exampleDe": "Liebe Leserinnen und Leser, nach dem Umbau öffnen wir am kommenden Montag wieder beide Stockwerke unserer Stadtbibliothek.",
        "exampleEn": "Dear readers, next Monday we’ll reopen both floors of our city library after renovation."
      },
      {
        "german": "Ausweis",
        "gender": "der",
        "plural": "Ausweise",
        "partOfSpeech": "noun",
        "english": "ID card",
        "exampleDe": "Wer einen gültigen Ausweis besitzt, kann Bücher künftig sechs statt vier Wochen behalten.",
        "exampleEn": "Anyone with a valid card can now keep books for six weeks instead of four."
      },
      {
        "german": "Frist",
        "gender": "die",
        "plural": "Fristen",
        "partOfSpeech": "noun",
        "english": "time limit",
        "exampleDe": "Für Filme und Spiele bleibt die bisherige Frist von zwei Wochen bestehen.",
        "exampleEn": "Films and games retain their two-week loan period."
      },
      {
        "german": "Verlängerung",
        "gender": "die",
        "plural": "Verlängerungen",
        "partOfSpeech": "noun",
        "english": "renewal",
        "exampleDe": "Eine Verlängerung ist möglich, solange niemand den betreffenden Titel vorgemerkt hat.",
        "exampleEn": "You can renew an item unless someone else has reserved it."
      },
      {
        "german": "Klappe",
        "gender": "die",
        "plural": "Klappen",
        "partOfSpeech": "noun",
        "english": "flap",
        "exampleDe": "Außerhalb der Öffnungszeiten können Sie Medien durch die Klappe neben dem Haupteingang zurückgeben.",
        "exampleEn": "Outside opening hours you can return items through the slot by the main entrance."
      },
      {
        "german": "verzichten auf",
        "english": "to do without",
        "partOfSpeech": "verb",
        "exampleDe": "Bitte verzichten Sie auf laute Musik.",
        "exampleEn": "Please refrain from playing loud music.",
        "gender": null,
        "caseHint": "+ Akk."
      }
    ],
    "questions": [
      {
        "prompt": "Wie lange darf man Bücher jetzt behalten?",
        "options": [
          "Zwei Wochen",
          "Vier Wochen",
          "Sechs Wochen"
        ],
        "correctIndex": 2,
        "explanation": "The loan period increased by two weeks.",
        "proofQuoteDe": "Wer einen gültigen Ausweis besitzt, kann Bücher künftig sechs statt vier Wochen behalten."
      },
      {
        "prompt": "Auch vorgemerkte Bücher lassen sich verlängern.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "A reservation prevents renewal.",
        "proofQuoteDe": "Eine Verlängerung ist möglich, solange niemand den betreffenden Titel vorgemerkt hat."
      },
      {
        "prompt": "Am Fenster kann man ohne Reservierung arbeiten.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "Individual seats require no registration.",
        "proofQuoteDe": "Für einzelne Arbeitsplätze am Fenster ist dagegen keine Anmeldung erforderlich."
      },
      {
        "prompt": "Wann wird eine Rückgabe um 21 Uhr gebucht?",
        "options": [
          "Sofort",
          "Am nächsten Werktag",
          "Immer am Montag"
        ],
        "correctIndex": 1,
        "explanation": "Late returns are processed on the following working day.",
        "proofQuoteDe": "Was nach acht Uhr abends eingeworfen wird, buchen wir erst am folgenden Werktag zurück."
      }
    ]
  },
  {
    "id": "b1-studio-05",
    "level": "B1",
    "format": "Dialogue",
    "title": "Fünf Minuten Deutsch im Alltag",
    "estimatedMinutes": 7,
    "recommendedMode": "Hören",
    "paragraphs": [
      {
        "speaker": "Nora",
        "text": "In unserer letzten Folge haben wir darüber gesprochen, warum so viele Menschen nach einem Sprachkurs schnell wieder aufhören zu lernen. Heute erzählt uns Luis, wie er auch ohne Hausaufgaben jeden Tag ein bisschen Deutsch übt. Luis, womit fängst du morgens an?"
      },
      {
        "speaker": "Luis",
        "text": "Noch vor dem Frühstück nehme ich eine kurze Nachricht für mich selbst auf. Darin erzähle ich, was ich am Vortag erlebt habe. Wenn mir ein bestimmtes Wort fehlt, versuche ich zuerst, die Sache mit einfachen Worten zu beschreiben."
      },
      {
        "speaker": "Nora",
        "text": "Und wann hörst du die Aufnahme wieder an? Ich stelle mir vor, dass es ziemlich unangenehm sein kann, die eigene Stimme zu hören."
      },
      {
        "speaker": "Luis",
        "text": "Das stimmt, am Anfang fand ich das schrecklich. Inzwischen höre ich mir die Nachrichten immer sonntags beim Kochen an. Ich notiere nur Fehler, die mir mehrmals in derselben Woche passiert sind. Sonst wäre die Liste einfach zu lang."
      },
      {
        "speaker": "Nora",
        "text": "Hilft dir dabei jemand oder suchst du alle Antworten allein im Wörterbuch?"
      },
      {
        "speaker": "Luis",
        "text": "Jeden Montag treffe ich mich mit meiner Nachbarin zum Sprachtandem. Wir sprechen zuerst eine halbe Stunde Deutsch und danach genauso lange Spanisch. Für uns beide ist das eine gute Gelegenheit, Fragen zu stellen."
      }
    ],
    "englishSummary": "Nora: Last episode we discussed why so many people stop studying soon after a language course. Today Luis tells us how he practices German daily without homework. Luis, how do you start your morning?\n\nLuis: Before breakfast I record a short message for myself. I describe what happened the previous day. If I can’t recall a word, I first try to describe the thing in simple terms.\n\nNora: When do you listen back? I imagine hearing your own voice can feel quite uncomfortable.\n\nLuis: True, at first I hated it. Now I listen to the messages on Sundays while cooking. I only write down mistakes I made several times in the same week. Otherwise the list would be too long.\n\nNora: Does anyone help you or do you look up all the answers yourself?\n\nLuis: Every Monday I meet my neighbor for a language exchange. We speak German for half an hour and then Spanish for just as long. It’s a good opportunity for both of us to ask questions.",
    "glossary": [
      {
        "german": "Folge",
        "gender": "die",
        "plural": "Folgen",
        "partOfSpeech": "noun",
        "english": "episode",
        "exampleDe": "In unserer letzten Folge haben wir darüber gesprochen, warum so viele Menschen nach einem Sprachkurs schnell wieder aufhören zu lernen.",
        "exampleEn": "Last episode we discussed why so many people stop studying soon after a language course."
      },
      {
        "german": "Sprachkurs",
        "gender": "der",
        "plural": "Sprachkurse",
        "partOfSpeech": "noun",
        "english": "language course",
        "exampleDe": "In unserer letzten Folge haben wir darüber gesprochen, warum so viele Menschen nach einem Sprachkurs schnell wieder aufhören zu lernen.",
        "exampleEn": "Last episode we discussed why so many people stop studying soon after a language course."
      },
      {
        "german": "Aufnahme",
        "gender": "die",
        "plural": "Aufnahmen",
        "partOfSpeech": "noun",
        "english": "recording",
        "exampleDe": "Und wann hörst du die Aufnahme wieder an?",
        "exampleEn": "When do you listen back?"
      },
      {
        "german": "Stimme",
        "gender": "die",
        "plural": "Stimmen",
        "partOfSpeech": "noun",
        "english": "voice",
        "exampleDe": "Ich stelle mir vor, dass es ziemlich unangenehm sein kann, die eigene Stimme zu hören.",
        "exampleEn": "I imagine hearing your own voice can feel quite uncomfortable."
      },
      {
        "german": "Fehler",
        "gender": "der",
        "plural": "Fehler",
        "partOfSpeech": "noun",
        "english": "mistake",
        "exampleDe": "Ich notiere nur Fehler, die mir mehrmals in derselben Woche passiert sind.",
        "exampleEn": "I only write down mistakes I made several times in the same week."
      },
      {
        "german": "aufnehmen",
        "english": "to record",
        "partOfSpeech": "verb",
        "exampleDe": "Wir nehmen das Gespräch auf.",
        "exampleEn": "We’re recording the conversation.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Worüber spricht Luis morgens?",
        "options": [
          "Über gestern",
          "Über seine Pläne",
          "Über das Wetter"
        ],
        "correctIndex": 0,
        "explanation": "Vortag means the previous day.",
        "proofQuoteDe": "Darin erzähle ich, was ich am Vortag erlebt habe."
      },
      {
        "prompt": "Luis sucht jedes fehlende Wort sofort im Wörterbuch.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "He first tries a description.",
        "proofQuoteDe": "Wenn mir ein bestimmtes Wort fehlt, versuche ich zuerst, die Sache mit einfachen Worten zu beschreiben."
      },
      {
        "prompt": "Welche Fehler schreibt er auf?",
        "options": [
          "Alle",
          "Nur neue",
          "Wiederholte"
        ],
        "correctIndex": 2,
        "explanation": "He selects recurring mistakes.",
        "proofQuoteDe": "Ich notiere nur Fehler, die mir mehrmals in derselben Woche passiert sind."
      },
      {
        "prompt": "Beide Sprachen bekommen gleich viel Zeit.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "Genauso lange means equally long.",
        "proofQuoteDe": "Wir sprechen zuerst eine halbe Stunde Deutsch und danach genauso lange Spanisch."
      }
    ]
  },
  {
    "id": "b1-studio-06",
    "level": "B1",
    "format": "Editorial",
    "title": "Leserbrief zum autofreien Sonntag",
    "estimatedMinutes": 6,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "Sehr geehrte Redaktion, mit Interesse habe ich Ihren Bericht über den ersten autofreien Sonntag in unserem Viertel gelesen. Als Besitzer eines kleinen Blumenladens war ich zunächst gegen den Versuch. Ich hatte Angst, dass ältere Kunden den Weg zu mir ohne Auto nicht schaffen würden.",
      "Tatsächlich kamen an diesem Sonntag mehr Menschen in mein Geschäft als sonst. Viele Familien blieben nach dem Besuch auf dem Spielplatz noch eine Weile in der Straße und schauten sich die Geschäfte an. Vor meinem Laden entstand sogar ein kleines Konzert, als zwei Studenten ihre Gitarren auspackten.",
      "Trotzdem verstehe ich die Kritik meiner Nachbarin, die ihren Vater jeden Sonntag zum Mittagessen abholt. Für Menschen, die schlecht laufen können, war der nächste Parkplatz viel zu weit entfernt. Ein kostenloser Kleinbus zwischen Parkplatz und Marktplatz könnte dieses Problem lösen. Für die Kosten könnten die Geschäfte im Viertel gemeinsam mit der Stadt aufkommen.",
      "Ich schlage vor, den Versuch einmal im Monat zu wiederholen. Vorher sollte die Stadt allerdings mit den Bewohnern sprechen und gemeinsam mit ihnen eine passende Strecke für den Bus finden. Dann wäre ein solcher Sonntag wirklich ein Gewinn für alle."
    ],
    "englishSummary": "Dear editors, I read your report on our neighborhood’s first car-free Sunday with interest. As the owner of a small flower shop I initially opposed the trial. I feared older customers wouldn’t manage the journey without a car.\n\nIn fact more people came into my shop that Sunday than usual. Many families lingered on the street after visiting the playground and browsed the stores. Two students even took out guitars and gave a little concert outside my shop.\n\nStill, I understand the criticism from my neighbor who picks up her father for lunch every Sunday. For people with limited mobility the nearest parking lot was much too far away. A free shuttle between the parking lot and market square could solve that problem. Local businesses could share the costs with the city.\n\nI suggest repeating the trial once a month. First the city should talk to residents and work out a suitable bus route together. Then a Sunday like this would really benefit everyone.",
    "glossary": [
      {
        "german": "Bericht",
        "gender": "der",
        "plural": "Berichte",
        "partOfSpeech": "noun",
        "english": "report",
        "exampleDe": "Sehr geehrte Redaktion, mit Interesse habe ich Ihren Bericht über den ersten autofreien Sonntag in unserem Viertel gelesen.",
        "exampleEn": "Dear editors, I read your report on our neighborhood’s first car-free Sunday with interest."
      },
      {
        "german": "Versuch",
        "gender": "der",
        "plural": "Versuche",
        "partOfSpeech": "noun",
        "english": "trial",
        "exampleDe": "Als Besitzer eines kleinen Blumenladens war ich zunächst gegen den Versuch.",
        "exampleEn": "As the owner of a small flower shop I initially opposed the trial."
      },
      {
        "german": "Spielplatz",
        "gender": "der",
        "plural": "Spielplätze",
        "partOfSpeech": "noun",
        "english": "playground",
        "exampleDe": "Viele Familien blieben nach dem Besuch auf dem Spielplatz noch eine Weile in der Straße und schauten sich die Geschäfte an.",
        "exampleEn": "Many families lingered on the street after visiting the playground and browsed the stores."
      },
      {
        "german": "Parkplatz",
        "gender": "der",
        "plural": "Parkplätze",
        "partOfSpeech": "noun",
        "english": "parking lot",
        "exampleDe": "Für Menschen, die schlecht laufen können, war der nächste Parkplatz viel zu weit entfernt.",
        "exampleEn": "For people with limited mobility the nearest parking lot was much too far away."
      },
      {
        "german": "Strecke",
        "gender": "die",
        "plural": "Strecken",
        "partOfSpeech": "noun",
        "english": "route",
        "exampleDe": "Vorher sollte die Stadt allerdings mit den Bewohnern sprechen und gemeinsam mit ihnen eine passende Strecke für den Bus finden.",
        "exampleEn": "First the city should talk to residents and work out a suitable bus route together."
      },
      {
        "german": "vorschlagen",
        "english": "to suggest",
        "partOfSpeech": "verb",
        "exampleDe": "Ich schlage eine Pause vor.",
        "exampleEn": "I suggest a break.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Der Autor war von Anfang an begeistert.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "At first the shopkeeper opposed the experiment.",
        "proofQuoteDe": "Als Besitzer eines kleinen Blumenladens war ich zunächst gegen den Versuch."
      },
      {
        "prompt": "Wie war die Besucherzahl im Laden?",
        "options": [
          "Höher als üblich",
          "Unverändert",
          "Niedriger als üblich"
        ],
        "correctIndex": 0,
        "explanation": "More people visited than usual.",
        "proofQuoteDe": "Tatsächlich kamen an diesem Sonntag mehr Menschen in mein Geschäft als sonst."
      },
      {
        "prompt": "Was wünscht sich der Autor?",
        "options": [
          "Breitere Straßen",
          "Einen kostenlosen Bus",
          "Mehr Geschäfte"
        ],
        "correctIndex": 1,
        "explanation": "He suggests a shuttle at no charge.",
        "proofQuoteDe": "Ein kostenloser Kleinbus zwischen Parkplatz und Marktplatz könnte dieses Problem lösen."
      },
      {
        "prompt": "Der Autor möchte jeden Sonntag die Straße sperren.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "He proposes a monthly event.",
        "proofQuoteDe": "Ich schlage vor, den Versuch einmal im Monat zu wiederholen."
      }
    ]
  },
  {
    "id": "b2-studio-01",
    "level": "B2",
    "format": "Editorial",
    "title": "Wer prüft den digitalen Kollegen?",
    "estimatedMinutes": 8,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "Wenn in einer deutschen Versicherung montags die Post verteilt wird, liegt auf manchen Schreibtischen bereits ein fertiger Antwortentwurf. Eine Software hat die eingegangenen Beschwerden sortiert, die passenden Vertragsstellen herausgesucht und sogar eine höfliche Anrede formuliert. Was vor wenigen Jahren noch als Zukunftsvision galt, sieht im Büro erstaunlich unspektakulär aus. Gerade darin liegt eine Gefahr, über die wir zu selten sprechen.",
      "Ein sprachlich überzeugender Brief erweckt den Eindruck, sein Inhalt sei ebenso zuverlässig wie seine Form. Wer unter Zeitdruck arbeitet und täglich Dutzende solcher Texte freigeben soll, wird kaum jede einzelne Angabe nachprüfen. Die Verantwortung für eine falsche Auskunft bleibt jedoch bei den Beschäftigten, während die Geschäftsleitung den Erfolg des Systems vor allem an der kürzeren Bearbeitungszeit misst.",
      "Das Problem lässt sich weder durch ein pauschales Verbot noch durch einen freiwilligen Onlinekurs nach Feierabend lösen. Wer künstliche Intelligenz einführt, muss im Dienstplan Zeit für die Kontrolle vorsehen. Außerdem brauchen gerade Berufsanfänger die Möglichkeit, schwierige Fälle zunächst selbstständig zu bearbeiten. Wie sollen sie sonst lernen, an welcher Stelle ein scheinbar harmloser Satz eine rechtliche Zusage enthält?",
      "Ein Betrieb könnte beispielsweise jeden Freitag einen anonymisierten Vorgang im Team besprechen. Dabei wäre ausdrücklich auch zu fragen, wann der maschinelle Vorschlag besser war als die erste menschliche Antwort. Eine solche Runde würde nicht nur Fehler sichtbar machen, sondern zugleich das Wissen erfahrener Mitarbeiter für andere zugänglich machen.",
      "Gegen eine schnellere Bearbeitung hat schließlich niemand etwas einzuwenden. Doch wer die gewonnene Zeit vollständig mit zusätzlichen Aufgaben füllt, verschenkt die eigentliche Chance dieser Technik. Kunden brauchen keine Antwort in Rekordzeit, wenn sie anschließend drei weitere Briefe schreiben müssen, um ein Missverständnis aufzuklären."
    ],
    "englishSummary": "When mail is distributed on Monday at a German insurance company, some desks already hold a draft reply. Software has sorted incoming complaints, found the relevant contract clauses and even composed a polite greeting. What seemed futuristic just a few years ago looks surprisingly ordinary in the office. That very fact poses a risk we rarely discuss.\n\nA persuasive letter suggests that its content is as reliable as its style. People under pressure who must approve dozens of texts a day are unlikely to check every detail. Yet employees remain responsible for incorrect information while management measures success mainly by shorter processing times.\n\nNeither a blanket ban nor an optional online course after work will solve this. Employers introducing AI must schedule time for review. New employees in particular need opportunities to handle difficult cases independently first. Otherwise how will they learn to recognize a legal commitment in a seemingly harmless sentence?\n\nA company might discuss an anonymized case as a team every Friday. It should explicitly ask when the machine’s suggestion was better than the first human reply. Such discussions would expose errors and make experienced colleagues’ knowledge available to others.\n\nNobody objects to faster processing. But filling every saved minute with extra work wastes the technology’s real potential. Customers don’t need a record-breaking response time if it takes three more letters to clear up a misunderstanding.",
    "glossary": [
      {
        "german": "Antwortentwurf",
        "gender": "der",
        "plural": "Antwortentwürfe",
        "partOfSpeech": "noun",
        "english": "draft reply",
        "exampleDe": "Wenn in einer deutschen Versicherung montags die Post verteilt wird, liegt auf manchen Schreibtischen bereits ein fertiger Antwortentwurf.",
        "exampleEn": "When mail is distributed on Monday at a German insurance company, some desks already hold a draft reply."
      },
      {
        "german": "Anrede",
        "gender": "die",
        "plural": "Anreden",
        "partOfSpeech": "noun",
        "english": "salutation",
        "exampleDe": "Eine Software hat die eingegangenen Beschwerden sortiert, die passenden Vertragsstellen herausgesucht und sogar eine höfliche Anrede formuliert.",
        "exampleEn": "Software has sorted incoming complaints, found the relevant contract clauses and even composed a polite greeting."
      },
      {
        "german": "Eindruck",
        "gender": "der",
        "plural": "Eindrücke",
        "partOfSpeech": "noun",
        "english": "impression",
        "exampleDe": "Ein sprachlich überzeugender Brief erweckt den Eindruck, sein Inhalt sei ebenso zuverlässig wie seine Form.",
        "exampleEn": "A persuasive letter suggests that its content is as reliable as its style."
      },
      {
        "german": "Verbot",
        "gender": "das",
        "plural": "Verbote",
        "partOfSpeech": "noun",
        "english": "ban",
        "exampleDe": "Das Problem lässt sich weder durch ein pauschales Verbot noch durch einen freiwilligen Onlinekurs nach Feierabend lösen.",
        "exampleEn": "Neither a blanket ban nor an optional online course after work will solve this."
      },
      {
        "german": "Zusage",
        "gender": "die",
        "plural": "Zusagen",
        "partOfSpeech": "noun",
        "english": "commitment",
        "exampleDe": "Wie sollen sie sonst lernen, an welcher Stelle ein scheinbar harmloser Satz eine rechtliche Zusage enthält?",
        "exampleEn": "Otherwise how will they learn to recognize a legal commitment in a seemingly harmless sentence?"
      },
      {
        "german": "nachprüfen",
        "english": "to double-check",
        "partOfSpeech": "verb",
        "exampleDe": "Die Angaben lassen sich leicht nachprüfen.",
        "exampleEn": "The information is easy to verify.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Was kann bei einem eleganten Text passieren?",
        "options": [
          "Der Vertrag wird kürzer.",
          "Kunden beschweren sich häufiger.",
          "Man überschätzt die inhaltliche Qualität."
        ],
        "correctIndex": 2,
        "explanation": "Polish can be mistaken for reliability.",
        "proofQuoteDe": "Ein sprachlich überzeugender Brief erweckt den Eindruck, sein Inhalt sei ebenso zuverlässig wie seine Form."
      },
      {
        "prompt": "Die Geschäftsleitung misst den Erfolg hauptsächlich an der Fehlerquote.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "Processing time is the main measure.",
        "proofQuoteDe": "Die Verantwortung für eine falsche Auskunft bleibt jedoch bei den Beschäftigten, während die Geschäftsleitung den Erfolg des Systems vor allem an der kürzeren Bearbeitungszeit misst."
      },
      {
        "prompt": "Wann soll die Prüfung stattfinden?",
        "options": [
          "Während der Arbeitszeit",
          "Nach Feierabend",
          "Nur bei Beschwerden"
        ],
        "correctIndex": 0,
        "explanation": "Review time belongs in the work schedule.",
        "proofQuoteDe": "Wer künstliche Intelligenz einführt, muss im Dienstplan Zeit für die Kontrolle vorsehen."
      },
      {
        "prompt": "Das Team soll auch Stärken der Software untersuchen.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "The author wants examples where the software did better.",
        "proofQuoteDe": "Dabei wäre ausdrücklich auch zu fragen, wann der maschinelle Vorschlag besser war als die erste menschliche Antwort."
      }
    ]
  },
  {
    "id": "b2-studio-02",
    "level": "B2",
    "format": "Interview",
    "title": "Wohnungen für wen?",
    "estimatedMinutes": 8,
    "recommendedMode": "Hören",
    "paragraphs": [
      {
        "speaker": "Moderatorin",
        "text": "In unserer Stadt wird seit Monaten über ein ehemaliges Fabrikgelände gestritten. Dort könnten mehrere hundert Wohnungen entstehen, doch bisher ist unklar, wer sie sich leisten könnte. Frau Ott vom Mieterverein und Herr Brandt von der Baugenossenschaft sind heute bei uns im Studio. Frau Ott, warum überzeugt Sie der bisherige Plan nicht?"
      },
      {
        "speaker": "Ott",
        "text": "Die Stadt will das Grundstück an denjenigen verkaufen, der am meisten dafür bietet. Wer schon für den Boden so viel Geld ausgibt, muss später entsprechend hohe Mieten verlangen. Wir fordern deshalb, dass der Boden im Besitz der Stadt bleibt und nur das Recht vergeben wird, ihn langfristig zu nutzen."
      },
      {
        "speaker": "Brandt",
        "text": "Im Prinzip kann ich dem zustimmen. Allerdings verlangen die Banken von uns einen genauen Nachweis darüber, wie hoch die jährlichen Zahlungen für das Grundstück in Zukunft ausfallen werden. Solange die Stadt diese Frage offenlässt, können wir keinen zuverlässigen Finanzierungsplan vorlegen."
      },
      {
        "speaker": "Moderatorin",
        "text": "Wäre es denn eine Lösung, wenn die Stadt für die ersten zehn Jahre ganz auf diese Einnahmen verzichten würde? Schließlich ist der Bedarf an günstigen Wohnungen gerade jetzt besonders groß."
      },
      {
        "speaker": "Brandt",
        "text": "Für uns wäre ein niedriger, aber über Jahrzehnte festgelegter Betrag wesentlich hilfreicher. Dann könnten wir schon vor Baubeginn berechnen, welche Miete eine Familie im ersten Stock für eine Wohnung mit drei Zimmern zahlen müsste."
      },
      {
        "speaker": "Ott",
        "text": "Damit könnte auch unser Verein leben, sofern die günstigen Bedingungen tatsächlich bei den Mietern ankommen. Wir möchten eine verbindliche Obergrenze für die Mieten im Vertrag verankern. Außerdem sollte ein Teil der Wohnungen ausdrücklich für Menschen reserviert werden, die allein mit Kindern leben und auf dem freien Markt besonders schwer eine Wohnung finden."
      },
      {
        "speaker": "Moderatorin",
        "text": "Zumindest beim Grundstück scheint also eine Annäherung möglich. Ob sich dafür im Stadtrat eine Mehrheit findet, erfahren wir nach der öffentlichen Sitzung am kommenden Dienstag."
      }
    ],
    "englishSummary": "Moderatorin: For months our city has argued over a former factory site. Several hundred homes could be built there, but who could afford them remains unclear. We’re joined by Ms. Ott from the tenants’ association and Mr. Brandt from the building cooperative. Ms. Ott, why aren’t you convinced?\n\nOtt: The city wants to sell the land to the highest bidder. Anyone paying so much for land will have to charge high rents. We want the city to keep ownership and grant only long-term usage rights.\n\nBrandt: I agree in principle. However, banks require precise evidence of future annual land payments. As long as the city leaves that open, we cannot present a reliable financing plan.\n\nModeratorin: Would it help if the city waived those payments entirely for the first ten years? Demand for affordable homes is particularly high right now.\n\nBrandt: A low payment fixed for decades would be far more useful. Before construction even starts we could calculate what a family would pay for a three-room apartment one floor up.\n\nOtt: Our association could accept that if tenants really benefit. We want a binding rent ceiling written into the contract. Some homes should also be reserved for single parents who struggle particularly hard on the open market.\n\nModeratorin: At least on the land issue there seems to be room for agreement. We’ll learn after next Tuesday’s public meeting whether a council majority supports it.",
    "glossary": [
      {
        "german": "Grundstück",
        "gender": "das",
        "plural": "Grundstücke",
        "partOfSpeech": "noun",
        "english": "plot of land",
        "exampleDe": "Die Stadt will das Grundstück an denjenigen verkaufen, der am meisten dafür bietet.",
        "exampleEn": "The city wants to sell the land to the highest bidder."
      },
      {
        "german": "Nachweis",
        "gender": "der",
        "plural": "Nachweise",
        "partOfSpeech": "noun",
        "english": "proof",
        "exampleDe": "Allerdings verlangen die Banken von uns einen genauen Nachweis darüber, wie hoch die jährlichen Zahlungen für das Grundstück in Zukunft ausfallen werden.",
        "exampleEn": "However, banks require precise evidence of future annual land payments."
      },
      {
        "german": "Betrag",
        "gender": "der",
        "plural": "Beträge",
        "partOfSpeech": "noun",
        "english": "amount",
        "exampleDe": "Für uns wäre ein niedriger, aber über Jahrzehnte festgelegter Betrag wesentlich hilfreicher.",
        "exampleEn": "A low payment fixed for decades would be far more useful."
      },
      {
        "german": "Obergrenze",
        "gender": "die",
        "plural": "Obergrenzen",
        "partOfSpeech": "noun",
        "english": "upper limit",
        "exampleDe": "Wir möchten eine verbindliche Obergrenze für die Mieten im Vertrag verankern.",
        "exampleEn": "We want a binding rent ceiling written into the contract."
      },
      {
        "german": "Mehrheit",
        "gender": "die",
        "plural": "Mehrheiten",
        "partOfSpeech": "noun",
        "english": "majority",
        "exampleDe": "Ob sich dafür im Stadtrat eine Mehrheit findet, erfahren wir nach der öffentlichen Sitzung am kommenden Dienstag.",
        "exampleEn": "We’ll learn after next Tuesday’s public meeting whether a council majority supports it."
      },
      {
        "german": "verbindlich",
        "english": "binding",
        "partOfSpeech": "adj",
        "exampleDe": "Wir brauchen eine verbindliche Vereinbarung.",
        "exampleEn": "We need a binding agreement.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Wer soll laut Ott Eigentümer des Bodens bleiben?",
        "options": [
          "Die Stadt",
          "Die Bank",
          "Die Genossenschaft"
        ],
        "correctIndex": 0,
        "explanation": "Only usage rights would change hands.",
        "proofQuoteDe": "Wir fordern deshalb, dass der Boden im Besitz der Stadt bleibt und nur das Recht vergeben wird, ihn langfristig zu nutzen."
      },
      {
        "prompt": "Die Finanzierung ist bereits abschließend geklärt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "A reliable plan is still impossible.",
        "proofQuoteDe": "Solange die Stadt diese Frage offenlässt, können wir keinen zuverlässigen Finanzierungsplan vorlegen."
      },
      {
        "prompt": "Was ist Brandt besonders wichtig?",
        "options": [
          "Ein kostenloses Jahrzehnt",
          "Langfristige Planbarkeit",
          "Ein höherer Verkaufspreis"
        ],
        "correctIndex": 1,
        "explanation": "He prefers a predictable amount over decades.",
        "proofQuoteDe": "Für uns wäre ein niedriger, aber über Jahrzehnte festgelegter Betrag wesentlich hilfreicher."
      },
      {
        "prompt": "Ott verlangt eine vertragliche Mietbegrenzung.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "A binding ceiling would limit rents.",
        "proofQuoteDe": "Wir möchten eine verbindliche Obergrenze für die Mieten im Vertrag verankern."
      }
    ]
  },
  {
    "id": "b2-studio-03",
    "level": "B2",
    "format": "Article",
    "title": "Warum die Straße nachts warm bleibt",
    "estimatedMinutes": 8,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "In einer dicht bebauten Straße kann die Luft nach Sonnenuntergang noch deutlich wärmer sein als auf einer nahe gelegenen Wiese. Fachleute sprechen in diesem Zusammenhang von einer städtischen Wärmeinsel. Um zu verstehen, wie solche Unterschiede innerhalb eines einzigen Viertels entstehen, lohnt es sich, den Verlauf der Temperatur über einen ganzen Tag hinweg zu beobachten.",
      "Eine Arbeitsgruppe verglich dazu in einem Modellversuch drei Standorte mit ähnlicher Höhenlage. An einer begrünten Kreuzung, auf einem gepflasterten Platz und in einem kleinen Park zeichneten Messgeräte alle zehn Minuten die Lufttemperatur auf. Alle Geräte waren vor direkter Sonneneinstrahlung geschützt und in gleicher Höhe angebracht. Auf diese Weise sollte verhindert werden, dass sich vor allem die Gehäuse der Geräte unterschiedlich stark erwärmten.",
      "Während der Mittagsstunden lagen die Werte an der Kreuzung und im Park erstaunlich dicht beieinander. Erst nach Einbruch der Dunkelheit kühlte die Luft im Park wesentlich schneller ab. Eine mögliche Erklärung liefern die Gebäude an der Kreuzung, deren Wände tagsüber Energie aufnehmen und diese später wieder an die Umgebung abgeben. Hinzu kommt, dass hohe Häuser den Austausch der Luft erschweren können.",
      "Aus dem Vergleich allein lässt sich jedoch nicht ableiten, wie stark ein einzelner Baum die Temperatur senkt. Dafür unterscheiden sich die untersuchten Orte in zu vielen weiteren Merkmalen, etwa der Bodenfeuchtigkeit oder der Richtung, aus der der Wind ungehindert wehen kann.",
      "Für die Stadtplanung ergibt sich daraus eine praktische Konsequenz. Wer den Erfolg einer neuen Grünfläche beurteilen möchte, sollte nicht ausschließlich an heißen Nachmittagen messen. Gerade für die Bewohner angrenzender Wohnungen ist entscheidend, ob sie ihre Räume während der Nacht durch offene Fenster abkühlen können."
    ],
    "englishSummary": "After sunset the air on a densely built street can still be considerably warmer than on a nearby meadow. Specialists call this an urban heat island. To understand how such differences arise within one neighborhood, it helps to follow temperatures over a full day.\n\nIn a model study a team compared three sites at similar elevations. Instruments recorded air temperature every ten minutes at a planted intersection, on a paved square and in a small park. All were shielded from direct sunlight and mounted at the same height to prevent differences mainly reflecting how much the instrument housings heated up.\n\nAt midday readings at the intersection and park were surprisingly similar. Only after dark did the park air cool much faster. One possible explanation is that walls at the intersection absorb energy by day and release it later. Tall buildings may also restrict air circulation.\n\nThe comparison alone cannot establish how much a single tree reduces temperature. The sites differ in too many other ways, such as soil moisture or the direction from which wind can blow freely.\n\nThis has a practical implication for urban planning. Anyone assessing a new green space should measure at times beyond hot afternoons. For residents nearby, what matters is whether open windows can cool their rooms at night.",
    "glossary": [
      {
        "german": "Wiese",
        "gender": "die",
        "plural": "Wiesen",
        "partOfSpeech": "noun",
        "english": "meadow",
        "exampleDe": "In einer dicht bebauten Straße kann die Luft nach Sonnenuntergang noch deutlich wärmer sein als auf einer nahe gelegenen Wiese.",
        "exampleEn": "After sunset the air on a densely built street can still be considerably warmer than on a nearby meadow."
      },
      {
        "german": "Standort",
        "gender": "der",
        "plural": "Standorte",
        "partOfSpeech": "noun",
        "english": "location",
        "exampleDe": "Eine Arbeitsgruppe verglich dazu in einem Modellversuch drei Standorte mit ähnlicher Höhenlage.",
        "exampleEn": "In a model study a team compared three sites at similar elevations."
      },
      {
        "german": "Kreuzung",
        "gender": "die",
        "plural": "Kreuzungen",
        "partOfSpeech": "noun",
        "english": "intersection",
        "exampleDe": "An einer begrünten Kreuzung, auf einem gepflasterten Platz und in einem kleinen Park zeichneten Messgeräte alle zehn Minuten die Lufttemperatur auf.",
        "exampleEn": "Instruments recorded air temperature every ten minutes at a planted intersection, on a paved square and in a small park."
      },
      {
        "german": "Vergleich",
        "gender": "der",
        "plural": "Vergleiche",
        "partOfSpeech": "noun",
        "english": "comparison",
        "exampleDe": "Aus dem Vergleich allein lässt sich jedoch nicht ableiten, wie stark ein einzelner Baum die Temperatur senkt.",
        "exampleEn": "The comparison alone cannot establish how much a single tree reduces temperature."
      },
      {
        "german": "Grünfläche",
        "gender": "die",
        "plural": "Grünflächen",
        "partOfSpeech": "noun",
        "english": "green space",
        "exampleDe": "Wer den Erfolg einer neuen Grünfläche beurteilen möchte, sollte nicht ausschließlich an heißen Nachmittagen messen.",
        "exampleEn": "Anyone assessing a new green space should measure at times beyond hot afternoons."
      },
      {
        "german": "ableiten aus",
        "english": "to infer from",
        "partOfSpeech": "verb",
        "exampleDe": "Was lässt sich aus dieser Messung ableiten?",
        "exampleEn": "What can we infer from this measurement?",
        "gender": null,
        "caseHint": "+ Dat."
      }
    ],
    "questions": [
      {
        "prompt": "Die Messgeräte befanden sich im Schatten.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "They were protected from direct sun.",
        "proofQuoteDe": "Alle Geräte waren vor direkter Sonneneinstrahlung geschützt und in gleicher Höhe angebracht."
      },
      {
        "prompt": "Wann zeigte sich die schnellere Abkühlung im Park?",
        "options": [
          "Am Morgen",
          "Mittags",
          "Nach Einbruch der Dunkelheit"
        ],
        "correctIndex": 2,
        "explanation": "The difference emerged after nightfall.",
        "proofQuoteDe": "Erst nach Einbruch der Dunkelheit kühlte die Luft im Park wesentlich schneller ab."
      },
      {
        "prompt": "Der Versuch beziffert den Kühleffekt eines einzelnen Baumes.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "The design cannot isolate one tree’s effect.",
        "proofQuoteDe": "Aus dem Vergleich allein lässt sich jedoch nicht ableiten, wie stark ein einzelner Baum die Temperatur senkt."
      },
      {
        "prompt": "Was ist für Anwohner besonders relevant?",
        "options": [
          "Nächtliche Lüftung",
          "Die Höhe der Geräte",
          "Die Zahl der Messungen"
        ],
        "correctIndex": 0,
        "explanation": "Residents need cooler night air for their homes.",
        "proofQuoteDe": "Gerade für die Bewohner angrenzender Wohnungen ist entscheidend, ob sie ihre Räume während der Nacht durch offene Fenster abkühlen können."
      }
    ]
  },
  {
    "id": "b2-studio-04",
    "level": "B2",
    "format": "Email",
    "title": "Neue Regeln für die Dienstreise",
    "estimatedMinutes": 8,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "Liebe Kolleginnen und Kollegen, nach Abschluss der sechsmonatigen Testphase in der Vertriebsabteilung führen wir zum ersten April ein gemeinsames Verfahren für die Buchung und Abrechnung von Dienstreisen ein. Mit dieser Nachricht möchten wir insbesondere die Fragen beantworten, die bei den letzten beiden Informationsveranstaltungen mehrfach gestellt wurden.",
      "Maßgeblich für die Wahl des Verfahrens ist das Datum der Buchung, nicht der Reisebeginn. Wer bereits im März eine Fahrkarte für eine Tagung im Mai gekauft hat, reicht die Unterlagen daher wie gewohnt bei der zuständigen Sachbearbeiterin ein. Eine nachträgliche Erfassung solcher Reisen im neuen Portal würde zu doppelten Einträgen führen und die Auszahlung unnötig verzögern.",
      "Bei neuen Anträgen wählen Sie zunächst die entsprechende Kostenstelle aus und geben den Zweck der Reise an. Sobald Ihre Führungskraft den Antrag elektronisch genehmigt hat, erhalten Sie eine Nachricht mit einem persönlichen Link zur Buchung. Bitte leiten Sie diesen Link auch dann nicht weiter, wenn mehrere Mitglieder Ihres Teams an derselben Veranstaltung teilnehmen.",
      "Für kurzfristige Einsätze beim Kunden bleibt die telefonische Freigabe durch die Abteilungsleitung weiterhin möglich. In diesem Fall muss der Antrag spätestens am nächsten Werktag im System ergänzt werden. Bewahren Sie bitte sämtliche Belege so lange auf, bis der entsprechende Betrag auf Ihrem Konto eingegangen ist.",
      "Die Teilnahme an einer der angebotenen Schulungen ist für Personen, die regelmäßig Reisen für andere organisieren, verpflichtend. Alle übrigen Beschäftigten können bei Bedarf die offene Sprechstunde am Donnerstag nutzen. Eine Übersicht über die verfügbaren Termine finden Sie ab morgen im Intranet unter dem Stichwort Mobilität. Für Hinweise auf technische Schwierigkeiten wenden Sie sich bitte direkt an das Projektteam und geben Sie dabei möglichst genau an, bei welchem Arbeitsschritt das Problem aufgetreten ist."
    ],
    "englishSummary": "Dear colleagues, after a six-month trial in sales we’re introducing a common process for booking and claiming business travel expenses on April first. This memo addresses questions raised repeatedly at the last two information sessions.\n\nThe booking date determines the procedure, regardless of when travel starts. Anyone who bought a ticket in March for a May conference should submit documents to the usual administrator. Entering these trips in the portal retroactively would cause duplicates and delay payment.\n\nFor new requests first select the cost center and state the purpose of your trip. Once your manager approves electronically you’ll receive a personal booking link. Please don’t forward it even when several team members are attending the same event.\n\nFor urgent client visits your department head can still approve by phone. In that case complete the application in the system by the next working day. Keep all receipts until payment reaches your account.\n\nTraining is mandatory for anyone who routinely organizes travel for others. Other employees can attend Thursday’s drop-in session as needed. Available dates will appear tomorrow under Mobility on the intranet. Please report technical problems directly to the project team, describing exactly which step caused the problem.",
    "glossary": [
      {
        "german": "Testphase",
        "gender": "die",
        "plural": "Testphasen",
        "partOfSpeech": "noun",
        "english": "trial period",
        "exampleDe": "Liebe Kolleginnen und Kollegen, nach Abschluss der sechsmonatigen Testphase in der Vertriebsabteilung führen wir zum ersten April ein gemeinsames Verfahren für die Buchung und Abrechnung von Dienstreisen ein.",
        "exampleEn": "Dear colleagues, after a six-month trial in sales we’re introducing a common process for booking and claiming business travel expenses on April first."
      },
      {
        "german": "Buchung",
        "gender": "die",
        "plural": "Buchungen",
        "partOfSpeech": "noun",
        "english": "booking",
        "exampleDe": "Liebe Kolleginnen und Kollegen, nach Abschluss der sechsmonatigen Testphase in der Vertriebsabteilung führen wir zum ersten April ein gemeinsames Verfahren für die Buchung und Abrechnung von Dienstreisen ein.",
        "exampleEn": "Dear colleagues, after a six-month trial in sales we’re introducing a common process for booking and claiming business travel expenses on April first."
      },
      {
        "german": "Tagung",
        "gender": "die",
        "plural": "Tagungen",
        "partOfSpeech": "noun",
        "english": "conference",
        "exampleDe": "Wer bereits im März eine Fahrkarte für eine Tagung im Mai gekauft hat, reicht die Unterlagen daher wie gewohnt bei der zuständigen Sachbearbeiterin ein.",
        "exampleEn": "Anyone who bought a ticket in March for a May conference should submit documents to the usual administrator."
      },
      {
        "german": "Kostenstelle",
        "gender": "die",
        "plural": "Kostenstellen",
        "partOfSpeech": "noun",
        "english": "cost center",
        "exampleDe": "Bei neuen Anträgen wählen Sie zunächst die entsprechende Kostenstelle aus und geben den Zweck der Reise an.",
        "exampleEn": "For new requests first select the cost center and state the purpose of your trip."
      },
      {
        "german": "Freigabe",
        "gender": "die",
        "plural": "Freigaben",
        "partOfSpeech": "noun",
        "english": "authorization",
        "exampleDe": "Für kurzfristige Einsätze beim Kunden bleibt die telefonische Freigabe durch die Abteilungsleitung weiterhin möglich.",
        "exampleEn": "For urgent client visits your department head can still approve by phone."
      },
      {
        "german": "maßgeblich",
        "english": "decisive",
        "partOfSpeech": "adj",
        "exampleDe": "Für die Frist ist der Poststempel maßgeblich.",
        "exampleEn": "The postmark determines whether the deadline is met.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Was entscheidet über das Verfahren?",
        "options": [
          "Der Reisetag",
          "Der Buchungstag",
          "Der Zahlungseingang"
        ],
        "correctIndex": 1,
        "explanation": "Use the day the booking was made.",
        "proofQuoteDe": "Maßgeblich für die Wahl des Verfahrens ist das Datum der Buchung, nicht der Reisebeginn."
      },
      {
        "prompt": "Bei gemeinsamen Reisen darf der Link geteilt werden.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "The instruction applies even to groups.",
        "proofQuoteDe": "Bitte leiten Sie diesen Link auch dann nicht weiter, wenn mehrere Mitglieder Ihres Teams an derselben Veranstaltung teilnehmen."
      },
      {
        "prompt": "Wann ist ein telefonisch genehmigter Antrag nachzutragen?",
        "options": [
          "Noch vor der Abfahrt",
          "Am Monatsende",
          "Spätestens am nächsten Werktag"
        ],
        "correctIndex": 2,
        "explanation": "The next working day is the deadline.",
        "proofQuoteDe": "In diesem Fall muss der Antrag spätestens am nächsten Werktag im System ergänzt werden."
      },
      {
        "prompt": "Wer regelmäßig für Kollegen bucht, muss zur Schulung.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "Verpflichtend means mandatory.",
        "proofQuoteDe": "Die Teilnahme an einer der angebotenen Schulungen ist für Personen, die regelmäßig Reisen für andere organisieren, verpflichtend."
      }
    ]
  },
  {
    "id": "b2-studio-05",
    "level": "B2",
    "format": "Article",
    "title": "Was bleibt vom Feierabend?",
    "estimatedMinutes": 8,
    "recommendedMode": "Hören",
    "paragraphs": [
      "Als ich zum ersten Mal in einer deutschen Werkstatt arbeitete, wunderte ich mich über einen Gruß, der kurz vor fünf durch die Halle wanderte. Die Kollegen wünschten einander einen schönen Feierabend, obwohl einige von ihnen anschließend noch einkaufen, Kinder abholen oder für eine Prüfung lernen mussten. Von einer Feier im üblichen Sinne konnte jedenfalls keine Rede sein.",
      "Erst später begriff ich, dass der Wunsch weniger mit dem Inhalt der freien Stunden zu tun hatte als mit einer Grenze. Bis zu diesem Augenblick durfte mich der Meister fragen, warum eine Bestellung noch nicht fertig war. Danach konnte ich ihm im Supermarkt begegnen, ohne ihm eine Erklärung für die Verzögerung zu schulden.",
      "Heute schreibe ich Texte am selben Tisch, an dem meine Familie zu Abend isst. Niemand ruft mehr durch die Halle, wenn es Zeit ist, die Arbeit zu beenden. Stattdessen erinnert mich beim Abräumen gelegentlich eine leuchtende Nachricht auf dem Bildschirm daran, dass irgendwo noch jemand auf meine Antwort wartet.",
      "Eine Freundin hat sich deshalb angewöhnt, nach der letzten Besprechung eine Runde um den Block zu gehen. Sie nennt diesen Spaziergang ihren kürzesten Arbeitsweg und behauptet, erst beim zweiten Betreten der Wohnung wirklich nach Hause zu kommen. Anfangs musste ich darüber lachen, inzwischen begleite ich sie gelegentlich. Das Telefon bleibt während dieser zehn Minuten bewusst auf dem Schreibtisch liegen.",
      "Vielleicht liegt die eigentliche Stärke des alten Grußes darin, dass ihn ein anderer Mensch ausspricht. Wenn ich jemandem einen schönen Feierabend wünsche, verspreche ich damit auch ein kleines bisschen, ihn für den Rest des Tages in Ruhe zu lassen. Dieses Versprechen lässt sich übrigens ebenso gut am Ende einer Videokonferenz geben."
    ],
    "englishSummary": "When I first worked in a German workshop, a greeting that traveled across the hall just before five puzzled me. Colleagues wished each other a pleasant evening off, even though some still had shopping, childcare or studying to do. There certainly wasn’t a celebration in the usual sense.\n\nOnly later did I understand that the wish was less about how people spent the hours than about a boundary. Until that moment my supervisor could ask why an order wasn’t ready. Afterward I could meet him in the supermarket without owing him an explanation for the delay.\n\nToday I write at the same table where my family has dinner. Nobody calls across the hall when it’s time to finish. Instead, while clearing the table, a glowing message on the screen sometimes reminds me someone somewhere is waiting for a reply.\n\nA friend has therefore made a habit of walking around the block after her last meeting. She calls it her shortest commute and claims she only really comes home the second time she enters her apartment. At first it made me laugh, but now I sometimes join her. We deliberately leave the phone on the desk for those ten minutes.\n\nPerhaps the greeting’s real strength lies in someone else saying it. When I wish someone a pleasant evening off I’m also making a small promise to leave them in peace for the rest of the day. That promise works equally well at the end of a video call.",
    "glossary": [
      {
        "german": "Werkstatt",
        "gender": "die",
        "plural": "Werkstätten",
        "partOfSpeech": "noun",
        "english": "workshop",
        "exampleDe": "Als ich zum ersten Mal in einer deutschen Werkstatt arbeitete, wunderte ich mich über einen Gruß, der kurz vor fünf durch die Halle wanderte.",
        "exampleEn": "When I first worked in a German workshop, a greeting that traveled across the hall just before five puzzled me."
      },
      {
        "german": "Gruß",
        "gender": "der",
        "plural": "Grüße",
        "partOfSpeech": "noun",
        "english": "greeting",
        "exampleDe": "Als ich zum ersten Mal in einer deutschen Werkstatt arbeitete, wunderte ich mich über einen Gruß, der kurz vor fünf durch die Halle wanderte.",
        "exampleEn": "When I first worked in a German workshop, a greeting that traveled across the hall just before five puzzled me."
      },
      {
        "german": "Grenze",
        "gender": "die",
        "plural": "Grenzen",
        "partOfSpeech": "noun",
        "english": "boundary",
        "exampleDe": "Erst später begriff ich, dass der Wunsch weniger mit dem Inhalt der freien Stunden zu tun hatte als mit einer Grenze.",
        "exampleEn": "Only later did I understand that the wish was less about how people spent the hours than about a boundary."
      },
      {
        "german": "Verzögerung",
        "gender": "die",
        "plural": "Verzögerungen",
        "partOfSpeech": "noun",
        "english": "delay",
        "exampleDe": "Danach konnte ich ihm im Supermarkt begegnen, ohne ihm eine Erklärung für die Verzögerung zu schulden.",
        "exampleEn": "Afterward I could meet him in the supermarket without owing him an explanation for the delay."
      },
      {
        "german": "Spaziergang",
        "gender": "der",
        "plural": "Spaziergänge",
        "partOfSpeech": "noun",
        "english": "walk",
        "exampleDe": "Sie nennt diesen Spaziergang ihren kürzesten Arbeitsweg und behauptet, erst beim zweiten Betreten der Wohnung wirklich nach Hause zu kommen.",
        "exampleEn": "She calls it her shortest commute and claims she only really comes home the second time she enters her apartment."
      },
      {
        "german": "sich angewöhnen",
        "english": "to get into the habit of",
        "partOfSpeech": "verb",
        "exampleDe": "Ich habe mir angewöhnt, früh aufzustehen.",
        "exampleEn": "I’ve made a habit of getting up early.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Nach der Arbeit fand regelmäßig ein Fest statt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "The word Feier is not literal here.",
        "proofQuoteDe": "Von einer Feier im üblichen Sinne konnte jedenfalls keine Rede sein."
      },
      {
        "prompt": "Wofür steht der Gruß im Rückblick?",
        "options": [
          "Für eine Einladung",
          "Für eine Belohnung",
          "Für eine Grenze"
        ],
        "correctIndex": 2,
        "explanation": "It marks a transition away from work.",
        "proofQuoteDe": "Erst später begriff ich, dass der Wunsch weniger mit dem Inhalt der freien Stunden zu tun hatte als mit einer Grenze."
      },
      {
        "prompt": "Was bewirkt der Spaziergang?",
        "options": [
          "Die Freundin fühlt sich danach zu Hause.",
          "Sie spart Fahrtkosten.",
          "Sie trifft ihren Chef."
        ],
        "correctIndex": 0,
        "explanation": "Reentering the apartment makes home feel separate.",
        "proofQuoteDe": "Sie nennt diesen Spaziergang ihren kürzesten Arbeitsweg und behauptet, erst beim zweiten Betreten der Wohnung wirklich nach Hause zu kommen."
      },
      {
        "prompt": "Der Gruß enthält für den Erzähler eine Verpflichtung des Sprechers.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "The speaker implicitly promises to respect personal time.",
        "proofQuoteDe": "Wenn ich jemandem einen schönen Feierabend wünsche, verspreche ich damit auch ein kleines bisschen, ihn für den Rest des Tages in Ruhe zu lassen."
      }
    ]
  },
  {
    "id": "b2-studio-06",
    "level": "B2",
    "format": "Editorial",
    "title": "Vier Tage Arbeit, drei Tage frei?",
    "estimatedMinutes": 8,
    "recommendedMode": "Lesen",
    "paragraphs": [
      "Kaum ein Vorschlag zur Zukunft der Arbeit löst in meinem Freundeskreis so unterschiedliche Reaktionen aus wie die Viertagewoche. Während ein befreundeter Ingenieur bereits seine nächste Bergtour plant, fragt sich die Leiterin einer kleinen Buchhandlung, wer am Freitag die Kasse übernehmen soll. Beide stellen eine berechtigte Frage, doch offenbar reden sie über verschiedene Modelle.",
      "Wer seine bisherigen vierzig Stunden auf vier Tage verteilt, gewinnt zwar einen freien Tag, muss aber an den übrigen Tagen deutlich länger arbeiten. Für Eltern, die ihre Kinder zu festen Zeiten aus der Betreuung abholen müssen, kann diese Lösung den Alltag sogar erschweren. Ganz anders sieht die Rechnung aus, wenn die wöchentliche Arbeitszeit bei gleichbleibendem Gehalt tatsächlich sinkt.",
      "Befürworter einer solchen Verkürzung verweisen darauf, dass ausgeruhte Mitarbeiter konzentrierter arbeiten und seltener Fehler machen. In einem Büro, in dem bisher jede Kleinigkeit in einer langen Sitzung besprochen wurde, dürfte sich tatsächlich viel Zeit einsparen lassen. Eine Verkäuferin kann dagegen nicht einfach doppelt so viele Kunden gleichzeitig beraten, ohne dass die Qualität der Beratung darunter leidet.",
      "Trotz dieser Einwände halte ich einen zeitlich begrenzten Versuch für sinnvoll. Statt den Betrieb an einem bestimmten Wochentag ganz zu schließen, könnten die Beschäftigten ihre freien Tage untereinander abstimmen. Voraussetzung dafür wäre allerdings, dass auch Teilzeitkräfte an der Planung beteiligt werden und die zusätzlichen Aufgaben nicht stillschweigend bei ihnen landen.",
      "Nach einem halben Jahr sollte die Entscheidung über eine Fortsetzung nicht allein von den Umsatzzahlen abhängen. Ebenso wichtig wäre es, die tatsächlich geleisteten Überstunden zu erfassen und die Kunden nach ihren Erfahrungen zu fragen. Erst dann zeigt sich, ob der freie Tag wirklich gewonnen oder bloß auf Kosten anderer erkauft wurde."
    ],
    "englishSummary": "Few proposals about the future of work divide my friends like the four-day week. An engineer friend is already planning his next mountain trip while a bookstore manager wonders who will work the register on Friday. Both raise valid questions but seem to be discussing different models.\n\nSpreading forty hours over four days gives you a day off but makes the other days considerably longer. Parents with fixed childcare pickup times might find everyday life even harder. The calculation changes entirely if weekly hours actually fall while pay stays the same.\n\nAdvocates of shorter hours argue that rested staff concentrate better and make fewer mistakes. An office that discusses every detail in long meetings could probably save plenty of time. A salesperson, however, cannot advise twice as many customers at once without sacrificing quality.\n\nDespite these objections I favor a limited trial. Instead of closing the entire business on a particular weekday employees could coordinate their days off. This would require part-time staff to have a say too, so that extra work isn’t quietly passed on to them.\n\nAfter six months the decision to continue should depend on more than sales. Recording actual overtime and asking customers about their experiences would be just as important. Only then will it be clear whether the day off was genuinely gained or bought at someone else’s expense.",
    "glossary": [
      {
        "german": "Freundeskreis",
        "gender": "der",
        "plural": "Freundeskreise",
        "partOfSpeech": "noun",
        "english": "circle of friends",
        "exampleDe": "Kaum ein Vorschlag zur Zukunft der Arbeit löst in meinem Freundeskreis so unterschiedliche Reaktionen aus wie die Viertagewoche.",
        "exampleEn": "Few proposals about the future of work divide my friends like the four-day week."
      },
      {
        "german": "Buchhandlung",
        "gender": "die",
        "plural": "Buchhandlungen",
        "partOfSpeech": "noun",
        "english": "bookstore",
        "exampleDe": "Während ein befreundeter Ingenieur bereits seine nächste Bergtour plant, fragt sich die Leiterin einer kleinen Buchhandlung, wer am Freitag die Kasse übernehmen soll.",
        "exampleEn": "An engineer friend is already planning his next mountain trip while a bookstore manager wonders who will work the register on Friday."
      },
      {
        "german": "Gehalt",
        "gender": "das",
        "plural": "Gehälter",
        "partOfSpeech": "noun",
        "english": "salary",
        "exampleDe": "Ganz anders sieht die Rechnung aus, wenn die wöchentliche Arbeitszeit bei gleichbleibendem Gehalt tatsächlich sinkt.",
        "exampleEn": "The calculation changes entirely if weekly hours actually fall while pay stays the same."
      },
      {
        "german": "Sitzung",
        "gender": "die",
        "plural": "Sitzungen",
        "partOfSpeech": "noun",
        "english": "meeting",
        "exampleDe": "In einem Büro, in dem bisher jede Kleinigkeit in einer langen Sitzung besprochen wurde, dürfte sich tatsächlich viel Zeit einsparen lassen.",
        "exampleEn": "An office that discusses every detail in long meetings could probably save plenty of time."
      },
      {
        "german": "Fortsetzung",
        "gender": "die",
        "plural": "Fortsetzungen",
        "partOfSpeech": "noun",
        "english": "continuation",
        "exampleDe": "Nach einem halben Jahr sollte die Entscheidung über eine Fortsetzung nicht allein von den Umsatzzahlen abhängen.",
        "exampleEn": "After six months the decision to continue should depend on more than sales."
      },
      {
        "german": "stillschweigend",
        "english": "tacitly",
        "partOfSpeech": "adverb",
        "exampleDe": "Alle haben den Vorschlag stillschweigend akzeptiert.",
        "exampleEn": "Everyone tacitly accepted the proposal.",
        "gender": null
      }
    ],
    "questions": [
      {
        "prompt": "Eine Viertagewoche senkt automatisch die Wochenarbeitszeit.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 1,
        "explanation": "The same forty hours can be redistributed.",
        "proofQuoteDe": "Wer seine bisherigen vierzig Stunden auf vier Tage verteilt, gewinnt zwar einen freien Tag, muss aber an den übrigen Tagen deutlich länger arbeiten."
      },
      {
        "prompt": "Wo sieht der Autor Grenzen der Zeitersparnis?",
        "options": [
          "Bei internen Sitzungen",
          "In der Kundenberatung",
          "Bei der Urlaubsplanung"
        ],
        "correctIndex": 1,
        "explanation": "Simultaneous consultations can reduce quality.",
        "proofQuoteDe": "Eine Verkäuferin kann dagegen nicht einfach doppelt so viele Kunden gleichzeitig beraten, ohne dass die Qualität der Beratung darunter leidet."
      },
      {
        "prompt": "Der Betrieb könnte an allen bisherigen Tagen geöffnet bleiben.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correctIndex": 0,
        "explanation": "Staff could rotate their days off.",
        "proofQuoteDe": "Statt den Betrieb an einem bestimmten Wochentag ganz zu schließen, könnten die Beschäftigten ihre freien Tage untereinander abstimmen."
      },
      {
        "prompt": "Was soll zusätzlich ausgewertet werden?",
        "options": [
          "Der Arbeitsweg",
          "Die Zahl der Filialen",
          "Überstunden und Kundenmeinungen"
        ],
        "correctIndex": 2,
        "explanation": "Both staff time and customer experience matter.",
        "proofQuoteDe": "Ebenso wichtig wäre es, die tatsächlich geleisteten Überstunden zu erfassen und die Kunden nach ihren Erfahrungen zu fragen."
      }
    ]
  }
];
