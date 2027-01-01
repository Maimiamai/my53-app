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
| `market.html` | Real-world Thai SIM seller channels (Shopee/Lazada, mall shops, lucky-number sites, carriers, vending), 7-law weighted map, and copyable 6-question Lawyer Brief |
| `questions.html` | Dedicated 40-question interactive due-diligence hub (6 stakeholder categories, progress bar, search, critical-only filter, localStorage answer notes, copy/print) |
| `venn.html` | Interactive 3-Circle Venn Feasibility Map + Profit/Hidden-Cost Simulator + Corporate Rep Checklist |
| `sim_types_guide_th.pdf` | Pre-rendered 3-page A4 Portrait print-ready PDF (`339 KB`) |
| `docs/questions_playbook_th.md` | Markdown source of truth for all 40 due-diligence questions |
| `docs/market_operations_and_legal_map_th.md` | Full Thai research base covering real-world market channels and 7 weighted Thai laws |
| `docs/lawyer_brief_th.md` | Focused 6-question brief prepared for Mia's personal lawyer |
| `docs/corporate_vending_sim_report_th.md` | Detailed Thai research report for the corporate vending-machine SIM model |
| `AGENTS.md`, `CLAUDE.md`, `HANDOFF.md`, `docs/decisions.md` | Miary continuity and governance files |

## Deployment (Static — No Build Step)

This site is pure static HTML + PDF with no build step:
- **Cloudflare Pages:** Connect `Maimiamai/my53-app`, branch `main`, build command empty, output directory `/`, then bind custom domain `work.miary.uk`.
- **GitHub Pages:** Branch `main`, folder `/ (root)`.

## Local Preview & Checks

Open `index.html` or `venn.html` directly in a browser, or run a lightweight Python static server from the repo root:

```bash
python3 -m http.server 8080
```
