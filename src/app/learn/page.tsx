import CourseIndex from "@/components/CourseIndex";
import { course } from "@/data/lessons";

export const metadata = { title: "Learn German · Stufe" };

export default function Learn() {
  return <CourseIndex lessons={course} />;
}
