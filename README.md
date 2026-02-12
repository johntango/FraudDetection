# Fraud Detection Agent (OpenAI Agents + Express)

This project reads transactions from `data/transactions.json`, runs an OpenAI agent to detect suspicious events, and appends fraud candidates to `data/fraud_candidates.json`.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example` and set your API key:
   ```bash
   cp .env.example .env
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
4. Open:
   - `http://localhost:3000`

## API

- `GET /api/transactions` – Returns input transactions.
- `POST /api/detect-fraud` – Runs the agent and appends detected candidates to `data/fraud_candidates.json`.
- `GET /api/fraud-candidates` – Returns accumulated fraud candidates.

## Data flow

- Input file: `data/transactions.json` (10 records, 2 suspicious examples included)
- Output file: `data/fraud_candidates.json` (accumulates candidate records with percentage score)
