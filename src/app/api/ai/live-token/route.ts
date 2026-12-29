import { findMission } from "@/data/voice-missions";
import { weakSpots, focusInstruction } from "@/lib/coaching";
import { GoogleGenAI, Modality } from "@google/genai";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

const model = "gemini-live-1";
const input = z.strictObject({
  weakSpots,
  missionId: z.string().min(1).max(64).optional(),
  replyLanguage: z.enum(["de", "en"]).default("de"),
  level: z.enum(["A1", "A2", "B1", "B2"]),
  scenario: z.enum(["conversation", "debate", "roleplay", "pronunciation"]),
});
const tasks = {
  conversation:
    "Have an everyday conversation. Ask one relevant follow-up question.",
  debate:
    "Debate a B2 topic. Take a different position and invite a reasoned reply.",
  roleplay:
    "Play the other person in a practical everyday situation. Stay in character.",
  pronunciation:
    "Listen for a concrete sound, stress or rhythm issue. Model one short German phrase slowly, then ask the learner to repeat it.",
};
const levels = {
  A1: "Use short, slow, simple present-tense sentences.",
  A2: "Use familiar vocabulary and simple clauses at a measured pace.",
  B1: "Use connected speech and encourage explanations.",
  B2: "Speak at a natural pace and invite nuanced arguments.",
};
const attempts = new Map<string, number[]>();
function limited(id: string) {
  const now = Date.now(),
    cutoff = now - 600000;
  for (const [user, times] of attempts)
    if (times[times.length - 1] <= cutoff) attempts.delete(user);
  const times = (attempts.get(id) ?? []).filter((t) => t > cutoff);
  if (times.length >= 10) return true;
  attempts.set(id, [...times, now]);
  return false;
}
function error(status: number, message: string) {
  return Response.json(
    { error: message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}
export async function POST(request: Request) {
  const token = request.headers
    .get("authorization")
    ?.match(/^Bearer (\S+)$/i)?.[1];
  const denied = () => error(401, "Sign in to start a live voice session.");
  if (!token) return denied();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL,
    anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon) return error(503, "Sign-in is unavailable.");
  let id: string;
  try {
    const { data, error: invalid } = await createClient(url, anon, {
      auth: { persistSession: false, autoRefreshToken: false },
    }).auth.getUser(token);
    if (invalid || !data.user) return denied();
    id = data.user.id;
  } catch {
    return denied();
  }
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey)
    return error(503, "Live voice is not configured on this server.");
  let selection;
  try {
    if (Number(request.headers.get("content-length")) > 4096) throw Error();
    selection = input.parse(await request.json());
  } catch {
    return error(400, "Choose a valid level and voice scenario.");
  }
  const mission = findMission(selection.missionId);
  if (selection.missionId && mission?.level !== selection.level)
    return error(400, "Choose a mission at the selected level.");
  if (limited(id))
    return error(
      429,
      "You’ve reached 10 voice sessions. Try again in 10 minutes.",
    );
  const { level, scenario, replyLanguage } = selection;
  const now = Date.now();
  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { apiVersion: "v1beta" },
    });
    const result = await ai.authTokens.create({
      config: {
        uses: 1,
        newSessionExpireTime: new Date(now + 60000).toISOString(),
        expireTime: new Date(now + 900000).toISOString(),
        liveConnectConstraints: {
          model,
          config: {
            responseModalities: [Modality.AUDIO],
            inputAudioTranscription: {},
            outputAudioTranscription: {},
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } },
            },
            systemInstruction:
              "You are a German voice coach for CEFR " +
              level +
              ". Keep each reply to 1–3 sentences. Stay focused on German practice. " +
              (replyLanguage === "de"
                ? "Speak and reply ONLY in German. Even if the learner hesitates, speaks English or requests English, use simpler German words instead. Correct key mistakes gently in German. "
                : "Speak and reply in clear English. Explain German grammar, vocabulary and pronunciation or answer questions in English. Only use short German examples when helpful. Correct key mistakes gently in English. ") +
              levels[level] +
              " " +
              (mission
                ? [
                    "Stay in this fictional role. Ask one question at a time and let the learner accomplish the objectives independently. Never request real personal information. Do not list goals aloud.",
                    mission.aiRolePersonaDe,
                    replyLanguage === "de"
                      ? "Begin with this exact German line:"
                      : "Begin with an English translation of this line. Keep the roleplay in English:",
                    mission.openingLineDe,
                    "Learner objectives:",
                    ...mission.objectives,
                  ].join(" ")
                : tasks[scenario]) +
              focusInstruction(selection.weakSpots),
          },
        },
      },
    });
    if (!result.name) throw Error();
    return Response.json(
      { token: result.name, model },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return error(502, "Live voice is unavailable. Please try again shortly.");
  }
}
