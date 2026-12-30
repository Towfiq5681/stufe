"use client";
import ToolPanel from "./ToolPanel";
import { SlidersHorizontal } from "lucide-react";
import TouchButton from "@/components/TouchButton";
import { useState, useRef, useEffect } from "react";
import { StudyLink as Link } from "./OfflineSupport";
import type { CEFRLevel } from "@/types/learning";
import type { AiInput, Reply } from "@/lib/ai-schema";
import { Corrections, requestAi } from "./AiFeedback";
import { useAudioRecorder } from "@/lib/use-audio-recorder";
import { useVoiceSession, ReplyLanguageToggle } from "./VoiceSession";
import { speakReply } from "@/lib/speech";
import RecorderControls from "./RecorderControls";
import Speaker, { useSpeechSupported } from "./Speaker";
import { Send, RotateCcw } from "lucide-react";

type Chat = Extract<AiInput, { mode: "tutor" }>;
const modes = {
  conversation: [
    "Conversation",
    "Introduce yourself or tell me about your day.",
  ],
  debate: [
    "B2 Debate",
    "Take a position on a topic. Your tutor will argue the other side.",
  ],
  roleplay: [
    "Roleplay",
    "Describe the situation and who you want the tutor to play.",
  ],
  grammar: [
    "Grammar Q&A",
    "Ask about a grammar rule or share a sentence you find difficult.",
  ],
};
export default function AiTutor({ active }: { active: boolean }) {
  const [level, setLevel] = useState<CEFRLevel>("A1");
  const [scenario, setScenario] = useState<Chat["scenario"]>("conversation");
  const [session, setSession] = useState(0);
  return (
    <div className="ai-tutor">
      <div className="chat-toolbar">
        <ToolPanel
          title="Tutor options"
          label="Tutor options"
          icon={<SlidersHorizontal size={16} />}
        >
          <ReplyLanguageToggle />
          <div className="review-tools">
            <div className="filters" role="group" aria-label="Tutor level">
              {(["A1", "A2", "B1", "B2"] as const).map((l) => (
                <button
                  key={l}
                  aria-pressed={level === l}
                  onClick={() => {
                    setLevel(l);
                    if (l !== "B2" && scenario === "debate")
                      setScenario("conversation");
                  }}
                >
                  {l}
                </button>
              ))}
            </div>
            <select
              aria-label="Scenario"
              value={scenario}
              onChange={(e) => {
                const s = e.target.value as Chat["scenario"];
                setScenario(s);
                if (s === "debate") setLevel("B2");
              }}
            >
              {Object.entries(modes).map(([id, [title]]) => (
                <option key={id} value={id}>
                  {title}
                </option>
              ))}
            </select>
          </div>
        </ToolPanel>
        <TouchButton
          className="ai-reset"
          onClick={() => setSession((s) => s + 1)}
        >
          <RotateCcw size={15} /> New session
        </TouchButton>
      </div>
      <Conversation
        active={active}
        key={session + level + scenario}
        level={level}
        scenario={scenario}
      />
    </div>
  );
}
export function TutorSignIn() {
  return (
    <section className="panel ai-empty">
      <h2>AI German tutor</h2>
      <p>Sign in to practice a conversation or get help with German grammar.</p>
      <Link href="/login" className="save">
        Sign in
      </Link>
    </section>
  );
}
function Conversation({
  level,
  scenario,
  active,
}: Pick<Chat, "level" | "scenario"> & { active: boolean }) {
  const { language, weakSpots } = useVoiceSession();
  const rec = useAudioRecorder(active);
  const [auto, setAuto] = useState(false);
  const supported = useSpeechSupported();
  const speak = useRef(false);
  useEffect(() => {
    speak.current = active && auto;
    return () => {
      speak.current = false;
    };
  }, [auto, active]);
  const [turns, setTurns] = useState<
    { message: string; reply: Reply & { quickTip?: string } }[]
  >([]);
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [turns, pending]);
  async function send() {
    const message = text.trim();
    if ((!message && !rec.clip) || pending || rec.phase !== "idle") return;
    setPending(true);
    setError("");
    const history: Chat["history"] = turns.slice(-5).flatMap((t) => [
      { role: "user", text: t.message },
      { role: "model", text: t.reply.replyDe || t.reply.replyEn },
    ]);
    try {
      const reply = rec.clip
        ? await requestAi({
            mode: "tutor_audio",
            replyLanguage: language,
            weakSpots,
            level,
            tutorMode: scenario,
            history,
            audioBase64: rec.clip.audioBase64,
            mimeType: rec.clip.mimeType,
          })
        : await requestAi({
            mode: "tutor",
            replyLanguage: language,
            weakSpots,
            level,
            scenario,
            history,
            message,
          });
      if ("userTranscript" in reply) {
        setTurns((previous) => [
          ...previous,
          {
            message: reply.userTranscript,
            reply: { ...reply, corrections: [] },
          },
        ]);
        rec.reset();
      } else {
        setTurns((previous) => [...previous, { message, reply }]);
        setText("");
      }
      if (speak.current) speakReply(reply.replyDe || reply.replyEn, language);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please try again.");
    } finally {
      setPending(false);
    }
  }
  return (
    <section className="panel">
      <h2>{modes[scenario][0]}</h2>
      <div ref={log} role="log" aria-label="German practice" className="ai-log">
        {!turns.length && (
          <p className="text-secondary">{modes[scenario][1]}</p>
        )}
        {turns.map(({ message, reply }, i) => (
          <article key={i}>
            <h3>You</h3>
            <p>{message}</p>
            <h3>
              Tutor{" "}
              <Speaker
                text={reply.replyDe || reply.replyEn}
                language={reply.replyDe ? "de" : "en"}
                label={
                  reply.replyDe
                    ? "Listen to German response"
                    : "Listen to English response"
                }
              />
            </h3>
            <p lang={reply.replyDe ? "de" : "en"}>
              {reply.replyDe || reply.replyEn}
            </p>
            {reply.quickTip && (
              <p className="quick-tip">
                <strong>Tip</strong> {reply.quickTip}
              </p>
            )}
            <Corrections items={reply.corrections} />
          </article>
        ))}
        {pending && <p>Thinking…</p>}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
      >
        <textarea
          rows={3}
          lang={language}
          aria-label="Message to tutor"
          placeholder={
            language === "de"
              ? "Schreib eine Nachricht …"
              : "Ask about German …"
          }
          readOnly={pending || !!rec.clip || rec.phase !== "idle"}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing
            ) {
              e.preventDefault();
              void send();
            }
          }}
        />
        <div className="mic-row">
          <RecorderControls rec={rec} busy={pending} compact />
          {supported && (
            <label>
              <input
                type="checkbox"
                checked={auto}
                onChange={(e) => setAuto(e.target.checked)}
              />{" "}
              Auto-speak replies
            </label>
          )}
        </div>
        {error && <p role="alert">{error}</p>}
        <div className="lab-actions">
          <small>
            {rec.clip
              ? "Send this recording to Gemini."
              : "Messages go to Gemini. This chat stays in this tab."}
          </small>
          <TouchButton
            className="save"
            disabled={
              (!text.trim() && !rec.clip) || pending || rec.phase !== "idle"
            }
          >
            <Send size={16} />
            {rec.clip ? "Send audio" : "Send"}
          </TouchButton>
        </div>
      </form>
    </section>
  );
}
