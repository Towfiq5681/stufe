import Link from "next/link";
import { ArrowRight, Headphones, Layers, PenLine } from "lucide-react";
import { studyLinks, pipeline } from "@/data/lessons/pipeline";
import type { CEFRLevel } from "@/types/learning";

export default function StudyLinks({
  id,
  level,
  compact = false,
}: {
  id: string;
  level: CEFRLevel;
  compact?: boolean;
}) {
  const links = studyLinks(id, level);
  return (
    <div className="study-links">
      <Link href={links.review} title={pipeline[id].vocabTheme}>
        <Layers size={16} />
        {compact ? "Vocab pack" : "Review vocab pack"}
      </Link>
      <Link href={links.passage}>
        <Headphones size={16} />
        Read &amp; listen
      </Link>
      {!compact && (
        <Link href={links.drill}>
          <PenLine size={16} />
          Active drill
        </Link>
      )}
      {!compact && links.exam && (
        <Link className="gate-link" href={links.exam}>
          Take {level} Mock Exam <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}
