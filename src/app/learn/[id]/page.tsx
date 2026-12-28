import { notFound } from "next/navigation";
import LessonViewer from "@/components/LessonViewer";
import { lessons } from "@/data/lessons";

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
  return <LessonViewer key={id} lesson={lessons[index]} nextId={lessons[index + 1]?.id} />;
}
