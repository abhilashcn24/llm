// import dotenv from "dotenv";
// import { Worker, VoicePipeline } from "@livekit/agents";
// let OpenAI;

// try {
//   // ✅ For new LiveKit versions (v0.6+)
//   ({ OpenAI } = await import("@livekit/agents/plugins/openai"));
// } catch {
//   // ✅ For older versions
//   ({ OpenAI } = await import("@livekit/agents-plugin-openai"));
// }

// dotenv.config();

// export async function main() {
//   const worker = new Worker({
//     apiKey: process.env.LIVEKIT_API_KEY,
//     apiSecret: process.env.LIVEKIT_API_SECRET,
//     url: process.env.LIVEKIT_URL,
//   });

//   const therapistPipeline = new VoicePipeline({
//     name: "AI Therapist",
//     model: new OpenAI({
//       model: "gpt-4o-mini",
//     }),
//     voice: "alloy",
//     systemPrompt:
//       "You are a calm, empathetic AI therapist. Listen carefully, respond gently, and help users reflect mindfully.",
//   });

//   await worker.addAgent({
//     roomName: "therapy-session",
//     agent: therapistPipeline,
//   });

//   console.log("✅ AI Therapist agent connected to LiveKit room");
//   console.log("🎧 Listening for user speech...");
// }

// if (import.meta.url === `file://${process.argv[1]}`) {
//   main().catch((err) => console.error("❌ Agent startup failed:", err));
// }


/**
 * AI Voice Therapist Agent — LiveKit Worker
 * Run this with: node agent.js
 */
/**
 * AI Therapist Voice Agent — LiveKit Worker
 * Run this with: node agent.js
 */

import dotenv from "dotenv";
import {
  type JobContext,
  type JobProcess,
  WorkerOptions,
  cli,
  defineAgent,
  llm,
  voice,
  inference,
} from '@livekit/agents';
import * as silero from '@livekit/agents-plugin-silero';
import * as silero from "@livekit/agents-plugin-silero";
import { fileURLToPath } from "node:url";
import { z } from "zod";

dotenv.config();

// ✅ Initialize logger
initializeLogger({ pretty: true, level: "info" });

/** 
 * 🧠 Helper tool — reflect on emotional state
 */
const lookupMoodTool = llm.tool({
  description: "Helps reflect on the user's emotional state.",
  parameters: z.object({
    emotion: z.string().describe("User's described emotion"),
  }),
  execute: async ({ emotion }) => {
    const advice = {
      happy: "That’s wonderful! Reflect on what made you feel happy today.",
      sad: "It’s okay to feel sad. I’m here to help you talk through it.",
      anxious:
        "Anxiety can feel heavy — try breathing in for 4 seconds, holding for 4, and out for 4.",
      angry:
        "Anger is natural. Let’s take a step back and see what caused it together.",
    };
    return {
      reflection:
        advice[emotion.toLowerCase()] || "I'm listening — tell me more.",
    };
  },
});

/**
 * 🎧 Define AI Therapist Agent
 */
export default defineAgent({
  prewarm: async (proc) => {
    proc.userData.vad = await silero.VAD.load();
  },

  entry: async (ctx : JobContext) => {
    const agent = new voice.Agent({
      instructions:
        "You are a calm, empathetic AI therapist. Listen carefully, respond gently, and help users reflect mindfully.",
      tools: { lookupMoodTool },
    });

    const session = new voice.AgentSession({
      stt: "assemblyai/universal-streaming:en",
      llm: "openai/gpt-4o-mini",
      tts: "cartesia/sonic-2:9626c31c-bec5-4cca-baa8-f8ba9e84c8bc",
      vad: ctx.proc.userData.vad,
      turnDetection: new voice.turnDetector.MultilingualModel(),
    });

    await session.start({ agent, room: ctx.room });

    await session.generateReply({
      instructions:
        "Greet the user warmly, introduce yourself as their AI therapist, and ask how they're feeling today.",
    });

    console.log("✅ AI Therapist is active in LiveKit room:", ctx.room.name);
  },
});

/**
 * 🚀 Run via LiveKit CLI mode
 */
cli.runApp(new WorkerOptions({ agent: fileURLToPath(import.meta.url) }));

console.log("✅ AI Therapist worker initialized (CLI mode)");
