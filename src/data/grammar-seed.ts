import type { CEFRLevel } from "@/types/learning";
type Options = [string, string, string, string];
type Row = [
  sentence: string,
  options: Options,
  answer: 0 | 1 | 2 | 3,
  rule: string,
];
function group(level: CEFRLevel, rows: Row[]) {
  return rows.map(([sentence, options, answer, rule]) => ({
    level,
    sentence,
    options,
    answer,
    rule,
  }));
}
export const grammarSeed = [
  ...group("A1", [
    [
      "Ich nehme ___ Bus zur Arbeit.",
      ["der", "den", "dem", "des"],
      1,
      "Bus is the masculine direct object of nehmen, so der becomes den.",
    ],
    [
      "___ Schlüssel liegt auf dem Tisch.",
      ["Den", "Das", "Die", "Der"],
      3,
      "Schlüssel is the singular masculine subject, so it takes nominative der.",
    ],
    [
      "Mia kauft ___ neue Tasche.",
      ["eine", "ein", "einen", "einem"],
      0,
      "A feminine direct object keeps the indefinite article eine in the accusative.",
    ],
    [
      "Wir suchen ___ Arzt.",
      ["ein", "einem", "einen", "eine"],
      2,
      "Suchen takes a direct object, and masculine ein becomes einen.",
    ],
    [
      "Das ist ___ Foto von meiner Familie.",
      ["eine", "einen", "ein", "einem"],
      2,
      "After sein the complement stays nominative, and Foto is neuter.",
    ],
    [
      "Ich habe heute ___ Zeit.",
      ["keinen", "keine", "kein", "keinem"],
      1,
      "The feminine noun Zeit takes keine in the accusative.",
    ],
    [
      "___ Kinder spielen im Garten.",
      ["Die", "Der", "Das", "Den"],
      0,
      "Kinder is the plural subject, so its definite article is die.",
    ],
    [
      "Kannst du ___ Fenster öffnen?",
      ["der", "den", "dem", "das"],
      3,
      "Fenster is neuter, so the accusative article stays das.",
    ],
    [
      "Hier ist ___ Platz frei.",
      ["einem", "ein", "eine", "einen"],
      1,
      "Platz is the masculine subject of ist and takes nominative ein.",
    ],
    [
      "Sie besucht ___ Bruder in Bonn.",
      ["ihr", "ihre", "ihren", "ihrem"],
      2,
      "The masculine direct object Bruder requires the accusative possessive ihren.",
    ],
  ]),
  ...group("A2", [
    [
      "Ich helfe ___ Nachbarin beim Einkaufen.",
      ["die", "den", "das", "der"],
      3,
      "Helfen takes the dative, so feminine die becomes der.",
    ],
    [
      "Der Laptop steht auf ___ Tisch.",
      ["dem", "den", "der", "das"],
      0,
      "Auf takes the dative for a fixed location, and Tisch is masculine.",
    ],
    [
      "Ich stelle die Tasse auf ___ Tisch.",
      ["dem", "der", "den", "des"],
      2,
      "Placing the cup onto a surface expresses a destination, so auf takes the accusative.",
    ],
    [
      "Wir fahren mit ___ Zug nach Hamburg.",
      ["den", "dem", "der", "das"],
      1,
      "Mit always takes the dative, giving dem Zug.",
    ],
    [
      "Das Bild hängt an ___ Wand.",
      ["die", "den", "dem", "der"],
      3,
      "An describes the picture’s location here and takes the feminine dative der.",
    ],
    [
      "Er hängt die Jacke an ___ Haken neben der Tür.",
      ["den", "dem", "der", "das"],
      0,
      "The jacket changes location, so an takes the masculine accusative den.",
    ],
    [
      "Das Spielzeug gehört ___ Kindern.",
      ["die", "der", "den", "dem"],
      2,
      "Gehören takes the dative, and the plural article is den.",
    ],
    [
      "Wir gehen heute in ___ Kino.",
      ["dem", "das", "den", "der"],
      1,
      "In marks a destination here and takes the neuter accusative das.",
    ],
    [
      "Die Katze schläft unter ___ Bett.",
      ["das", "den", "der", "dem"],
      3,
      "Unter takes the dative for the cat’s fixed position.",
    ],
    [
      "Seit ___ Woche lerne ich Deutsch.",
      ["einer", "eine", "einen", "einem"],
      0,
      "Seit requires the dative, so eine Woche becomes einer Woche.",
    ],
  ]),
  ...group("B1", [
    [
      "Das ist die Kollegin, ___ ich gestern gesprochen habe.",
      ["mit die", "mit den", "mit der", "mit dem"],
      2,
      "Mit takes the dative, so the feminine singular relative pronoun for die Kollegin is der.",
    ],
    [
      "Kannst du mir sagen, wann ___?",
      [
        "fährt der Zug ab",
        "der Zug abfährt",
        "der Zug fährt ab",
        "abfährt der Zug",
      ],
      1,
      "In an indirect question the separable verb stays together at the end.",
    ],
    [
      "Obwohl es regnet, ___ wir spazieren.",
      ["gehen", "wir gehen", "zu gehen", "gegangen"],
      0,
      "An opening subordinate clause fills the first position, so the main verb comes next.",
    ],
    [
      "Die Brücke wird gerade ___.",
      ["reparieren", "reparierte", "reparierend", "repariert"],
      3,
      "The present process passive combines werden with the past participle.",
    ],
    [
      "Die Pakete ___ gestern geliefert.",
      ["wurde", "wurden", "wird", "worden"],
      1,
      "The past passive uses wurden with a plural subject.",
    ],
    [
      "Die Rechnung ist bereits bezahlt ___.",
      ["geworden", "werden", "worden", "wurde"],
      2,
      "The perfect passive uses sein, a past participle and worden.",
    ],
    [
      "Wenn ich mehr Zeit hätte, ___ ich öfter reisen.",
      ["würde", "wäre", "hätte", "würden"],
      0,
      "The hypothetical result uses würde with the infinitive reisen.",
    ],
    [
      "___ Sie mir bitte helfen?",
      ["Könntest", "Könnte", "Könntet", "Könnten"],
      3,
      "The polite request uses Konjunktiv II with the formal subject Sie.",
    ],
    [
      "An deiner Stelle ___ ich vorsichtiger.",
      ["würdet", "wäre", "hätte", "wären"],
      1,
      "For hypothetical states with ich, the Konjunktiv II form of sein is wäre.",
    ],
    [
      "Sie sagt, dass sie morgen früh ___.",
      ["muss aufstehen", "steht auf muss", "aufstehen muss", "muss steht auf"],
      2,
      "In a subordinate clause the finite modal verb follows the infinitive.",
    ],
  ]),
  ...group("B2", [
    [
      "Wir müssen heute eine Entscheidung ___.",
      ["machen", "stellen", "geben", "treffen"],
      3,
      "The fixed expression for making a decision is eine Entscheidung treffen.",
    ],
    [
      "Der Ausschuss zieht eine Änderung in ___.",
      ["Betracht", "Frage", "Anspruch", "Verfügung"],
      0,
      "The expression etwas in Betracht ziehen means to consider something.",
    ],
    [
      "Bei der Planung nehmen wir ___ auf Familien.",
      ["Abstand", "Kontakt", "Rücksicht", "Abschied"],
      2,
      "Rücksicht auf jemanden nehmen means to take someone’s needs into account.",
    ],
    [
      "Die Beratung können Sie kostenlos in Anspruch ___.",
      ["setzen", "nehmen", "treffen", "leisten"],
      1,
      "The expression eine Leistung in Anspruch nehmen means to use a service.",
    ],
    [
      "Die Stadt muss Maßnahmen gegen den Lärm ___.",
      ["stellen", "führen", "bringen", "ergreifen"],
      3,
      "The standard collocation for taking measures is Maßnahmen ergreifen.",
    ],
    [
      "Nach der ___ des Vertrags begann die Zusammenarbeit.",
      ["Unterzeichnung", "unterzeichnen", "unterzeichnet", "unterzeichnete"],
      0,
      "The article der and the genitive complement require the noun Unterzeichnung.",
    ],
    [
      "Das regelmäßige ___ verbessert die Aussprache.",
      ["vorlesen", "vorgelesen", "Vorlesen", "vorliest"],
      2,
      "An infinitive used as a noun is capitalised and takes neuter das.",
    ],
    [
      "Wegen der ___ der Preise sinkt die Nachfrage.",
      ["steigen", "Erhöhung", "erhöht", "erhöhen"],
      1,
      "Erhöhung turns the action erhöhen into a feminine noun with a genitive complement.",
    ],
    [
      "Zur ___ von Missverständnissen fassen wir alles schriftlich zusammen.",
      ["vermeiden", "vermieden", "vermeidbar", "Vermeidung"],
      3,
      "Zur combines zu and der and introduces the feminine noun Vermeidung.",
    ],
    [
      "Die ___ am Seminar ist kostenlos.",
      ["Teilnahme", "teilnehmen", "teilnehmend", "teilgenommen"],
      0,
      "The noun Teilnahme retains the preposition an with the dative from teilnehmen an.",
    ],
  ]),
];
