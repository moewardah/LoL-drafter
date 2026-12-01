# LoL Drafter

An AI draft assistant for League of Legends champion select. Type the enemy champion and lane (for example, `Sion top`) and it streams back counter-picks, a threat rating and a draft tip.

## What it does

For each enemy pick, the assistant ("DraftMaster") returns:

- **Top 3 counter-picks**, ranked, each with why it works, how hard it is to play and a short matchup tip
- **Matchup danger level** of the enemy pick (Low, Medium, High or Extreme)
- **A draft tip** on how the pick fits into a team composition

It asks for a lane if you leave it out, flags misspelled champion names, and keeps the conversation history so you can ask follow-ups.

## How it works

- Responses **stream** token by token from an OpenAI-compatible chat API.
- The Markdown is re-parsed with `marked` on every chunk and sanitized with **DOMPurify** before rendering.
- A system prompt fixes the role, output structure and tone; `temperature` is kept low (0.3) for consistent picks.

## Tech

React 19 · Vite · OpenAI SDK (any OpenAI-compatible provider, such as Groq) · marked · DOMPurify

## Run locally

```bash
npm install
npm run dev
```

Create a `.env` file in the project root:

```env
VITE_AI_URL=https://api.groq.com/openai/v1   # any OpenAI-compatible base URL
VITE_AI_KEY=your_api_key
VITE_AI_MODEL=your_model_name
```

> The API key is used from the browser (`dangerouslyAllowBrowser`), so this setup is meant for local use. For a public deployment, move the API call behind a small server.
