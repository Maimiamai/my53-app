# Repository Rules — `Maimiamai/my53-app` (`MY53`)

Follow canonical Miary rules in `Maimiamai/miary-home/WORKING_RULES.md` (`main`).

- **Project code:** `MY53` (`work.miary.uk`)
- **Visibility:** Public repository — **never** commit secrets, API tokens, personal ID numbers, bank details, private carrier contracts, or local machine paths (`/Users/...`).
- **Languages:** User-facing UI copy is Thai-first (with clear English telecom terms). GitHub commits, PRs, code comments, `HANDOFF.md`, and `docs/decisions.md` are written in English (except `MY00:STATUS.summary`, which may be concise Thai).
- **Branches & PRs:** Never push directly to `main`. Use `antigravity/...`, `claude/...`, or `chatgpt/...` branches, prefix commits with `[Antigravity]`, `[Claude]`, or `[ChatGPT]`, and open a PR.
- **Deploy gate:** `Deploy approval: required`. Do not bind or modify Cloudflare DNS, custom domains, or production settings without Mia's explicit approval.
- **Content constraints:** Maintain the locked operating assumption (`pay -> transfer ownership first -> hand over SIM 100%`) and clearly distinguish public primary-source rules from private corporate MSA terms requiring confirmation from a carrier account manager.
- **Static & backend checks before PR:** Verify HTML/JS files have balanced braces/parens/brackets, zero missing DOM IDs, zero emojis/dingbats in new pages, zero hardcoded secrets or local `/Users/` paths, valid relative imports in `shared/` and `functions/`, SQL migration (`migrations/0001_init.sql`) passes SQLite verification, and `sim_types_guide_th.pdf` remains readable.
- **Cloudflare D1 naming & bindings:** Follow `WORKING_RULES.md` Section 9 (`<project>-<purpose>-<prod|temp|preview>`). This project uses temporary D1 database `my53-db-temp` bound via Cloudflare Dashboard (`DB`); do **not** add `wrangler.jsonc` or `wrangler.toml`.
