import { Agent, run } from "@openai/agents";
import { z } from "zod";

const FraudDetectionSchema = z.object({
  candidates: z.array(
    z.object({
      transactionId: z.string(),
      fraudLikelihoodPercent: z.number().min(0).max(100),
      reason: z.string(),
    }),
  ),
});

const fraudAgent = new Agent({
  name: "Bank Transaction Fraud Detector",
  instructions:
    "You are a bank fraud analyst. Review input transactions and return only likely fraudulent candidates. " +
    "Focus on signs like unusual amount, impossible location shifts, suspicious merchants, unknown devices, or account takeover behavior. " +
    "Output must match the schema with fraudLikelihoodPercent between 0 and 100.",
  outputType: FraudDetectionSchema,
});

export async function detectFraudCandidates(transactions) {
  const prompt = `Analyze these bank transactions and return only suspicious ones:\n${JSON.stringify(
    transactions,
    null,
    2,
  )}`;

  const result = await run(fraudAgent, prompt);

  const candidates =
    result.finalOutput && Array.isArray(result.finalOutput.candidates)
      ? result.finalOutput.candidates
      : [];

  return {
    prompt,
    response: {
      candidates,
    },
  };
}
