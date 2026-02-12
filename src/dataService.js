import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, "../data");
const TRANSACTIONS_PATH = path.join(DATA_DIR, "transactions.json");
const FRAUD_CANDIDATES_PATH = path.join(DATA_DIR, "fraud_candidates.json");

export async function readTransactions() {
  const file = await fs.readFile(TRANSACTIONS_PATH, "utf-8");
  return JSON.parse(file);
}

export async function readFraudCandidates() {
  const file = await fs.readFile(FRAUD_CANDIDATES_PATH, "utf-8");
  return JSON.parse(file);
}

export async function appendFraudCandidates(candidates) {
  const existing = await readFraudCandidates();

  const enriched = candidates.map((candidate) => ({
    ...candidate,
    detectedAt: new Date().toISOString(),
  }));

  const merged = [...existing, ...enriched];
  await fs.writeFile(FRAUD_CANDIDATES_PATH, JSON.stringify(merged, null, 2));

  return enriched;
}
