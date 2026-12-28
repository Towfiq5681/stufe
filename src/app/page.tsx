import Today from "@/components/Today";
import { course } from "@/data/lessons";

export default function Page() {
  return <Today lessons={course} />;
}
