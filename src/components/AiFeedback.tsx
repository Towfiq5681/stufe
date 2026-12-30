"use client";
import { withThinking } from "@/lib/owl-events";
import TouchButton from "@/components/TouchButton";
import { capture } from "@/lib/mistakes";
import { useProgress } from "@/lib/use-progress";
import type { CEFRLevel } from "@/types/learning";
import { recordingLimitMs, useAudioRecorder } from "@/lib/use-audio-recorder";
import type { OutputPrompt } from "@/data/output-prompts";
import RecorderControls from "./RecorderControls";
import Speaker from "./Speaker";
import { useState, useEffect, useRef } from "react";
import { StudyLink as Link } from "./OfflineSupport";
import { Check, Minus } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type {
  AiInput,
  LiveReport,
  GeneratedCard,
  GeneratedDrill,
  Grade,
  Reply,
  SpeakingGrade,
  AudioReply,
} from "@/lib/ai-schema";

type WritingRequest = {
  mode: "grade_writing";
  promptId: string;
  draft: string;
};
export async function requestAi(
  input: Extract<AiInput, { mode: "grade_live_call" }>,
): Promise<LiveReport>;
export async function requestAi(input: WritingRequest): Promise<Grade>;
export async function requestAi(
  input: Extract<AiInput, { mode: "grade" }>,
): Promise<Grade>;
export async function requestAi(
  input: Extract<AiInput, { mode: "tutor" }>,
): Promise<Reply>;
export async function requestAi(
  input: Extract<AiInput, { mode: "grade_speaking" }>,
): Promise<SpeakingGrade>;
export async function requestAi(
  input: Extract<AiInput, { mode: "tutor_audio" }>,
): Promise<AudioReply>;
export async function requestAi(
  input: Extract<AiInput, { mode: "generate_grammar_drills" }>,
): Promise<GeneratedDrill[]>;
export async function requestAi(
  input: Extract<AiInput, { mode: "generate_vocab_cards" }>,
): Promise<GeneratedCard[]>;
export async function requestAi(
  input: Extract<AiInput, { mode: "generate_passage" }>,
): Promise<import("@/lib/passage").Passage>;
export async function requestAi(input: AiInput | WritingRequest) {
  if (input.mode === "tutor") {
    input = { ...input, history: input.history.slice(-10) };
    while (input.history.length && JSON.stringify(input).length > 3000)
      input.history.splice(0, 2);
  }
  const body = JSON.stringify(input);
  if (
    !("audioBase64" in input) &&
    input.mode !== "grade_live_call" &&
    !input.mode.startsWith("generate_") &&
    body.length > 3000
  )
    throw Error(
      "Please shorten your text. The request limit is 3,000 characters.",
    );
  const session = await supabase?.auth.getSession();
  const token = session?.data.session?.access_token;
  if (!token) throw Error("Sign in to use the AI tutor.");
  return withThinking(async () => {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body,
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data)
      throw Error(data?.error || "AI is unavailable. Try again shortly.");
    return data;
  });
}
export function Corrections({ items }: { items: Reply["corrections"] }) {
  if (!items.length) return null;
  return (
    <div className="ai-changes">
      <h3>Corrections</h3>
      {items.map((c, i) => (
        <div key={i}>
          <div lang="de">
            <del>{c.original}</del> → <strong>{c.corrected}</strong>
          </div>
          <small>{c.reason}</small>
        </div>
      ))}
    </div>
  );
}
export function SaveCorrections({
  alreadySaved,
  onSave,
  items,
  level,
}: {
  level: CEFRLevel;
  alreadySaved?: boolean;
  onSave?: () => void;
  items: Array<
    { original: string; corrected: string } & (
      { reason: string } | { explanation: string }
    )
  >;
}) {
  const { update } = useProgress();
  const [saved, setSaved] = useState<typeof items>();
  const done = alreadySaved || saved === items;
  if (!items.length) return null;
  return (
    <TouchButton
      className="reset"
      type="button"
      disabled={done}
      onClick={() => {
        update((p, stamp) => ({
          ...p,
          mistakes: capture(
            p.mistakes,
            Array.from(
              new Map(items.map((c) => [c.original, c])).values(),
              (c) => ({
                source: "ai_grader",
                category: "writing_speaking",
                level,
                prompt: c.original,
                userAnswer: c.original,
                correctAnswer: c.corrected,
                ruleNote: "reason" in c ? c.reason : c.explanation,
                right: false,
              }),
            ),
            stamp,
          ),
        }));
        setSaved(items);
        onSave?.();
      }}
    >
      {done ? "Saved to Fehlerbuch" : "Save corrections to Fehlerbuch"}
    </TouchButton>
  );
}
export function Grader({
  level,
  promptId,
  text,
  signedIn,
}: {
  level: CEFRLevel;
  promptId: string;
  text: string;
  signedIn: boolean;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ draft: string; grade: Grade }>();
  if (!signedIn)
    return (
      <Link className="ai-link" href="/login">
        Sign in to grade drafts
      </Link>
    );
  const ready = (text.match(/\S+/g)?.length ?? 0) >= 15;
  async function submit() {
    setPending(true);
    setError("");
    setResult(undefined);
    try {
      setResult({
        draft: text,
        grade: await requestAi({ mode: "grade", promptId, draft: text }),
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please try again.");
    } finally {
      setPending(false);
    }
  }
  const grade = result?.draft === text ? result.grade : undefined;
  return (
    <div className="ai-grade">
      <div className="lab-actions">
        <small>
          {ready ? "Sends this draft to Gemini" : "Write at least 15 words"}
        </small>
        <TouchButton
          className="save"
          disabled={!ready || pending}
          onClick={submit}
        >
          {pending ? "Grading…" : "Grade my draft"}
        </TouchButton>
      </div>
      {error && <p role="alert">{error}</p>}
      {grade && (
        <div className="fold result-fold">
          <div>
            <section className="rubric" aria-label="Writing feedback">
              <h2
                className="num"
                role="status"
                data-pass={grade.estimatedScore >= 60}
              >
                {grade.estimatedScore} / 100 ·{" "}
                {grade.estimatedScore >= 60 ? "Pass" : "Below 60"}
              </h2>
              <small>AI rubric estimate — not an official Goethe grade.</small>
              <p>{grade.summary}</p>
              {Object.entries(grade.subscores).map(([name, score]) => (
                <div key={name} className="ai-bar">
                  <span>{name}</span>
                  <ScoreBar label={name} score={score} />
                  <span className="num">{score} / 25</span>
                </div>
              ))}
              <h3>Content points</h3>
              {grade.bullets.map((b) => (
                <div className="ai-point" key={b.text}>
                  <strong data-pass={b.covered}>
                    {b.covered ? <Check size={16} /> : <Minus size={16} />}
                    {b.covered ? "Covered" : "Missing"}
                  </strong>
                  <div lang="de">{b.text}</div>
                  <small>{b.note}</small>
                </div>
              ))}
              <Corrections items={grade.corrections} />
              <SaveCorrections level={level} items={grade.corrections} />
              <h3>Suggested upgrades</h3>
              <ol lang="de">
                {grade.upgrades.map((u, i) => (
                  <li key={i}>{u}</li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}

export function SpeakingGrader({
  prompt,
  signedIn,
  mark,
  active,
}: {
  prompt: OutputPrompt;
  signedIn: boolean;
  mark: () => void;
  active: boolean;
}) {
  const rec = useAudioRecorder(active);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ url: string; grade: SpeakingGrade }>();
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const grade =
    result && result.url === rec.clip?.audioUrl ? result.grade : undefined;
  async function submit() {
    if (!rec.clip || pending || grade) return;
    setPending(true);
    setError("");
    const { audioUrl, mimeType, audioBase64 } = rec.clip;
    try {
      const feedback = await requestAi({
        mode: "grade_speaking",
        level: prompt.level,
        promptTitle: prompt.title,
        promptText: prompt.promptDe,
        contentPoints: prompt.bullets,
        audioBase64,
        mimeType,
      });
      if (!mounted.current) return;
      setResult({ url: audioUrl, grade: feedback });
      mark();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please try again.");
    } finally {
      setPending(false);
    }
  }
  return (
    <section className="rec-panel">
      <div className="record-heading">
        <h3>Record response</h3>
        <small>
          Target <span className="num">{prompt.targetMinutes} min</span>
        </small>
      </div>
      {prompt.targetMinutes * 60000 > recordingLimitMs && (
        <small>Record one part of your response for feedback.</small>
      )}
      <RecorderControls rec={rec} busy={pending} />
      {!signedIn ? (
        <Link className="ai-link" href="/login">
          Sign in to grade speaking
        </Link>
      ) : (
        !grade && (
          <div className="lab-actions">
            <small>Grading sends this clip to Gemini.</small>
            <TouchButton
              className="save"
              onClick={submit}
              disabled={!rec.clip || pending}
            >
              {pending ? "Grading…" : "Grade my speaking"}
            </TouchButton>
          </div>
        )
      )}
      {error && rec.clip && <p role="alert">{error}</p>}
      {grade && (
        <div className="fold result-fold">
          <div>
            <section className="rubric" aria-label="Speaking feedback">
              <h2 role="status" className="num">
                {grade.estimatedScore} / 100 ·{" "}
                {grade.estimatedScore >= 60 ? "Pass" : "Below 60"}
              </h2>
              <small>AI rubric estimate — not an official Goethe grade.</small>
              {Object.entries(grade.subscores).map(([key, value]) => (
                <div key={key} className="ai-bar">
                  <span>
                    {key.replace(/[A-Z]/g, (s) => " " + s.toLowerCase())}
                  </span>
                  <ScoreBar label={key} score={value} />
                  <span className="num">{value} / 25</span>
                </div>
              ))}
              <h3>What Gemini heard</h3>
              <p lang="de">{grade.transcript}</p>
              <h3>Content points</h3>
              {grade.contentPointsCovered.map(({ point, covered }, i) => (
                <div className="rec-point" key={i}>
                  {covered ? <Check size={16} /> : <Minus size={16} />}
                  <span className="sr-only">
                    {covered ? "Covered" : "Missing"}
                  </span>
                  <span lang="de">{point}</span>
                </div>
              ))}
              <h3>Pronunciation tips</h3>
              <ol>
                {grade.pronunciationTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ol>
              <Corrections
                items={grade.corrections.map((c) => ({
                  ...c,
                  reason: c.explanation,
                }))}
              />
              <SaveCorrections level={prompt.level} items={grade.corrections} />
              <h3>
                Model answer{" "}
                <Speaker
                  label="Listen to model answer"
                  text={grade.modelAnswerDe}
                />
              </h3>
              <p lang="de">{grade.modelAnswerDe}</p>
            </section>
          </div>
        </div>
      )}
    </section>
  );
}

function ScoreBar({ label, score }: { label: string; score: number }) {
  return (
    <span
      className="score-track"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={25}
      aria-valuenow={score}
    >
      <span style={{ transform: "scaleX(" + score / 25 + ")" }} />
    </span>
  );
}
