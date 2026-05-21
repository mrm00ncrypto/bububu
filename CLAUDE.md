# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start dev server at http://localhost:5173
npm run build     # tsc type-check then Vite production build → dist/
npm run preview   # serve the dist/ build locally
```

There are no tests and no lint script is wired up (eslint is listed but has no config file).

## Environment variables

Copy `.env.example` to `.env` before running. All three vars are required:

```
VITE_TELEGRAM_BOT_TOKEN    # Telegram bot token from @BotFather
VITE_TELEGRAM_CHAT_ID      # Telegram chat/user ID to receive submissions
VITE_WALLET_CONNECT_PROJECT_ID  # from cloud.walletconnect.com (fallback: "demo")
```

`define: { global: 'globalThis' }` in `vite.config.ts` is required for WalletConnect internals.

## Architecture

Single-page app with no router. `App.tsx` owns all state and drives view transitions:

- **`'hero'` view** — shown when wallet is disconnected; `HeroSection` renders the landing page with RainbowKit's `<ConnectButton>`. Connecting wallet immediately transitions to `'challenges'`.
- **`'challenges'` view** — `ChallengesSection` + `ChallengeCard` step through `CHALLENGES` array one by one. `completedChallenges` is an index counter in `App`; wrong answers replay the same challenge. The guard `completedChallenges >= CHALLENGES.length` is checked *in render* (not in a `useEffect`) to avoid a one-frame render of `CHALLENGES[undefined]`.
- **Victory** — rendered when `completedChallenges >= CHALLENGES.length`; `VictorySection` shows the connected wallet address and POSTs it to the Telegram Bot API on submit.

Wallet state comes entirely from `wagmi`'s `useAccount()`. Disconnecting resets both `view` and `completedChallenges`.

### Key files

| File | Role |
|---|---|
| `src/wagmi.ts` | wagmi + RainbowKit config (chains: mainnet, sepolia) |
| `src/data/challenges.ts` | `CHALLENGES` array — add/edit quiz questions here |
| `src/components/VictorySection.tsx` | Telegram API call on wallet submit |
| `src/index.css` | Global Tailwind directives + custom utilities (`.glass`, `.neon-text-*`, `.neon-border-*`) |
| `tailwind.config.js` | Custom colors (`neonPurple`, `neonCyan`), font (`anime` → Orbitron), shadow (`neon`) |

### Telegram CORS note

The Telegram API call in `VictorySection` works from `localhost`. On a production domain it will be blocked by CORS. To fix for production, proxy the request through a serverless function (e.g. Vercel `/api/submit`) and update the fetch target.
