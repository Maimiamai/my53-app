# MY53 · Thailand SIM & Lucky Number Guide (`work.miary.uk`)

Visual Thai-first guide explaining Thailand's mobile SIM card taxonomy, transfer-first resale rules, M2M/IoT vs Consumer SIM capabilities, and a 3-circle Venn feasibility map for operating a vending-machine company alongside lucky-number (`เบอร์มงคล`) sales.

- **Target custom domain:** `https://work.miary.uk/`
- **GitHub Pages preview:** `https://maimiamai.github.io/my53-app/`
- **Repository:** `Maimiamai/my53-app` (public)

## Start Here

- [`AGENTS.md`](./AGENTS.md) — repository rules and deployment guardrails
- [`HANDOFF.md`](./HANDOFF.md) — current status and resume instructions
- [`docs/decisions.md`](./docs/decisions.md) — durable decisions and scope notes

## File Inventory

| Path | Description |
| :--- | :--- |
| `index.html` | Visual SIM Family Tree Guide (v2, transfer-first 100%, STEP 1–4, printable CSS) |
| `market.html` | Real-world Thai SIM reseller database (8 models including MBK/Fortune wholesalers, consignment, TikTok Live/O2O), 15-law searchable weighted map, 10-point Safe Seller Shield, and copyable 6-question Lawyer Brief |
| `questions.html` | Dedicated 40-question interactive due-diligence hub (6 stakeholder categories, progress bar, search, critical-only filter, localStorage answer notes, copy/print) |
| `survey.html` | Mobile-first 18-question Story Stepper survey (2x2 large buttons, per-step Cloudflare D1 auto-save, resume & offline retry queue) |
| `admin.html` | Custom Username/Password protected admin report portal (responses, step-by-step save logs, edge/device metadata, Markdown/CSV/JSON export, 90-day purge, MY00 §6 audit logs) |
| `venn.html` | Interactive 3-Circle Venn Feasibility Map + Profit/Hidden-Cost Simulator + Corporate Rep Checklist |
| `sim_types_guide_th.pdf` | Pre-rendered 3-page A4 Portrait print-ready PDF (`339 KB`) |
| `migrations/0001_init.sql`, `migrations/0002_page_visits.sql` | Cloudflare D1 (SQLite) schema for `survey_sessions`, `survey_answers`, `survey_step_events`, `login_attempts`, `audit_logs`, and `page_visits` |
| `visit.js` | Shared lightweight passive visit beacon loaded by public pages (`/`, `/survey`, `/market`, `/questions`, `/venn`; excluded from `/admin`) |
| `shared/` | Shared Web Crypto auth/validation helpers (`security.js`) and core 18-question schema (`survey_data.js`) outside `/functions` |
| `functions/api/` | Cloudflare Pages Functions backend (`_middleware.js`, `visit.js`, `/survey/{start,step,complete}`, `/admin/{login,logout,session,logs}`) |
| `_headers` | Static security headers for Cloudflare Pages |
| `docs/questions_playbook_th.md` | Markdown source of truth for all 40 due-diligence questions |
| `docs/market_operations_and_legal_map_th.md` | Full Thai research base covering real-world market channels and 7 weighted Thai laws |
| `docs/lawyer_brief_th.md` | Focused 6-question brief prepared for Mia's personal lawyer |
| `docs/corporate_vending_sim_report_th.md` | Detailed Thai research report for the corporate vending-machine SIM model |
| `AGENTS.md`, `CLAUDE.md`, `HANDOFF.md`, `docs/decisions.md` | Miary continuity and governance files |

## Deployment (Cloudflare Pages + D1 — Dashboard-Managed Bindings)

This project is deployed on Cloudflare Pages (`my53-app` → `https://work.miary.uk/`) with **no build step** and **output directory `/`**.
- **Do NOT add `wrangler.jsonc` or `wrangler.toml`**: Cloudflare Dashboard bindings are the single source of truth so deployments do not overwrite dashboard secrets or D1 bindings.
- **Required D1 Binding:** `DB` → `my53-db-temp` (`4d1fc5f7-fa0b-448c-940f-3c92c5e85e7e`, initialized with `migrations/0001_init.sql`, temporary DB safe to export and delete once MY53 survey collection ends)
- **Required Encrypted Secrets (Pages → Settings → Variables and Secrets):**
  - `ADMIN_USERNAME`
  - `ADMIN_PASSWORD`
  - `SITE_PIN` (protects `/`, `/market`, `/questions`, `/venn`, PDF, and repo static files at the edge; `/survey` remains public without a PIN)
- **Optional Secrets / Env Vars:** `SESSION_SECRET`, `SURVEY_TOKEN_SECRET`, `IP_HASH_SALT`, `INVITE_CODE`
- **GitHub Pages:** Static preview only (`functions/` APIs do not run on GitHub Pages).

## Local Preview & Checks

Open `index.html` or `venn.html` directly in a browser, or run a lightweight Python static server from the repo root:

```bash
python3 -m http.server 8080
```
