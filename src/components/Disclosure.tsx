import Reveal from "./Reveal";
import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export default function Disclosure({
  title,
  children,
  initial = false,
  className = "",
}: {
  title: string;
  children: ReactNode;
  initial?: boolean;
  className?: string;
}) {
  const id = useId();
  const [expanded, setExpanded] = useState(initial);
  return (
    <div className={"disclosure " + className}>
      <button
        type="button"
        aria-controls={id}
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        {title}
        <ChevronDown size={16} />
      </button>
      <div id={id} inert={!expanded}>
        <Reveal open={expanded}>{children}</Reveal>
      </div>
    </div>
  );
}
