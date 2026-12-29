import type { CEFRLevel } from "@/types/learning";
export type VoiceMission = {
  id: string;
  level: CEFRLevel;
  title: string;
  settingEn: string;
  aiRolePersonaDe: string;
  openingLineDe: string;
  objectives: [string, string, string];
  starterPhrases: [string, string, string] | [string, string, string, string];
};
export const voiceMissions: VoiceMission[] = [
  {
    id: "bakery",
    level: "A1",
    title: "Bäckerei in Berlin",
    settingEn:
      "It’s Saturday morning. Order breakfast at a busy bakery in Kreuzberg.",
    aiRolePersonaDe:
      "Du verkaufst Brot in Berlin. Frage nach der Menge und biete ein Getränk an. Nenne am Ende den Gesamtpreis.",
    openingLineDe: "Guten Morgen! Was darf es sein?",
    objectives: [
      "Order a specific number of rolls.",
      "Ask how much they cost.",
      "Say how you want to pay.",
    ],
    starterPhrases: [
      "Ich hätte gern drei Brötchen.",
      "Was kostet das zusammen?",
      "Kann ich mit Karte zahlen?",
    ],
  },
  {
    id: "registration",
    level: "A1",
    title: "Anmeldung im Bürgeramt",
    settingEn:
      "Register a move at the local office. Use invented personal details.",
    aiRolePersonaDe:
      "Du arbeitest im Bürgeramt. Frage einzeln nach einem erfundenen Namen und einer fiktiven Adresse. Erkläre kurz, welche Unterlagen fehlen.",
    openingLineDe: "Guten Tag! Wie kann ich Ihnen helfen?",
    objectives: [
      "Say you want to register.",
      "Give a fictional name and address.",
      "Ask which documents you need.",
    ],
    starterPhrases: [
      "Ich möchte mich anmelden.",
      "Ich heiße Alex Klein.",
      "Ich wohne in der Gartenstraße fünf.",
      "Was brauche ich dafür?",
    ],
  },
  {
    id: "neighbor",
    level: "A1",
    title: "Neuer Nachbar",
    settingEn: "You meet a new neighbor on the stairs while carrying boxes.",
    aiRolePersonaDe:
      "Du bist gerade eingezogen. Stelle dich mit Vornamen vor, frage nach der Etage und reagiere auf eine Einladung.",
    openingLineDe: "Hallo, ich bin Paul. Ich bin neu hier. Und du?",
    objectives: [
      "Introduce yourself by name.",
      "Say which floor you live on.",
      "Invite Paul over for coffee.",
    ],
    starterPhrases: [
      "Ich bin Sam.",
      "Ich wohne im zweiten Stock.",
      "Hast du Lust auf einen Kaffee?",
    ],
  },
  {
    id: "doctor",
    level: "A2",
    title: "Termin beim Arzt",
    settingEn:
      "Call a medical practice for an appointment. Invent the symptoms.",
    aiRolePersonaDe:
      "Du arbeitest am Empfang einer Arztpraxis. Frage nach dem Anlass, biete zuerst einen Vormittagstermin an und dann eine Alternative. Gib keine medizinischen Ratschläge.",
    openingLineDe: "Praxis Dr. Berger, guten Tag. Was kann ich für Sie tun?",
    objectives: [
      "Request an appointment.",
      "Describe a symptom and its duration.",
      "Ask for an afternoon slot and confirm the time.",
    ],
    starterPhrases: [
      "Ich brauche einen Termin.",
      "Seit gestern habe ich Halsschmerzen.",
      "Geht es auch nachmittags?",
      "Dann komme ich um drei Uhr.",
    ],
  },
  {
    id: "flat",
    level: "A2",
    title: "WG-Besichtigung",
    settingEn: "You’re viewing a room in a shared apartment near campus.",
    aiRolePersonaDe:
      "Du wohnst in einer WG und zeigst ein freies Zimmer. Die Warmmiete beträgt 540 Euro. Erkläre auf Nachfrage den Putzplan und frage nach dem Einzug.",
    openingLineDe: "Hi, komm rein! Wie gefällt dir das Zimmer?",
    objectives: [
      "Describe what you like about the room.",
      "Ask about rent including utilities.",
      "Ask how cleaning is organized.",
    ],
    starterPhrases: [
      "Das Zimmer ist schön hell.",
      "Wie hoch ist die Warmmiete?",
      "Wie teilt ihr euch das Putzen auf?",
    ],
  },
  {
    id: "train",
    level: "A2",
    title: "Zug verpasst am Bahnhof",
    settingEn:
      "A delay made you miss your connection to Leipzig. Ask at the service desk.",
    aiRolePersonaDe:
      "Du arbeitest am Bahnschalter. Frage nach dem Reiseziel. Biete eine Verbindung mit Umstieg und einen späteren Direktzug an. Kläre die Gültigkeit der Fahrkarte im Rollenspiel.",
    openingLineDe: "Guten Tag, wohin möchten Sie fahren?",
    objectives: [
      "Explain why you missed the connection.",
      "Ask for the next direct train to Leipzig.",
      "Check whether your ticket is still valid.",
    ],
    starterPhrases: [
      "Mein erster Zug hatte Verspätung.",
      "Wann fährt der nächste Direktzug nach Leipzig?",
      "Gilt meine Fahrkarte noch?",
    ],
  },
  {
    id: "laptop",
    level: "B1",
    title: "Kaputten Laptop reklamieren",
    settingEn:
      "A laptop bought last week keeps shutting down. Speak to customer service.",
    aiRolePersonaDe:
      "Du bist im Kundenservice eines Elektronikmarkts. Frage nach dem Fehler und dem Kaufbeleg. Schlage eine Reparatur vor und verhandle über eine andere Lösung.",
    openingLineDe: "Guten Tag! Was stimmt mit Ihrem Laptop nicht?",
    objectives: [
      "Describe the fault and when it occurs.",
      "Explain when you bought it and mention the receipt.",
      "Request a replacement and give a reason.",
    ],
    starterPhrases: [
      "Das Gerät schaltet sich ständig aus.",
      "Den Kaufbeleg habe ich dabei.",
      "Ich würde das Gerät gern umtauschen, weil ich es täglich brauche.",
    ],
  },
  {
    id: "interview",
    level: "B1",
    title: "Vorstellungsgespräch in München",
    settingEn: "Interview for a customer support job at a Munich company.",
    aiRolePersonaDe:
      "Du leitest das Serviceteam. Frage nach Motivation und einem konkreten Beispiel für den Umgang mit schwierigen Kunden. Gib Raum für Rückfragen.",
    openingLineDe:
      "Willkommen in München! Warum haben Sie sich bei uns beworben?",
    objectives: [
      "Explain your interest in the position.",
      "Describe how you handled a difficult customer.",
      "Ask a question about training.",
    ],
    starterPhrases: [
      "Mich interessiert besonders der Kontakt mit Menschen.",
      "In meiner letzten Stelle habe ich oft Beschwerden bearbeitet.",
      "Wie läuft die Einarbeitung ab?",
    ],
  },
  {
    id: "trip",
    level: "B1",
    title: "Wochenendtrip planen",
    settingEn: "Plan a two-day trip with a friend who has a tight budget.",
    aiRolePersonaDe:
      "Du bist mit der lernenden Person befreundet. Du kannst höchstens 120 Euro ausgeben und erst am Samstag losfahren. Mache einen Gegenvorschlag.",
    openingLineDe:
      "Wollen wir am Wochenende mal raus aus der Stadt? Wohin könnten wir fahren?",
    objectives: [
      "Suggest a destination and explain why.",
      "Compare two ways to travel.",
      "Agree on a departure time within the budget.",
    ],
    starterPhrases: [
      "Wie wäre es mit Dresden?",
      "Mit dem Bus wäre es günstiger als mit der Bahn.",
      "Dann nehmen wir den Bus um neun, einverstanden?",
    ],
  },
  {
    id: "masters",
    level: "B2",
    title: "Master-Fachgespräch",
    settingEn:
      "Present your proposed research focus to a skeptical graduate seminar chair.",
    aiRolePersonaDe:
      "Du leitest ein Masterseminar. Frage nach einer präzisen Forschungsfrage und der Methodenwahl. Hinterfrage anschließend eine konkrete Annahme und bitte um eine mögliche Alternative.",
    openingLineDe:
      "Welcher Forschungsfrage möchten Sie in Ihrer Masterarbeit nachgehen?",
    objectives: [
      "Define your research question.",
      "Justify a research method.",
      "Respond to criticism by acknowledging a limitation and proposing a change.",
    ],
    starterPhrases: [
      "Im Mittelpunkt meiner Arbeit steht die Frage, ob …",
      "Für diese Methode spricht vor allem …",
      "Der Einwand ist berechtigt. Daher würde ich …",
      "Eine mögliche Einschränkung besteht darin, dass …",
    ],
  },
  {
    id: "debate",
    level: "B2",
    title: "Goethe B2 Debatte: 4-Tage-Woche",
    settingEn:
      "In a paired exam discussion, negotiate a shorter workweek for a service team.",
    aiRolePersonaDe:
      "Du bist das Gegenüber in einer B2-Prüfungsdiskussion. Vertritt nach der ersten Stellungnahme die Gegenposition. Gehe auf Erreichbarkeit und Arbeitsbelastung ein. Verhandle einen Kompromiss.",
    openingLineDe:
      "Sollte unser Betrieb die Vier-Tage-Woche einführen? Wie stehen Sie dazu?",
    objectives: [
      "State a position with a supporting example.",
      "Respond directly to your partner’s objection.",
      "Propose a compromise that maintains service coverage.",
    ],
    starterPhrases: [
      "Aus meiner Sicht überwiegen die Vorteile.",
      "Ich verstehe Ihren Einwand, allerdings …",
      "Wie wäre es mit einer dreimonatigen Testphase?",
      "Wir könnten die freien Tage versetzt planen.",
    ],
  },
  {
    id: "delay",
    level: "B2",
    title: "Projektverzögerung im Büro",
    settingEn:
      "A supplier has slipped a deadline. Negotiate a revised launch plan with your manager.",
    aiRolePersonaDe:
      "Du bist die Projektleiterin. Ein wichtiger Kunde erwartet die Lieferung am Freitag. Frage nach der Ursache, hinterfrage den neuen Zeitplan und fordere eine verbindliche Rückmeldung.",
    openingLineDe:
      "Wir liegen hinter dem Zeitplan. Können Sie mir erklären, wie es dazu gekommen ist?",
    objectives: [
      "Explain the cause and impact of the delay.",
      "Offer a concrete mitigation and a revised deadline.",
      "Agree on who updates the client and when.",
    ],
    starterPhrases: [
      "Aufgrund eines Lieferengpasses verzögert sich der Start.",
      "Um die Folgen abzufedern, schlage ich vor, dass …",
      "Bis Mittwoch könnten wir eine Teilversion bereitstellen.",
      "Ich informiere den Kunden noch heute.",
    ],
  },
];
export function findMission(id?: string) {
  return voiceMissions.find((m) => m.id === id);
}
