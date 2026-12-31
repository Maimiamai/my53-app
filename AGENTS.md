# Repository Rules — `Maimiamai/my53-app` (`MY53`)

Follow canonical Miary rules in `Maimiamai/miary-home/WORKING_RULES.md` (`main`).

- **Project code:** `MY53` (`work.miary.uk`)
- **Visibility:** Public repository — **never** commit secrets, API tokens, personal ID numbers, bank details, private carrier contracts, or local machine paths (`/Users/...`).
- **Languages:** User-facing UI copy is Thai-first (with clear English telecom terms). GitHub commits, PRs, code comments, `HANDOFF.md`, and `docs/decisions.md` are written in English (except `MY00:STATUS.summary`, which may be concise Thai).
- **Branches & PRs:** Never push directly to `main`. Use `antigravity/...`, `claude/...`, or `chatgpt/...` branches, prefix commits with `[Antigravity]`, `[Claude]`, or `[ChatGPT]`, and open a PR.
- **Deploy gate:** `Deploy approval: required`. Do not bind or modify Cloudflare DNS, custom domains, or production settings without Mia's explicit approval.
- **Content constraints:** Maintain the locked operating assumption (`pay -> transfer ownership first -> hand over SIM 100%`) and clearly distinguish public primary-source rules from private corporate MSA terms requiring confirmation from a carrier account manager.
- **Static assets check before PR:** Verify `index.html` and `venn.html` have balanced JS braces/parens/brackets, zero missing DOM IDs, zero local `/Users/` paths, and that `sim_types_guide_th.pdf` remains readable.
