import SpotlightCard from "./SpotlightCard";
import { StudyLink as Link } from "./OfflineSupport";
import { ArrowRight, Headphones, Layers, PenLine } from "lucide-react";
import { studyLinks, pipeline } from "@/data/lessons/pipeline";
import type { CEFRLevel } from "@/types/learning";

export default function StudyLinks({
  id,
  level,
  compact = false,
  passageTitle,
}: {
  id: string;
  level: CEFRLevel;
  compact?: boolean;
  passageTitle?: string;
}) {
  const links = studyLinks(id, level);
  const plan = pipeline[id];
  const mode = {
    cloze: "Cloze & MC",
    sentence: "Sentence builder",
    verbs: "Verb trainer",
  }[plan.drillMode];
  return (
    <div className="study-links">
      <SpotlightCard as="link" href={links.review} title={pipeline[id].vocabTheme}>
        <Layers size={16} />
        {compact ? (
          "Vocab pack"
        ) : (
          <>
            Review vocab pack<small>{plan.vocabTheme}</small>
          </>
        )}
      </SpotlightCard>
      <SpotlightCard as="link" href={links.passage}>
        <Headphones size={16} />
        Read &amp; listen
        {!compact && (
          <small lang="de" title={passageTitle}>
            {passageTitle}
          </small>
        )}
      </SpotlightCard>
      {!compact && (
        <SpotlightCard as="link" href={links.drill}>
          <PenLine size={16} />
          Active drill<small>{mode}</small>
        </SpotlightCard>
      )}
      {compact && (
        <Link className="open-lesson" href={"/learn/" + id}>
          Open lesson <ArrowRight size={15} />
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
