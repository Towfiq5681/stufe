import { Sparkles, X } from "lucide-react";
import { useRef, type ReactNode, type RefObject } from "react";
import TouchButton from "./TouchButton";

export default function ToolPanel({
  title,
  label,
  children,
  dialog,
  icon,
}: {
  title: string;
  label?: string;
  children: ReactNode;
  dialog?: RefObject<HTMLDialogElement | null>;
  icon?: ReactNode;
}) {
  const local = useRef<HTMLDialogElement>(null);
  const ref = dialog ?? local;
  return (
    <>
      <TouchButton
        type="button"
        className="tool-trigger"
        aria-haspopup="dialog"
        aria-label={label ?? "AI Generate"}
        title={title}
        onClick={() => ref.current?.showModal()}
      >
        {icon ?? <Sparkles size={16} />}
        <span>{label ?? "AI Generate"}</span>
      </TouchButton>
      <dialog
        className="panel tool-dialog"
        ref={ref}
        aria-label={title}
        onKeyDown={(event) => event.stopPropagation()}
      >
        <header>
          <h2>{title}</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={() => ref.current?.close()}
          >
            <X size={18} />
          </button>
        </header>
        {children}
      </dialog>
    </>
  );
}
