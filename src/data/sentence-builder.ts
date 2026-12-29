import type { CEFRLevel } from "@/types/learning";

// Keep punctuation on its phrase so learners can focus on clause structure.
function set(level: CEFRLevel, rows: [string, string, string, string][]) {
  return rows.map(([rule, english, order, explanation]) => ({
    level,
    rule,
    english,
    chips: order.split("|"),
    explanation,
  }));
}

export const sentences = [
  ...set("A1", [
    [
      "V2",
      "I live in Berlin.",
      "Ich|wohne|in Berlin.",
      "The subject occupies the first position. The conjugated verb wohne takes the second.",
    ],
    [
      "Time first",
      "Tomorrow I’m going to Hamburg.",
      "Morgen|fahre|ich|nach Hamburg.",
      "Morgen fills the first position, so fahre comes before ich.",
    ],
    [
      "V2 inversion",
      "On Monday we have German class.",
      "Am Montag|haben|wir|Deutschunterricht.",
      "Am Montag is one unit. Follow it with haben, then the subject wir.",
    ],
    [
      "Yes/no question",
      "Are you coming to the party?",
      "Kommst|du|zur Party?",
      "Begin a yes/no question with the conjugated verb and follow it with the subject.",
    ],
    [
      "W-question",
      "Where does your brother live?",
      "Wo|wohnt|dein Bruder?",
      "Wo asks for the location. The finite verb comes between wo and the subject.",
    ],
    [
      "Modal bracket",
      "I have to work today.",
      "Ich|muss|heute|arbeiten.",
      "Muss takes position two. The infinitive arbeiten closes the bracket.",
    ],
    [
      "Modal question",
      "Can you help me?",
      "Kannst|du|mir|helfen?",
      "In a yes/no question the modal comes first, but helfen stays last.",
    ],
    [
      "Separable prefix",
      "I get up at seven.",
      "Ich|stehe|um sieben Uhr|auf.",
      "Aufstehen splits into stehe in second position and auf at the end.",
    ],
    [
      "Time + prefix",
      "Tonight I’ll call my mother.",
      "Heute Abend|rufe|ich|meine Mutter|an.",
      "Place rufe after the time phrase, then ich. The prefix an closes the sentence.",
    ],
    [
      "W-question",
      "When does the train leave?",
      "Wann|fährt|der Zug|ab?",
      "Wann takes first position, fährt takes second and ab stays at the end.",
    ],
  ]),
  ...set("A2", [
    [
      "Perfekt",
      "We bought bread yesterday.",
      "Wir|haben|gestern Brot|gekauft.",
      "Haben carries the tense in position two. Gekauft closes the verb bracket.",
    ],
    [
      "Perfekt inversion",
      "Last night I came home late.",
      "Gestern Abend|bin|ich|spät nach Hause|gekommen.",
      "After the time phrase put bin before ich and gekommen at the end.",
    ],
    [
      "Weil clause",
      "I’m staying home because I’m sick.",
      "Ich bleibe zu Hause,|weil|ich krank|bin.",
      "Weil introduces a dependent clause, sending bin to the end.",
    ],
    [
      "Dass clause",
      "She says that the train has already left.",
      "Sie sagt,|dass|der Zug schon|abgefahren|ist.",
      "In a dass clause the participle comes before the finite auxiliary ist.",
    ],
    [
      "Wenn first",
      "If it rains, we’ll take the bus.",
      "Wenn|es|regnet,|nehmen|wir|den Bus.",
      "The whole wenn clause fills position one. The main verb nehmen follows the comma.",
    ],
    [
      "Two nouns",
      "I give the child a book.",
      "Ich|gebe|dem Kind|ein Buch.",
      "In neutral order the dative recipient dem Kind precedes the accusative object ein Buch.",
    ],
    [
      "Two pronouns",
      "I’ll give it to him.",
      "Ich|gebe|es|ihm.",
      "With two unstressed object pronouns, put accusative es before dative ihm.",
    ],
    [
      "Pronoun first",
      "She shows it to the teacher.",
      "Sie|zeigt|es|der Lehrerin.",
      "The unstressed accusative pronoun es comes before the dative noun phrase.",
    ],
    [
      "Direction",
      "I put the key on the table.",
      "Ich|lege|den Schlüssel|auf den Tisch.",
      "The destination follows the object. Auf takes the accusative for this change of location.",
    ],
    [
      "Location first",
      "The key is on the table. Start with the location.",
      "Auf dem Tisch|liegt|der Schlüssel.",
      "The location takes the dative and fills the first slot. Liegt comes before the subject.",
    ],
  ]),
  ...set("B1", [
    [
      "TeKaMoLo",
      "I’m going to Bonn by train tomorrow because of the strike.",
      "Ich fahre|morgen|wegen des Streiks|mit dem Zug|nach Bonn.",
      "The neutral sequence here is time, reason, means and destination.",
    ],
    [
      "TeKaMoLo",
      "She walked to the office yesterday because of the snow.",
      "Sie ging|gestern|wegen des Schnees|zu Fuß|ins Büro.",
      "Put gestern before the reason, then give the manner zu Fuß and the destination.",
    ],
    [
      "Obwohl",
      "Although I’m tired, I keep studying.",
      "Obwohl|ich|müde bin,|lerne|ich weiter.",
      "Obwohl sends bin to the end of its clause. The main clause starts with lerne.",
    ],
    [
      "Trotzdem",
      "It’s raining. Nevertheless, we’re going for a walk.",
      "Es regnet.|Trotzdem|gehen|wir|spazieren.",
      "Trotzdem occupies position one in a main clause, so gehen precedes wir.",
    ],
    [
      "Relative clause",
      "That’s the woman who helped me.",
      "Das ist die Frau,|die|mir|geholfen|hat.",
      "Die refers to Frau and acts as the subject. The finite auxiliary hat comes last.",
    ],
    [
      "Relative clause",
      "The city where I live is growing rapidly.",
      "Die Stadt,|in der|ich|wohne,|wächst|schnell.",
      "Keep in der together. Wohne ends the inserted relative clause before the main verb wächst.",
    ],
    [
      "Purpose",
      "I’m saving money to buy a bicycle.",
      "Ich spare Geld,|um|ein Fahrrad|zu kaufen.",
      "Both actions have the same subject. Um opens the purpose clause and zu kaufen ends it.",
    ],
    [
      "Separable infinitive",
      "She goes to bed early to get up on time.",
      "Sie geht früh ins Bett,|um|pünktlich|aufzustehen.",
      "In the infinitive of aufstehen, zu goes between the prefix and the stem.",
    ],
    [
      "Modal passive",
      "The application must be checked today.",
      "Der Antrag|muss|heute|geprüft|werden.",
      "Muss is finite. The passive infinitive consists of geprüft followed by werden.",
    ],
    [
      "Passive clause",
      "I know that the door has to be repaired.",
      "Ich weiß,|dass|die Tür|repariert|werden|muss.",
      "In a dependent clause the finite modal muss follows the entire passive infinitive.",
    ],
  ]),
  ...set("B2", [
    [
      "Je … desto",
      "The sooner we plan, the more time we save.",
      "Je früher|wir|planen,|desto mehr Zeit|sparen|wir.",
      "Planen ends the je clause. Desto mehr Zeit occupies one slot before sparen.",
    ],
    [
      "Je … umso",
      "The higher the rents rise, the fewer people can stay.",
      "Je höher|die Mieten|steigen,|umso weniger Menschen|können|bleiben.",
      "The umso phrase is the subject. Follow it with the finite modal and then the infinitive.",
    ],
    [
      "Partizip II",
      "The report submitted by the board yesterday raises questions.",
      "Der|gestern|vom Vorstand|vorgelegte|Bericht|wirft Fragen auf.",
      "Place the time and agent inside the noun phrase before the inflected participle vorgelegte.",
    ],
    [
      "Partizip I",
      "The rapidly rising costs are putting a strain on households.",
      "Die|rasch|steigenden|Kosten|belasten|die Haushalte.",
      "Rasch modifies steigenden. The entire extended subject comes before belasten.",
    ],
    [
      "Konjunktiv I",
      "The minister says the reform is necessary.",
      "Die Ministerin erklärt,|die Reform|sei|notwendig.",
      "Without dass, reported speech keeps main-clause order with sei in second position.",
    ],
    [
      "Reported past",
      "He reports that he submitted the application.",
      "Er berichtet,|dass|er den Antrag|eingereicht|habe.",
      "The reported past uses the participle plus Konjunktiv I. Dass puts habe last.",
    ],
    [
      "Konjunktiv II",
      "Had we known that, we would have acted differently.",
      "Hätten|wir|das gewusst,|hätten|wir anders|gehandelt.",
      "A hypothetical condition without wenn begins with hätten. The result clause also starts with its finite verb.",
    ],
    [
      "Formal collocation",
      "We must consider an alternative.",
      "Wir|müssen|eine Alternative|in Betracht|ziehen.",
      "The object precedes in Betracht ziehen. The modal sends ziehen to the end.",
    ],
    [
      "Formal passive",
      "The funds will be made available to the municipalities.",
      "Die Mittel|werden|den Gemeinden|zur Verfügung|gestellt.",
      "The dative recipient goes inside the passive bracket before zur Verfügung gestellt.",
    ],
    [
      "Formal collocation",
      "The committee demands that we take residents into account.",
      "Der Ausschuss fordert,|dass|wir|auf die Anwohner|Rücksicht|nehmen.",
      "In this neutral order the auf phrase precedes Rücksicht. Dass sends nehmen to the end.",
    ],
  ]),
];
