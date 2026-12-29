import { notFound } from "next/navigation";
import LessonViewer from "@/components/LessonViewer";

import { pipeline } from "@/data/lessons/pipeline";
import { lessons } from "@/data/lessons";

// Short titles keep the lesson actions scannable at tablet widths.
const passageLabels: Record<string, string> = {
  "a1-studio-01": "Kurz vor Ladenschluss",
  "a1-studio-02": "Der Wohnungsschlüssel",
  "a1-studio-03": "Café Rosenrot",
  "a1-studio-04": "Neue Praxiszeiten",
  "a1-studio-05": "Ein anderes Gleis",
  "a1-studio-06": "Eine Woche in Mainz",
  "a2-studio-01": "Der Zahnarzttermin",
  "a2-studio-02": "Reise an die Ostsee",
  "a2-studio-03": "Zimmer frei",
  "a2-studio-04": "Die falsche Lieferung",
  "a2-studio-05": "Im alten Druckhaus",
  "a2-studio-06": "Feier am Kanal",
  "b1-studio-01": "Der letzte Bus",
  "b1-studio-02": "Büro in der Küche",
  "b1-studio-03": "Zwei Räder im Test",
  "b1-studio-04": "Mehr Zeit zum Lesen",
  "b1-studio-05": "Deutsch im Alltag",
  "b1-studio-06": "Autofreier Sonntag",
  "b2-studio-01": "Der digitale Kollege",
  "b2-studio-02": "Wohnungen für wen?",
  "b2-studio-03": "Hitze in der Stadt",
  "b2-studio-04": "Dienstreisen",
  "b2-studio-05": "Feierabend",
  "b2-studio-06": "Vier Tage Arbeit",
};
export function generateStaticParams() {
  return lessons.map(({ id }) => ({ id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const lesson = lessons.find((l) => l.id === id);
  return { title: lesson ? lesson.title + " · Stufe" : "Learn · Stufe" };
}

export default async function Reader({ params }: Props) {
  const { id } = await params;
  const index = lessons.findIndex((l) => l.id === id);
  if (index < 0) notFound();
  const passageTitle = passageLabels[pipeline[id].passageId];
  return (
    <LessonViewer
      passageTitle={passageTitle}
      key={id}
      lesson={lessons[index]}
      nextId={lessons[index + 1]?.id}
    />
  );
}
