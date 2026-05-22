# Bububu — Ethereum Quiz App

An interactive Web3 quiz app themed around Ethereum and V1talik. Connect your wallet, answer five crypto challenges, and submit your address via Telegram.

## Stack

- **React 18** + **TypeScript** + **Vite**
- **wagmi v2** + **RainbowKit** — wallet connection
- **Tailwind CSS** — styling with custom neon theme
- **Telegram Bot API** — submission delivery

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Fill in the three required variables:

| Variable | Description |
|---|---|
| `VITE_TELEGRAM_BOT_TOKEN` | Bot token from [@BotFather](https://t.me/BotFather) |
| `VITE_TELEGRAM_CHAT_ID` | Your Telegram user or chat ID |
| `VITE_WALLET_CONNECT_PROJECT_ID` | From [cloud.walletconnect.com](https://cloud.walletconnect.com) |

### 3. Run

```bash
npm run dev       # dev server at http://localhost:5173
npm run build     # type-check + production build → dist/
npm run preview   # preview the production build
```

## How It Works

1. **Hero** — landing page with a wallet connect button (RainbowKit).
2. **Challenges** — five Ethereum quiz questions served one at a time. Wrong answers replay the same question.
3. **Victory** — after all five correct answers, the connected wallet address is submitted to a Telegram chat.

## Adding / Editing Questions

Edit `src/data/challenges.ts`. Each challenge has:

```ts
{
  id: number
  title: string
  subtitle: string
  bgImage: string        // any image URL
  question: string
  answers: string[]      // 4 options
  correctIndex: number   // 0-based index of the correct answer
  keywords?: string[]    // optional tags
}
```

## Project Structure

```
src/
├── App.tsx                  # Root state + view transitions
├── wagmi.ts                 # wagmi + RainbowKit config
├── data/challenges.ts       # Quiz question data
├── components/
│   ├── HeroSection.tsx      # Landing / connect wallet
│   ├── ChallengesSection.tsx
│   ├── ChallengeCard.tsx    # Individual question card
│   ├── VictorySection.tsx   # Final screen + Telegram POST
│   └── avatars/             # SVG avatar components
└── index.css                # Tailwind directives + neon utilities
```

## Production Notes

The Telegram API call works from `localhost` but will be blocked by CORS on a production domain. To fix this, proxy the request through a serverless function (e.g. Vercel `/api/submit`) and update the fetch URL in `VictorySection.tsx`.
