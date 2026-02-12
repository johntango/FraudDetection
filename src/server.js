import dotenv from "dotenv";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import {
  appendFraudCandidates,
  readFraudCandidates,
  readTransactions,
} from "./dataService.js";
import { detectFraudCandidates } from "./fraudAgent.js";

dotenv.config();

if (!process.env.OPENAI_API_KEY) {
  console.warn("OPENAI_API_KEY is not set. Agent calls will fail until it is configured.");
}

const app = express();
const port = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, "../public");

app.use(express.json());
app.use(express.static(publicDir));

app.get("/api/transactions", async (_req, res) => {
  try {
    const transactions = await readTransactions();
    res.json({ count: transactions.length, transactions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/detect-fraud", async (_req, res) => {
  try {
    const transactions = await readTransactions();
    const detectionResult = await detectFraudCandidates(transactions);
    const savedCandidates = await appendFraudCandidates(
      detectionResult.response.candidates,
    );

    res.json({
      inputCount: transactions.length,
      candidateCount: savedCandidates.length,
      candidates: savedCandidates,
      agentPrompt: detectionResult.prompt,
      agentResponse: detectionResult.response,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/fraud-candidates", async (_req, res) => {
  try {
    const candidates = await readFraudCandidates();
    res.json({ count: candidates.length, candidates });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Fraud detection app listening on http://localhost:${port}`);
});
