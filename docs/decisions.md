# Durable Decisions — `MY53` (`work.miary.uk`)

## 2026-12-31 — Assign project code `MY53` (skip `MY52`)
- **Decision:** Register this project as `MY53` (`Maimiamai/my53-app`, public) targeting `https://work.miary.uk/`.
- **Reason:** `Maimiamai/miary-home` `main` (`6191fb49`) listed projects up to `MY51`, and open PR #182 (`chatgpt/my52-affluent-routines`) had already claimed `MY52`. `work.miary.uk` did not appear in `data/catalog.json` (only `rf-work.miary.uk` under `MY48`).

## 2026-12-31 — Lock 100% Transfer-First Operating Rule
- **Decision:** Treat `customer pays -> complete ownership transfer -> hand over SIM` as a mandatory baseline across all guides and diagrams (excluding unregistered-SIM sales, which assign the buyer as the first registered owner directly).
- **Reason:** Mia confirmed she will never ship or hand over a SIM still registered under her personal or company name. Under this rule, the key remaining differentiators are (1) whether the SIM supports voice and bank/social OTP (`Consumer`/`Corporate Postpaid` yes vs `M2M`/`IoT` no), (2) contract lock-in (12–24 months) and shop transfer paperwork, and (3) anti-resale fleet contagion risk to the vending-machine corporate telecom account.

## 2026-12-31 — Show 3 Top-Level SIM Groups in Hero & Pre-Rendered A4 PDF
- **Decision:** Present `Consumer SIM`, `M2M / IoT SIM`, and `Unregistered Dealer SIM` together at the top of `index.html`, and ship a pre-rendered 3-page A4 Portrait PDF (`sim_types_guide_th.pdf`) generated cleanly via headless Chrome.
- **Reason:** Browser print alignment of responsive Tailwind grids can vary across viewers; shipping a verified static A4 PDF guarantees consistent layout for printing.

## 2026-12-31 — Public Static Repo + GitHub Pages Preview During Cloudflare MCP Block
- **Decision:** Publish `Maimiamai/my53-app` as a public static repository with GitHub Pages enabled as an immediate preview while `work.miary.uk` is attached via Cloudflare Pages.
- **Reason:** Cloudflare MCP `dns_records` and `execute` calls for `/zones` and `/pages/projects` returned `Forbidden: rejected by transport` in this session.

## 2027-01-01 — Expand `MY53` into Real-World Market & Legal-Weighting Knowledge Base + Lawyer Brief
- **Decision:** Document how established Thai sellers actually operate (Shopee/Lazada unregistered SIMs, mall `ลูกตู้`/sub-dealers with Smart Card Readers, 10,000+ lucky-number stock sites, carrier VIP/NBTC auctions, and corporate vending SIMs), weight 7 Thai laws into 4 tiers (`✓` / `!` / `?` / `✕`), and isolate exactly 6 high-ROI questions for Mia's personal lawyer in `market.html`, `docs/market_operations_and_legal_map_th.md`, and `docs/lawyer_brief_th.md`.
- **Reason:** Public research alone cannot settle private corporate MSA clauses (Anti-Resale / fleet contagion) or tailored tax/contract wording; focusing the database on lawful market paths maximizes practical options while keeping lawyer consultation fast and targeted.

## 2027-01-01 — Add Standalone 40-Question Due-Diligence Hub (`questions.html`)
- **Decision:** Create a dedicated page (`https://work.miary.uk/questions.html`) backed by `docs/questions_playbook_th.md` organizing 40 actionable questions across 6 stakeholders (carrier corporate sales, blank-SIM wholesalers, sub-dealer onboarding, vending engineers, lawyer/accountant, and market checks) with client-side `localStorage` tracking and note-taking.
- **Reason:** Separates field verification from background reading so Mia's vending-machine company team can track answers directly without adding backend storage or leaking private answers to a public repo.

## 2027-01-02 — Add 18-Question Mobile Survey (`survey.html`), D1 Backend (`my53-db-temp`), and Custom Admin Login (`admin.html`)
- **Decision:**
  - Launch a mobile-first **18-question Story Stepper** survey (`survey.html`, Style 3 with 18-segment progress bar and 2x2 large buttons) that immediately saves each step to **Cloudflare D1 (`my53-db-temp`, UUID `4d1fc5f7-fa0b-448c-940f-3c92c5e85e7e`)** via Cloudflare Pages Functions (`/api/survey/{start,step,complete}`). Full 40-question reference remains on `questions.html`.
  - Follow `WORKING_RULES.md` Section 9 (`<project>-<purpose>-<prod|temp|preview>`): name the database `my53-db-temp` (replacing inactive `miary-auth-preview`, UUID `1eeb1010-9241-49d8-a95f-de6a8e396994`, verified 0 queries over 30 days and last activity Nov 27 2026) with Mia's explicit approval so future quota cleanups can immediately identify it as a temporary `MY53` database.
  - Keep **Cloudflare Dashboard as the single source of truth** for D1 binding (`DB`) and encrypted secrets (`ADMIN_USERNAME`, `ADMIN_PASSWORD`); **do NOT add `wrangler.jsonc` or `wrangler.toml`** because committing a Wrangler config overrides and locks out Dashboard-managed bindings on Git-connected Cloudflare Pages projects.
  - Protect `admin.html` and `/api/admin/*` with a **custom Username + Password** form (NOT Cloudflare Access login) using constant-time SHA-256 + `crypto.subtle.timingSafeEqual`, domain-separated HMAC-SHA256 session cookies (`HttpOnly; Secure; SameSite=Strict; Max-Age=43200`), D1-backed brute-force lockout (5 failures / 15 min per hashed IP), and same-origin checks.
  - Follow `MY00` section 6 audit rules: label respondent names explicitly as unverified self-reported input, generate opaque `request_id` per API request, write append-only `survey_step_events` and `audit_logs`, keep admin views restricted, and enforce a 90-day retention field (`expires_at`) with an admin purge action.
- **Reason:** Maximizes completion rate for busy industry insiders on LINE/mobile, avoids lost answers on dropped sessions, eliminates any Cloudflare login requirement for Mia or respondents, and keeps all credentials out of the public repository.

### Cloudflare D1 Registry (`MY53`)

| DB Name | UUID | Project | Purpose | Disposal Rule |
| :--- | :--- | :--- | :--- | :--- |
| `my53-db-temp` | `4d1fc5f7-fa0b-448c-940f-3c92c5e85e7e` | `MY53` (`work.miary.uk`) | Temporary 18-question insider survey + page visits/IP analytics + MY00 section 6 audit logs (90-day retention; Asia Pacific; replaced inactive `miary-auth-preview` `1eeb1010-9241-49d8-a95f-de6a8e396994`) | Export `JSON`/`CSV`/`Markdown` from `admin.html`, then safe to delete/recycle once MY53 survey collection ends |

## 2027-01-02 — Expand `MY53` Market & Legal Database (8 Reseller Models, 15 Laws, 10-Point Shield)
- **Decision:** Expand `market.html` and `docs/market_operations_and_legal_map_th.md` from 5 → **8 Thailand reseller models** (adding MBK/Fortune wholesalers, zero-stock consignment/dropship, and TikTok Live/O2O + LINE OA) and from 7 → **15 weighted Thai statutes/regulations** (adding Consumer Protection exaggerated claims M.22/47, COD Dee-Delivery, e-Payment tax reporting, AMLO/AOC 1441 mule-account freeze protection, Computer Crime Act M.14(1), Civil Code right-of-use, NBTC auction/MNP rules, and Trademark Act), plus a searchable law filter and **10-point Safe Seller Operational Shield**.
- **Reason:** Ensures Mia builds an exhaustive compliance reference database while waiting for the 18 `/survey` responses from the vending-company insider.

## 2027-01-02 — Add Server-Side `SITE_PIN` Edge Gate (Exempt `/survey`)
- **Decision:** Add root Cloudflare Pages Functions middleware (`functions/_middleware.js`) plus `POST /api/pin/unlock` and `POST /api/pin/lock` backed by encrypted secret `SITE_PIN` (7-day HMAC-SHA256 `HttpOnly; Secure; SameSite=Strict` cookie, 5-attempt/15-min brute-force lockout in D1 `login_attempts`). Always exempt `/survey` (`/survey`, `/survey.html`), `/visit.js`, `/admin` (protected by its own Username/Password login), and `/api/*`.
- **Reason:** Keeps Mia's main research site private behind her own PIN while allowing survey respondents to open `https://work.miary.uk/survey` directly with zero friction. No secrets committed to GitHub.

## 2027-01-02 — Add All-Page Visit & IP Tracking (`page_visits`)
- **Decision:** Add a `page_visits` table (`migrations/0002_page_visits.sql`), `POST /api/visit`, and a single shared `visit.js` beacon on all public routes (`/`, `/survey`, `/market`, `/questions`, `/venn`; excluded from `/admin`), surfaced with KPIs, filters, CSV export, and delete controls inside `admin.html`.
- **Reason:** Captures IP, coarse geo, ISP/ASN, `?ref=`, and passive device/in-app browser info for every public visit — even before a respondent clicks Next in `/survey` — while keeping a 90-day retention policy (`expires_at`), per-IP rate limiting (120 writes/hour), and strict admin-only viewing per `MY00` section 6.
