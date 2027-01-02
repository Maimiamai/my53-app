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
| `market.html` | 4-tab real-world Thai SIM reseller database (8 models), 6 real Thai news case studies, 18-law searchable weighted map (incl. Price Act IB trap, Civil Code minor `<20`, consignment VAT 1.8M trap/Accounting Act/Stamp Duty, Platform Special Account, `ภ.ง.ด.94`, `*179*`, recycled numbers), 12-point Safe Seller Shield, and copyable 8-question Lawyer Brief |
| `suppliers.html` | Track 1: Wholesale & carrier dealer hub (5 tiers, 11 channels), Individual vs Juristic onboarding matrix (incl. consignment VAT trap), 9-point dealer checklist (`localStorage`, incl. BlacklistSeller check), copyable 6-question vendor inquiry script, MOQ/unit-cost simulator, and SIM inventory & activation-expiry tracker (CSV export/import for Google Sheets) |
| `numerology.html` | Track 2: Lucky number analyzer (10-digit & 7-digit sums, recursive roots, 8-cycle Thaksa with glossary & grade rationale, 6 career presets, batch lot screener), OCPB-verified LINE OA customer summary card, TikTok Live & LINE OA playbooks, and live OCPB Section 22 + Price Act IB-trap ad copy linter |
| `templates.html` | Track 3: Interactive white-paper A4 legal & operational template studio (Individual 40(8) vs Juristic Person + Unregistered Prepaid vs Transfer-First, 1-click sample data & placeholder highlights) covering PDPA Privacy Notice (72h breach & ROPA), Sales Agreement/Receipt (7-day claim, `<20` majority, POA stamp duty), Anti-Mule & AOC 1441 SOP (ABC Scam watermark/memo), and 1-page A4 Self-Activation Guide |
| `questions.html` | Dedicated 40-question interactive due-diligence hub (6 stakeholder categories, progress bar, search, critical-only filter, localStorage answer notes, copy/print) |
| `survey.html` | Mobile-first 18-question Story Stepper survey (2x2 large buttons, per-step Cloudflare D1 auto-save, resume & offline retry queue) |
| `admin.html` | Custom Username/Password protected admin report portal (responses, step-by-step save logs, edge/device metadata, Markdown/CSV/JSON export, 90-day purge, MY00 §6 audit logs) |
| `venn.html` | Interactive 3-Circle Venn Feasibility Map + Profit/Hidden-Cost Simulator + Corporate Rep Checklist |
| `sim_types_guide_th.pdf` | Pre-rendered 3-page A4 Portrait print-ready PDF (`339 KB`) |
| `migrations/0001_init.sql`, `migrations/0002_page_visits.sql` | Cloudflare D1 (SQLite) schema for `survey_sessions`, `survey_answers`, `survey_step_events`, `login_attempts`, `audit_logs`, and `page_visits` |
| `visit.js`, `nav_ui.js` | Shared lightweight scripts: passive visit beacon on public pages (excluded from `/admin`), and mobile hamburger drawer + fixed Scroll-to-Top button on the 7 main pages (excluded from `/survey` and `/admin`) |
| `shared/security.js`, `shared/survey_data.js` | Shared Web Crypto auth/validation helpers and core 18-question schema outside `/functions` |
| `shared/suppliers_data.js` | Track 1 pure-JS ES module: supplier tiers, 11 structured vendor records, Individual vs Juristic comparison data, 9-item checklist, `VENDOR_INQUIRY_SCRIPT`, activation-expiry classifier, RFC-4180 CSV builder/parser, filtering, and MOQ/cost estimator |
| `shared/numerology.js` | Track 2 pure-JS ES module: 8-cycle Thaksa rules, 10-digit/7-digit sums & recursive roots, `00–99` 2-digit pair catalog, 6 `CAREER_PRESETS`, birth-date/day-night mapping, scorer, `buildLineCustomerSummary`, and batch screener |
| `shared/marketing_compliance.js` | Track 2 pure-JS ES module: TikTok Live & LINE OA playbooks, negation-aware OCPB Section 22, Price Act IB-trap & anti-redirect ad copy linter, and compliant ad templates |
| `shared/legal_templates.js` | Track 3 pure-JS ES module: Individual 40(8) vs Juristic Person input validation, deterministic download filename builder, and renderer for 4 original Thai legal/SOP documents |
| `functions/api/` | Cloudflare Pages Functions backend (`_middleware.js`, `visit.js`, `/survey/{start,step,complete}`, `/admin/{login,logout,session,logs}`) |
| `tests/` | Automated verification suite: pure-JS ESM unit tests (`run_unit_tests.mjs`), Gate 2 regression suite (`regression_gate2.mjs`), static syntax/DOM/compliance/SQLite checks (`check_static.py`), and headless Chrome smoke checks (`smoke_browser.py`) |
| `_headers`, `favicon.svg`, `robots.txt`, `ui_polish.css` | Cloudflare Pages security headers, SVG favicon, crawler block (`Disallow: /`), and shared cross-OS Thai font (`IBM Plex Sans Thai`) / WCAG AA / toast / tab styles |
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
  - `SITE_PIN` (protects `/`, `/market`, `/suppliers`, `/numerology`, `/templates`, `/questions`, `/venn`, `shared/*`, PDF, and repo static files at the edge; `/survey` remains public without a PIN)
- **Optional Secrets / Env Vars:** `SESSION_SECRET`, `SURVEY_TOKEN_SECRET`, `IP_HASH_SALT`, `INVITE_CODE`
- **GitHub Pages:** Static preview only (`functions/` APIs do not run on GitHub Pages).

## Local Preview & Checks

Open `index.html` or `venn.html` directly in a browser, or run a lightweight Python static server from the repo root:

```bash
python3 -m http.server 8080
```
