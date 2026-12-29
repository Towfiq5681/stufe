import type { CEFRLevel } from "@/types/learning";
export type DictationItem = {
  id: string;
  level: CEFRLevel;
  focusTag: string;
  german: string;
  english: string;
  trapNote: string;
};
export const dictation: DictationItem[] = [
  {
    id: "dictation-a1-01",
    level: "A1",
    focusTag: "Clock time",
    german: "Der Zug fährt um 14:30 Uhr ab.",
    english: "The train departs at 2:30 p.m.",
    trapNote:
      "Listen for vierzehn Uhr dreißig. Write the time in digits followed by Uhr.",
  },
  {
    id: "dictation-a1-02",
    level: "A1",
    focusTag: "Teen or tens",
    german: "Die Fahrkarte kostet siebzehn Euro.",
    english: "The ticket costs seventeen euros.",
    trapNote:
      "The final zehn means seventeen. Siebzig ends in zig and means seventy.",
  },
  {
    id: "dictation-a1-03",
    level: "A1",
    focusTag: "Teen or tens",
    german: "Meine Oma wird morgen siebzig.",
    english: "My grandma turns seventy tomorrow.",
    trapNote:
      "Listen for the short ending zig rather than the long vowel in zehn.",
  },
  {
    id: "dictation-a1-04",
    level: "A1",
    focusTag: "ei and ie",
    german: "Meine Schwester liest ein Buch.",
    english: "My sister is reading a book.",
    trapNote: "Meine and ein have the gliding ei sound. Liest has a long ie.",
  },
  {
    id: "dictation-a1-05",
    level: "A1",
    focusTag: "Umlauts",
    german: "Heute ist es schon schön warm.",
    english: "It’s already nice and warm today.",
    trapNote: "Schon means already. Round your lips for the ö in schön.",
  },
  {
    id: "dictation-a1-06",
    level: "A1",
    focusTag: "Articles",
    german: "Der Schlüssel liegt auf dem Tisch.",
    english: "The key is on the table.",
    trapNote: "Listen for der before Schlüssel and the final m in dem.",
  },
  {
    id: "dictation-a1-07",
    level: "A1",
    focusTag: "Articles",
    german: "Die Frau öffnet das Fenster.",
    english: "The woman opens the window.",
    trapNote: "Die goes with Frau. The neuter object Fenster takes das.",
  },
  {
    id: "dictation-a1-08",
    level: "A1",
    focusTag: "Polite requests",
    german: "Können Sie mir bitte helfen?",
    english: "Could you please help me?",
    trapNote: "Write formal Sie with a capital S and keep the ö in können.",
  },
  {
    id: "dictation-a1-09",
    level: "A1",
    focusTag: "Long vowels",
    german: "Wir wohnen in der Nähe vom See.",
    english: "We live near the lake.",
    trapNote:
      "The h in wohnen and Nähe marks a long vowel. See ends with double e.",
  },
  {
    id: "dictation-a1-10",
    level: "A1",
    focusTag: "Street names",
    german: "Die Straße ist sehr groß.",
    english: "The street is very big.",
    trapNote: "Straße and groß both use ß after a long vowel.",
  },
  {
    id: "dictation-a2-01",
    level: "A2",
    focusTag: "Case endings",
    german: "Ich zeige dem Gast den Garten.",
    english: "I show the guest the garden.",
    trapNote: "The recipient takes dem. The thing shown takes den.",
  },
  {
    id: "dictation-a2-02",
    level: "A2",
    focusTag: "Case endings",
    german: "Wir warten vor dem Eingang auf den Bus.",
    english: "We’re waiting for the bus outside the entrance.",
    trapNote: "Location takes dem here. Warten auf takes the accusative den.",
  },
  {
    id: "dictation-a2-03",
    level: "A2",
    focusTag: "Perfekt",
    german: "Gestern habe ich frisches Brot gekauft.",
    english: "Yesterday I bought fresh bread.",
    trapNote: "Listen for the unstressed ge and the final t in gekauft.",
  },
  {
    id: "dictation-a2-04",
    level: "A2",
    focusTag: "Perfekt",
    german: "Meine Eltern sind nach Köln gefahren.",
    english: "My parents went to Cologne.",
    trapNote:
      "Travel to a destination takes sind here. The participle ends in en.",
  },
  {
    id: "dictation-a2-05",
    level: "A2",
    focusTag: "Separable verbs",
    german: "Rufst du mich nach dem Essen an?",
    english: "Will you call me after the meal?",
    trapNote: "The final an belongs to anrufen. Listen beyond Essen.",
  },
  {
    id: "dictation-a2-06",
    level: "A2",
    focusTag: "Separable verbs",
    german: "Ich habe die Kinder vom Bahnhof abgeholt.",
    english: "I picked the children up from the train station.",
    trapNote: "In abgeholt the ge sits between ab and holt.",
  },
  {
    id: "dictation-a2-07",
    level: "A2",
    focusTag: "Verb-final clauses",
    german: "Ich bleibe zu Hause, weil ich Fieber habe.",
    english: "I’m staying home because I have a fever.",
    trapNote: "Weil sends habe to the end. Do not drop the quiet final e.",
  },
  {
    id: "dictation-a2-08",
    level: "A2",
    focusTag: "Verb-final clauses",
    german: "Sie sagt, dass sie später kommt.",
    english: "She says she’ll come later.",
    trapNote: "The conjunction dass has double s. Kommt closes the clause.",
  },
  {
    id: "dictation-a2-09",
    level: "A2",
    focusTag: "Appointment time",
    german: "Der Termin ist um Viertel nach acht.",
    english: "The appointment is at a quarter past eight.",
    trapNote: "Nach means past the hour. Viertel vor acht would be 7:45.",
  },
  {
    id: "dictation-a2-10",
    level: "A2",
    focusTag: "Appointment change",
    german: "Könnten wir den Termin auf Freitag verschieben?",
    english: "Could we move the appointment to Friday?",
    trapNote:
      "The polite form könnten has ö. Listen for the unstressed ver in verschieben.",
  },
  {
    id: "dictation-b1-01",
    level: "B1",
    focusTag: "Adjective endings",
    german: "Ich arbeite mit einem neuen Kollegen zusammen.",
    english: "I work with a new colleague.",
    trapNote:
      "Mit requires the dative. Listen for em in einem and en in both neuen and Kollegen.",
  },
  {
    id: "dictation-b1-02",
    level: "B1",
    focusTag: "Adjective endings",
    german: "Trotz des schlechten Wetters gingen wir spazieren.",
    english: "Despite the bad weather we went for a walk.",
    trapNote:
      "After trotz des, listen for the weak adjective ending en and the genitive s on Wetters.",
  },
  {
    id: "dictation-b1-03",
    level: "B1",
    focusTag: "Relative pronouns",
    german: "Das ist die Wohnung, in der wir früher gelebt haben.",
    english: "That’s the apartment we used to live in.",
    trapNote: "The location in der refers to die Wohnung. Haben comes last.",
  },
  {
    id: "dictation-b1-04",
    level: "B1",
    focusTag: "Relative pronouns",
    german: "Die Leute, denen ich geholfen habe, wohnen nebenan.",
    english: "The people I helped live next door.",
    trapNote:
      "Helfen requires the dative. The plural relative pronoun is denen.",
  },
  {
    id: "dictation-b1-05",
    level: "B1",
    focusTag: "Passive voice",
    german: "Die Brücke wird im Herbst repariert.",
    english: "The bridge will be repaired in the fall.",
    trapNote:
      "Listen for wird before the time phrase. Repariert has no extra ge.",
  },
  {
    id: "dictation-b1-06",
    level: "B1",
    focusTag: "Past passive",
    german: "Die Unterlagen wurden gestern per Post verschickt.",
    english: "The documents were sent by mail yesterday.",
    trapNote:
      "Wurden signals past passive. Würden with an umlaut would change the meaning.",
  },
  {
    id: "dictation-b1-07",
    level: "B1",
    focusTag: "Konjunktiv II",
    german: "An deiner Stelle würde ich früher losfahren.",
    english: "If I were you, I’d leave earlier.",
    trapNote: "Keep the ü in würde. Losfahren stays together at the end.",
  },
  {
    id: "dictation-b1-08",
    level: "B1",
    focusTag: "Unreal wishes",
    german: "Wenn ich mehr Zeit hätte, könnte ich öfter kochen.",
    english: "If I had more time, I could cook more often.",
    trapNote:
      "Listen for the umlauts in hätte and könnte and the inversion after the comma.",
  },
  {
    id: "dictation-b1-09",
    level: "B1",
    focusTag: "Prepositional verbs",
    german: "Nimmst du an der Besprechung teil?",
    english: "Are you taking part in the meeting?",
    trapNote:
      "Teilnehmen an takes the dative. Match nimmst with the final teil.",
  },
  {
    id: "dictation-b1-10",
    level: "B1",
    focusTag: "Prepositional verbs",
    german: "Wir freuen uns auf den gemeinsamen Ausflug.",
    english: "We’re looking forward to the trip together.",
    trapNote:
      "Freuen auf takes the accusative. Listen for den and the en on gemeinsamen.",
  },
  {
    id: "dictation-b2-01",
    level: "B2",
    focusTag: "Nominalization",
    german: "Aufgrund der steigenden Mieten ziehen viele Familien ins Umland.",
    english: "Rising rents are driving many families to the surrounding area.",
    trapNote:
      "Aufgrund introduces a genitive phrase. Hear the en ending on steigenden.",
  },
  {
    id: "dictation-b2-02",
    level: "B2",
    focusTag: "Nominalization",
    german: "Nach Abschluss der Verhandlungen wurde der Vertrag unterzeichnet.",
    english: "The contract was signed after negotiations concluded.",
    trapNote:
      "Abschluss is a noun. The unstressed prefix in unterzeichnet has no ge.",
  },
  {
    id: "dictation-b2-03",
    level: "B2",
    focusTag: "Double connectors",
    german: "Je länger wir warten, desto teurer wird die Umsetzung.",
    english: "The longer we wait, the more expensive implementation becomes.",
    trapNote:
      "Warten ends the je clause. The comparative teurer is followed immediately by wird.",
  },
  {
    id: "dictation-b2-04",
    level: "B2",
    focusTag: "Double connectors",
    german:
      "Der Vorschlag ist weder finanziell tragbar noch politisch durchsetzbar.",
    english:
      "The proposal is neither financially viable nor politically feasible.",
    trapNote:
      "Weder predicts noch. Both adjectives end in the quiet syllable bar.",
  },
  {
    id: "dictation-b2-05",
    level: "B2",
    focusTag: "Formal collocations",
    german: "Wir müssen die langfristigen Folgen in Betracht ziehen.",
    english: "We must consider the long-term consequences.",
    trapNote:
      "In Betracht ziehen forms one expression. Capitalize the noun Betracht.",
  },
  {
    id: "dictation-b2-06",
    level: "B2",
    focusTag: "Formal collocations",
    german: "Die Gewerkschaft übte Kritik an den geplanten Kürzungen.",
    english: "The union criticized the planned cuts.",
    trapNote:
      "Kritik üben takes an with the dative. Listen for the plural endings in den geplanten Kürzungen.",
  },
  {
    id: "dictation-b2-07",
    level: "B2",
    focusTag: "Reported speech",
    german: "Die Ministerin erklärte, die Lage sei unter Kontrolle.",
    english: "The minister said the situation was under control.",
    trapNote:
      "Sei marks reported speech. The ei sound distinguishes it from sie.",
  },
  {
    id: "dictation-b2-08",
    level: "B2",
    focusTag: "Reported speech",
    german: "Laut dem Sprecher habe es keine weiteren Beschwerden gegeben.",
    english:
      "According to the spokesperson, there had been no further complaints.",
    trapNote:
      "Habe and gegeben frame the reported past event. Keep the en on weiteren.",
  },
  {
    id: "dictation-b2-09",
    level: "B2",
    focusTag: "Workplace language",
    german:
      "Bitte stellen Sie uns die überarbeiteten Unterlagen zur Verfügung.",
    english: "Please make the revised documents available to us.",
    trapNote:
      "Listen for the full ending of überarbeiteten and the contracted zur before Verfügung.",
  },
  {
    id: "dictation-b2-10",
    level: "B2",
    focusTag: "Formal requests",
    german:
      "Wir wären Ihnen dankbar, wenn Sie den Eingang schriftlich bestätigen könnten.",
    english: "We would appreciate it if you could confirm receipt in writing.",
    trapNote:
      "The polite forms wären and könnten both carry umlauts. Capitalize Ihnen and Sie.",
  },
];
