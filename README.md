# Chessuck

Chess without a filter, with a free will.

Free, no paywall, no signup needed. Talk to your opponent while you play.

## Features
- Quick pairing, lobby and friend challenges
- Voice and text chat, with mute, report and block
- Standard and Fisher Random (Chess960)
- Play against Stockfish
- Opening and trap trainer
- Optional accounts with Elo rating

## Files
| File | What it is |
|---|---|
| `index.html` | Landing page |
| `play.html` | Online games |
| `review.html` | Game review |
| `computer.html` | Play Stockfish |
| `openings.html` | Openings and traps |
| `watch.html` | Watch a live game |
| `board.js`, `ui.css` | Board and styles |
| `variant960.js` | Fisher Random rules |
| `account.js` | Accounts and Elo |
| `config.js` | Supabase URL and publishable key |
| `api/` | Vercel functions |

## Setup
1. Create a Supabase project and put its URL and publishable key in `config.js`.
2. Run `reports.sql` and `accounts.sql` in the Supabase SQL Editor (once each).
3. In Supabase, turn **Confirm email** off for the Email provider.
4. Import the repo into Vercel.
5. Add these environment variables in Vercel, then redeploy:
   - `TURN_KEY_ID` and `TURN_API_TOKEN` (Cloudflare, for voice)
   - `LICHESS_TOKEN` (opening win rates)

Never put secret keys in the repo.

## Credits
Pieces (GPL-2.0+) and sounds (AGPL-3.0+) from [Lichess](https://github.com/lichess-org/lila), rules from [chess.js](https://github.com/jhlywa/chess.js) and [chessops](https://github.com/niklasf/chessops) (GPL-3.0+), engine [Stockfish](https://stockfishchess.org) (GPL), openings from [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings).
