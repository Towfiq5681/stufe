import type { CEFRLevel } from "@/types/learning";

export type OutputPrompt = {
  id: string;
  level: CEFRLevel;
  title: string;
  promptDe: string;
  promptEn: string;
  bullets: string[];
  targetMinutes: number;
  redemittel: string[];
} & (
  | { mode: "writing"; targetWords: number }
  | { mode: "speaking"; targetWords?: never }
);

export const outputPrompts: OutputPrompt[] = [
  {
    id: "treffen",
    level: "A1",
    mode: "writing",
    title: "Treffen im Café",
    promptDe:
      "Schreiben Sie Ihrer Freundin Mia eine Nachricht mit 30–40 Wörtern. Sie möchten am Samstag mit ihr frühstücken.",
    promptEn:
      "Write Mia a 30–40 word message inviting her to breakfast on Saturday.",
    bullets: [
      "Laden Sie Mia ein.",
      "Nennen Sie Uhrzeit und Treffpunkt.",
      "Fragen Sie, ob sie Zeit hat.",
    ],
    targetWords: 35,
    targetMinutes: 10,
    redemittel: [
      "Hallo Mia,",
      "Hast du am Samstag Zeit?",
      "Wir können",
      "Bis bald!",
    ],
  },
  {
    id: "verspaetung",
    level: "A1",
    mode: "writing",
    title: "Der Bus kommt zu spät",
    promptDe:
      "Ihr Bus hat Verspätung. Schreiben Sie Ihrem Freund Ben eine Nachricht mit 30–40 Wörtern.",
    promptEn: "Your bus is late. Write Ben a 30–40 word message.",
    bullets: [
      "Entschuldigen Sie sich.",
      "Sagen Sie, wo Sie gerade sind.",
      "Schreiben Sie, wann Sie kommen.",
    ],
    targetWords: 35,
    targetMinutes: 10,
    redemittel: [
      "Lieber Ben,",
      "Es tut mir leid.",
      "Ich bin noch",
      "Ich komme um",
    ],
  },
  {
    id: "vorstellung",
    level: "A1",
    mode: "speaking",
    title: "Das bin ich",
    promptDe:
      "Stellen Sie sich im Deutschkurs vor. Sprechen Sie etwa zwei Minuten.",
    promptEn: "Introduce yourself to your German class in about two minutes.",
    bullets: [
      "Wie heißen Sie und woher kommen Sie?",
      "Wo wohnen Sie jetzt?",
      "Was machen Sie gern in Ihrer Freizeit?",
    ],
    targetMinutes: 2,
    redemittel: [
      "Ich heiße",
      "Ich komme aus",
      "Jetzt wohne ich in",
      "In meiner Freizeit",
    ],
  },
  {
    id: "markt",
    level: "A1",
    mode: "speaking",
    title: "Auf dem Wochenmarkt",
    promptDe:
      "Sie kaufen auf dem Markt ein. Spielen Sie mit einem Partner zwei Minuten lang das Gespräch am Obststand.",
    promptEn: "Role-play a two-minute conversation with a fruit seller.",
    bullets: [
      "Begrüßen Sie den Verkäufer.",
      "Sagen Sie, welches Obst Sie möchten und wie viel.",
      "Fragen Sie nach dem Preis.",
      "Bezahlen Sie und verabschieden Sie sich.",
    ],
    targetMinutes: 2,
    redemittel: [
      "Guten Morgen!",
      "Ich hätte gern",
      "Was kostet das?",
      "Vielen Dank und auf Wiedersehen!",
    ],
  },
  {
    id: "kurs",
    level: "A2",
    mode: "writing",
    title: "Ein Kurs am Abend",
    promptDe:
      "Sie möchten einen Kochkurs besuchen. Schreiben Sie der Kochschule eine E-Mail mit 50–60 Wörtern.",
    promptEn:
      "Write a 50–60 word email to a cooking school about joining a course.",
    bullets: [
      "Sagen Sie, was Sie kochen lernen möchten.",
      "Erklären Sie, wann Sie Zeit haben.",
      "Fragen Sie nach dem Preis und der Anmeldung.",
    ],
    targetWords: 55,
    targetMinutes: 15,
    redemittel: [
      "Sehr geehrte Damen und Herren,",
      "Ich interessiere mich für",
      "Unter der Woche",
      "Wie kann ich mich anmelden?",
      "Mit freundlichen Grüßen",
    ],
  },
  {
    id: "umzug",
    level: "A2",
    mode: "writing",
    title: "Hilfe beim Umzug",
    promptDe:
      "Sie ziehen bald um. Schreiben Sie Ihrer Freundin Lena eine E-Mail mit 50–60 Wörtern und bitten Sie um Hilfe.",
    promptEn: "Write Lena a 50–60 word email asking her to help you move.",
    bullets: [
      "Beschreiben Sie kurz die neue Wohnung.",
      "Nennen Sie den Umzugstermin.",
      "Erklären Sie, wobei Sie Hilfe brauchen.",
      "Schlagen Sie etwas für den Abend vor.",
    ],
    targetWords: 55,
    targetMinutes: 15,
    redemittel: [
      "Liebe Lena,",
      "Nächste Woche",
      "Kannst du mir helfen?",
      "Danach können wir",
      "Liebe Grüße",
    ],
  },
  {
    id: "arbeitsweg",
    level: "A2",
    mode: "speaking",
    title: "Mein täglicher Weg",
    promptDe:
      "Erzählen Sie im Kurs zwei bis drei Minuten lang von Ihrem Weg zur Arbeit oder zum Unterricht.",
    promptEn:
      "Talk for two to three minutes about your journey to work or class.",
    bullets: [
      "Wann gehen Sie los?",
      "Wie kommen Sie ans Ziel?",
      "Was machen Sie unterwegs?",
      "Was tun Sie bei schlechtem Wetter?",
    ],
    targetMinutes: 3,
    redemittel: [
      "Jeden Morgen",
      "Zuerst",
      "Dann steige ich um.",
      "Wenn es regnet,",
    ],
  },
  {
    id: "sonntag",
    level: "A2",
    mode: "speaking",
    title: "Ein freier Sonntag",
    promptDe:
      "Beschreiben Sie zwei bis drei Minuten lang einen typischen Sonntag mit Ihrer Familie oder Ihren Freunden.",
    promptEn:
      "Describe a typical Sunday with family or friends in two to three minutes.",
    bullets: [
      "Wie beginnt Ihr Sonntag?",
      "Mit wem verbringen Sie den Nachmittag?",
      "Was machen Sie abends besonders gern?",
    ],
    targetMinutes: 3,
    redemittel: [
      "Am Sonntag",
      "Nach dem Frühstück",
      "Am Nachmittag",
      "Zum Schluss",
    ],
  },
  {
    id: "handy",
    level: "B1",
    mode: "writing",
    title: "Handys am Esstisch",
    promptDe:
      "Im Kursforum diskutieren Sie über Handys beim gemeinsamen Essen. Schreiben Sie einen Beitrag mit 80–100 Wörtern.",
    promptEn:
      "Write an 80–100 word class forum post about using phones during meals.",
    bullets: [
      "Schildern Sie eine eigene Erfahrung.",
      "Erklären Sie Ihre Meinung.",
      "Schlagen Sie eine Regel für gemeinsame Mahlzeiten vor.",
    ],
    targetWords: 90,
    targetMinutes: 25,
    redemittel: [
      "Meiner Meinung nach",
      "Bei uns zu Hause",
      "Ein Grund dafür ist, dass",
      "Deshalb schlage ich vor, dass",
    ],
  },
  {
    id: "praktikum",
    level: "B1",
    mode: "writing",
    title: "Termin im Praktikum",
    promptDe:
      "Sie können am ersten Praktikumstag erst mittags kommen. Schreiben Sie Ihrer Betreuerin Frau Roth eine E-Mail mit 80–100 Wörtern.",
    promptEn:
      "Write your supervisor Ms Roth an 80–100 word email about arriving at noon on your first internship day.",
    bullets: [
      "Entschuldigen Sie sich für die Änderung.",
      "Begründen Sie Ihre Verspätung.",
      "Schlagen Sie vor, wie Sie die Zeit nachholen.",
      "Bitten Sie um eine kurze Rückmeldung.",
    ],
    targetWords: 90,
    targetMinutes: 25,
    redemittel: [
      "Sehr geehrte Frau Roth,",
      "Leider kann ich",
      "Wäre es möglich,",
      "Ich freue mich auf Ihre Antwort.",
      "Mit freundlichen Grüßen",
    ],
  },
  {
    id: "stadt",
    level: "B1",
    mode: "speaking",
    title: "Stadt oder Land?",
    promptDe:
      "Halten Sie einen dreiminütigen Kurzvortrag darüber, wo man besser lebt.",
    promptEn:
      "Give a three-minute talk on whether it is better to live in the city or the countryside.",
    bullets: [
      "Stellen Sie das Thema vor.",
      "Beschreiben Sie Ihre eigene Wohnsituation.",
      "Vergleichen Sie Vor- und Nachteile beider Wohnorte.",
      "Begründen Sie Ihre persönliche Entscheidung.",
    ],
    targetMinutes: 3,
    redemittel: [
      "Heute geht es um",
      "Aus eigener Erfahrung",
      "Auf dem Land dagegen",
      "Zum Schluss möchte ich betonen, dass",
    ],
  },
  {
    id: "sprachen",
    level: "B1",
    mode: "speaking",
    title: "Sprachen mit Apps lernen",
    promptDe:
      "Erklären Sie in einem dreiminütigen Vortrag, wie man mit Apps eine Sprache lernen kann.",
    promptEn:
      "Give a three-minute presentation on learning a language with apps.",
    bullets: [
      "Führen Sie ins Thema ein.",
      "Berichten Sie von einer Lernerfahrung.",
      "Nennen Sie einen Vorteil und einen Nachteil.",
      "Geben Sie abschließend eine Empfehlung.",
    ],
    targetMinutes: 3,
    redemittel: [
      "Ich möchte über",
      "Als ich angefangen habe,",
      "Ein Vorteil ist, dass",
      "Allerdings",
      "Ich würde empfehlen,",
    ],
  },
  {
    id: "verkehr",
    level: "B2",
    mode: "writing",
    title: "Forumbeitrag · Autofreie Innenstadt",
    promptDe:
      "Sie schreiben für ein Onlineforum zum Thema „Weniger Autos in der Innenstadt“. Verfassen Sie einen Beitrag mit mindestens 150 Wörtern. Denken Sie an Einleitung und Schluss.",
    promptEn:
      "Write a forum post of at least 150 words on reducing car traffic in city centers. Include an introduction and conclusion.",
    bullets: [
      "Äußern Sie Ihre Meinung zu autofreien Innenstädten.",
      "Nennen Sie Gründe, weshalb viele Menschen weiterhin das Auto nutzen.",
      "Beschreiben Sie andere Möglichkeiten, in die Innenstadt zu gelangen.",
      "Erläutern Sie die Vorteile dieser Alternativen.",
    ],
    targetWords: 150,
    targetMinutes: 50,
    redemittel: [
      "Meines Erachtens",
      "Ein wesentlicher Grund dafür ist, dass",
      "Als Alternative käme",
      "Dafür spricht vor allem, dass",
      "Abschließend lässt sich festhalten, dass",
    ],
  },
  {
    id: "fortbildung",
    level: "B2",
    mode: "writing",
    title: "Formelle Nachricht · Fortbildung",
    promptDe:
      "Eine wichtige Fortbildung fällt mit einer Dienstreise zusammen. Schreiben Sie Ihrer Vorgesetzten Frau Berger eine formelle Nachricht mit mindestens 100 Wörtern.",
    promptEn:
      "A training session clashes with a business trip. Write your supervisor Ms Berger a formal message of at least 100 words.",
    bullets: [
      "Schildern Sie den Terminkonflikt.",
      "Erklären Sie, weshalb Ihnen die Fortbildung wichtig ist.",
      "Bitten Sie um Verständnis für Ihre Situation.",
      "Unterbreiten Sie einen konkreten Lösungsvorschlag.",
    ],
    targetWords: 100,
    targetMinutes: 25,
    redemittel: [
      "Sehr geehrte Frau Berger,",
      "Wie Sie bereits wissen,",
      "Mir liegt besonders daran,",
      "Ich bitte Sie um Verständnis dafür, dass",
      "Als Lösung würde ich vorschlagen,",
    ],
  },
  {
    id: "weiterbildung",
    level: "B2",
    mode: "speaking",
    title: "Vortrag · Berufliche Weiterbildung",
    promptDe:
      "Halten Sie einen vierminütigen Vortrag zum Thema „Weiterbildung neben dem Beruf“. Gliedern Sie ihn in Einleitung, Hauptteil und Schluss.",
    promptEn:
      "Give a four-minute presentation on continuing education while working. Include an introduction, main section and conclusion.",
    bullets: [
      "Stellen Sie mehrere Möglichkeiten der Weiterbildung vor.",
      "Beschreiben Sie eine Möglichkeit genauer.",
      "Nennen und bewerten Sie Vor- und Nachteile.",
      "Begründen Sie, welche Form Sie persönlich wählen würden.",
    ],
    targetMinutes: 4,
    redemittel: [
      "Zunächst möchte ich auf folgende Möglichkeiten eingehen.",
      "Besonders hervorheben möchte ich",
      "Dem steht allerdings entgegen, dass",
      "Bei genauerer Betrachtung",
      "Zusammenfassend lässt sich sagen, dass",
    ],
  },
  {
    id: "viertage",
    level: "B2",
    mode: "speaking",
    title: "Diskussion · Vier-Tage-Woche",
    promptDe:
      "Sollten Betriebe bei gleichem Gehalt die Vier-Tage-Woche einführen? Diskutieren Sie mit Ihrer Gesprächspartnerin oder Ihrem Gesprächspartner etwa fünf Minuten lang.",
    promptEn:
      "Should companies introduce a four-day week with no pay cut? Discuss with a partner for about five minutes.",
    bullets: [
      "Begründen Sie Ihren Standpunkt.",
      "Gehen Sie auf die Folgen für Beschäftigte und Betriebe ein.",
      "Reagieren Sie auf ein Gegenargument Ihres Gegenübers.",
      "Fassen Sie zusammen, worin Sie sich einig sind und worin nicht.",
    ],
    targetMinutes: 5,
    redemittel: [
      "Ich vertrete die Auffassung, dass",
      "Wie stehen Sie dazu?",
      "Da stimme ich Ihnen nur teilweise zu.",
      "Dabei sollten wir nicht außer Acht lassen, dass",
      "Wir können uns jedenfalls darauf einigen, dass",
    ],
  },
];
