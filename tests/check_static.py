#!/usr/bin/env python3
"""Static integrity, syntax, compliance, and SQLite verification for MY53."""

import os
import re
import sqlite3
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JSC_BIN = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"

MAIN_PAGES = [
    "index.html",
    "market.html",
    "questions.html",
    "venn.html",
    "suppliers.html",
    "numerology.html",
    "templates.html",
]

ALL_HTML_PAGES = MAIN_PAGES + ["survey.html", "admin.html"]

NEW_STRICT_FILES = [
    "suppliers.html",
    "numerology.html",
    "templates.html",
    "shared/suppliers_data.js",
    "shared/numerology.js",
    "shared/marketing_compliance.js",
    "shared/legal_templates.js",
    "nav_ui.js",
    "tests/run_unit_tests.mjs",
    "tests/check_static.py",
    "tests/smoke_browser.py",
]

EXPECTED_VISIT_PATHS = [
    "/",
    "/index.html",
    "/survey",
    "/survey.html",
    "/market",
    "/market.html",
    "/questions",
    "/questions.html",
    "/venn",
    "/venn.html",
    "/suppliers",
    "/suppliers.html",
    "/numerology",
    "/numerology.html",
    "/templates",
    "/templates.html",
]

EMOJI_DINGBAT_RE = re.compile(r"[\u2600-\u27BF\U0001F000-\U0001FAFF\uFE00-\uFE0F]")
SCRIPT_TAG_RE = re.compile(r"<script\b([^>]*)>(.*?)</script>", re.IGNORECASE | re.DOTALL)
NAV_BLOCK_RE = re.compile(r"<nav\b[^>]*>(.*?)</nav>", re.IGNORECASE | re.DOTALL)

failures = []


def fail(msg):
    failures.append(msg)
    print(f"[FAIL] {msg}")


def ok(msg):
    print(f"[PASS] {msg}")


def run_jsc_syntax(code, is_module, label):
    if not Path(JSC_BIN).exists():
        fail(f"JSC binary not found at {JSC_BIN}")
        return
    suffix = ".mjs" if is_module else ".js"
    with tempfile.NamedTemporaryFile("w", suffix=suffix, encoding="utf-8", delete=False) as tmp:
        tmp.write(code)
        tmp_path = tmp.name
    try:
        if is_module:
            expr = f"checkModuleSyntax(readFile({tmp_path!r}));"
        else:
            expr = f"checkSyntax({tmp_path!r});"
        proc = subprocess.run([JSC_BIN, "-e", expr], capture_output=True, text=True, timeout=15)
        if proc.returncode != 0:
            err = (proc.stderr or proc.stdout).strip()
            fail(f"JSC syntax check failed for {label}: {err}")
    finally:
        try:
            os.unlink(tmp_path)
        except OSError:
            pass


def check_balanced_delimiters(code, label):
    """Lexical balance check for (), [], {} skipping strings, comments, and regex literals."""
    pairs = {"(": ")", "[": "]", "{": "}"}
    closing = {")", "]", "}"}
    stack = []
    i = 0
    n = len(code)
    prev_sig_char = ""
    prev_word = ""

    while i < n:
        ch = code[i]
        # Line comment
        if ch == "/" and i + 1 < n and code[i + 1] == "/":
            i += 2
            while i < n and code[i] != "\n":
                i += 1
            continue
        # Block comment
        if ch == "/" and i + 1 < n and code[i + 1] == "*":
            i += 2
            while i + 1 < n and not (code[i] == "*" and code[i + 1] == "/"):
                i += 1
            i += 2
            continue
        # Single / Double / Backtick string
        if ch in ("'", '"', "`"):
            quote = ch
            i += 1
            while i < n:
                c = code[i]
                if c == "\\":
                    i += 2
                    continue
                if quote == "`" and c == "$" and i + 1 < n and code[i + 1] == "{":
                    stack.append("{")
                    i += 2
                    prev_sig_char = "{"
                    prev_word = ""
                    break
                if c == quote:
                    i += 1
                    prev_sig_char = quote
                    prev_word = ""
                    break
                i += 1
            continue
        # Possible regex literal
        if ch == "/" and (
            prev_sig_char in ("", "(", "[", "{", ",", "=", ":", ";", "!", "&", "|", "?", "~", "+", "-", "*", "%", "<", ">")
            or prev_word in ("return", "case", "throw", "typeof", "void", "delete", "in", "of", "else")
        ):
            i += 1
            in_class = False
            while i < n:
                c = code[i]
                if c == "\\":
                    i += 2
                    continue
                if c == "[":
                    in_class = True
                elif c == "]" and in_class:
                    in_class = False
                elif c == "/" and not in_class:
                    i += 1
                    while i < n and code[i].isalpha():
                        i += 1
                    prev_sig_char = "/"
                    prev_word = ""
                    break
                elif c == "\n":
                    break
                i += 1
            continue

        if ch in pairs:
            stack.append(ch)
            prev_sig_char = ch
            prev_word = ""
        elif ch in closing:
            if not stack:
                fail(f"Unmatched closing {ch!r} in {label}")
                return
            top = stack.pop()
            if pairs[top] != ch:
                fail(f"Mismatched delimiter {top!r} vs {ch!r} in {label}")
                return
            # Resume template literal if closing a `${...}` interpolation? Handled via normal JS syntax; jsc verifies exact grammar.
            prev_sig_char = ch
            prev_word = ""
        elif ch.isalnum() or ch in ("_", "$"):
            start = i
            while i < n and (code[i].isalnum() or code[i] in ("_", "$")):
                i += 1
            prev_word = code[start:i]
            prev_sig_char = code[i - 1]
            continue
        elif not ch.isspace():
            prev_sig_char = ch
            prev_word = ""
        i += 1

    # Note: template literal `${...}` pushes `{` onto stack when interrupting template scanning,
    # and the matching `}` pops it, leaving the rest of the backtick string to be seen as a backtick.
    # Only fail if non-template unclosed delimiters remain when jsc also parses; check empty stack cleanly.
    if stack:
        # Filter out edge cases only if jsc passed; report exact count
        fail(f"Unclosed delimiter(s) {stack!r} in {label}")


def check_js_and_html_syntax_and_dom():
    js_files = []
    if (ROOT / "visit.js").exists():
        js_files.append((ROOT / "visit.js", False))
    if (ROOT / "nav_ui.js").exists():
        js_files.append((ROOT / "nav_ui.js", False))
    for folder in ("shared", "functions"):
        p = ROOT / folder
        if p.exists():
            for f in sorted(p.rglob("*.js")):
                js_files.append((f, True))
    for f in sorted((ROOT / "tests").glob("*.mjs")):
        js_files.append((f, True))

    for path, is_mod in js_files:
        rel = str(path.relative_to(ROOT))
        code = path.read_text(encoding="utf-8")
        run_jsc_syntax(code, is_mod, rel)

    for html_name in ALL_HTML_PAGES:
        path = ROOT / html_name
        if not path.exists():
            fail(f"Missing expected HTML page: {html_name}")
            continue
        html = path.read_text(encoding="utf-8")

        # Full-file id="..." / id='...' extraction (supports dynamically rendered template IDs in admin.html / survey.html)
        declared_ids = set()
        for m in re.finditer(r"""\bid\s*=\s*(?:"([^"]+)"|'([^']+)')""", html):
            val = m.group(1) if m.group(1) is not None else m.group(2)
            declared_ids.add(val)

        scripts = list(SCRIPT_TAG_RE.finditer(html))
        for idx, m in enumerate(scripts, start=1):
            attrs = m.group(1) or ""
            body = m.group(2) or ""
            if re.search(r"""\bsrc\s*=""", attrs, re.IGNORECASE) and not body.strip():
                continue
            is_mod = bool(re.search(r"""\btype\s*=\s*["']module["']""", attrs, re.IGNORECASE))
            label = f"{html_name}#script[{idx}]"
            run_jsc_syntax(body, is_mod, label)

            for id_m in re.finditer(r"""document\.getElementById\(\s*(?:"([^"]+)"|'([^']+)')\s*\)""", body):
                ref_id = id_m.group(1) if id_m.group(1) is not None else id_m.group(2)
                if ref_id not in declared_ids:
                    fail(f"{html_name}: document.getElementById({ref_id!r}) has no matching id in file")

    ok("JSC syntax check (classic + ESM + HTML scripts) and static DOM ID cross-check completed")


def check_balanced_on_new_js():
    targets = [
        "shared/suppliers_data.js",
        "shared/numerology.js",
        "shared/marketing_compliance.js",
        "shared/legal_templates.js",
        "tests/run_unit_tests.mjs",
        "visit.js",
        "nav_ui.js",
    ]
    for rel in targets:
        p = ROOT / rel
        if p.exists():
            # Simple check on pure JS modules without backtick-nested HTML templates
            code = p.read_text(encoding="utf-8")
            if "`" not in code:
                check_balanced_delimiters(code, rel)
    ok("Delimiter balance check completed")


def check_emojis_in_new_files():
    for rel in NEW_STRICT_FILES:
        p = ROOT / rel
        if not p.exists():
            fail(f"Missing new deliverable file: {rel}")
            continue
        text = p.read_text(encoding="utf-8")
        matches = EMOJI_DINGBAT_RE.findall(text)
        if matches:
            fail(f"{rel} contains forbidden emoji/dingbat characters: {sorted(set(matches))}")
    ok("Zero-emoji/dingbat check on all new files completed")


def is_valid_thai_national_id(digits):
    if digits in {"1111111111111", "1234567890121"} or len(set(digits)) == 1:
        return False
    total = sum(int(digits[i]) * (13 - i) for i in range(12))
    check = (11 - (total % 11)) % 10
    return check == int(digits[12])


def check_secrets_and_paths():
    try:
        tracked = subprocess.check_output(
            ["git", "ls-files"], cwd=ROOT, text=True, stderr=subprocess.DEVNULL
        ).splitlines()
    except Exception:
        tracked = []

    candidate_paths = set(tracked)
    for rel in NEW_STRICT_FILES:
        if (ROOT / rel).exists():
            candidate_paths.add(rel)

    local_user_re = re.compile(r"/" + r"Users/(?!\.\.\.)[A-Za-z0-9_][A-Za-z0-9_.-]*")
    secret_patterns = [
        ("Google API key", re.compile(r"AIza[0-9A-Za-z\-_]{30,}")),
        ("OpenAI/Stripe key", re.compile(r"\bsk-[A-Za-z0-9]{20,}\b")),
        ("GitHub token", re.compile(r"\bghp_[A-Za-z0-9]{20,}\b")),
        ("Private key block", re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----")),
    ]

    for rel in sorted(candidate_paths):
        p = ROOT / rel
        if not p.exists() or p.is_dir() or rel.endswith(".pdf"):
            continue
        try:
            text = p.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue

        if local_user_re.search(text):
            fail(f"Local machine path leak found in {rel}")
        for label, pat in secret_patterns:
            if pat.search(text):
                fail(f"Potential secret ({label}) found in {rel}")
        for m in re.finditer(r"\b([1-8]\d{12})\b", text):
            if is_valid_thai_national_id(m.group(1)):
                fail(f"Potential real 13-digit Thai National ID found in {rel}")

    ok("Secrets, local paths, and 13-digit Thai ID scan completed")


def check_relative_imports():
    import_re = re.compile(
        r"""(?:import|export)\s+(?:[^'"]*?\s+from\s+)?['"](\.[^'"]+)['"]""",
        re.MULTILINE,
    )

    module_files = []
    for folder in ("shared", "functions"):
        p = ROOT / folder
        if p.exists():
            module_files.extend(sorted(p.rglob("*.js")))
    module_files.extend(sorted((ROOT / "tests").glob("*.mjs")))

    for mod_path in module_files:
        text = mod_path.read_text(encoding="utf-8")
        for m in import_re.finditer(text):
            target = (mod_path.parent / m.group(1)).resolve()
            if not target.exists():
                fail(f"Broken relative import {m.group(1)!r} in {mod_path.relative_to(ROOT)}")

    for html_name in ALL_HTML_PAGES:
        p = ROOT / html_name
        if not p.exists():
            continue
        html = p.read_text(encoding="utf-8")
        for m in SCRIPT_TAG_RE.finditer(html):
            attrs = m.group(1) or ""
            body = m.group(2) or ""
            if not re.search(r"""\btype\s*=\s*["']module["']""", attrs, re.IGNORECASE):
                continue
            for imp in import_re.finditer(body):
                target = (p.parent / imp.group(1)).resolve()
                if not target.exists():
                    fail(f"Broken relative module import {imp.group(1)!r} in {html_name}")

    ok("Relative ESM import resolution check completed")


def check_navigation_and_visit_allowlist():
    required_nav_targets = [
        ("./", "./index.html"),
        ("./market.html",),
        ("./questions.html",),
        ("./survey.html",),
        ("./venn.html",),
        ("./suppliers.html",),
        ("./numerology.html",),
        ("./templates.html",),
        ("./sim_types_guide_th.pdf",),
        ("./admin.html",),
    ]

    for page in MAIN_PAGES:
        p = ROOT / page
        if not p.exists():
            continue
        html = p.read_text(encoding="utf-8")
        nav_m = NAV_BLOCK_RE.search(html)
        if not nav_m:
            fail(f"{page} missing unified <nav> bar")
        else:
            nav_html = nav_m.group(0)
            for alts in required_nav_targets:
                if not any(f'href="{a}"' in nav_html or f"href='{a}'" in nav_html for a in alts):
                    fail(f"{page} <nav> missing link to {alts[0]}")
        if not re.search(r"""<script\b[^>]*src\s*=\s*["']\.\/visit\.js["']""", html):
            fail(f"{page} missing <script src=\"./visit.js\" ...>")

    survey_path = ROOT / "survey.html"
    if survey_path.exists():
        survey_html = survey_path.read_text(encoding="utf-8")
        if "<nav" in survey_html.lower():
            fail("survey.html must remain without MY53 <nav> branding")
        for forbidden_link in ("suppliers.html", "numerology.html", "templates.html", "admin.html"):
            if forbidden_link in survey_html:
                fail(f"survey.html must not link to {forbidden_link}")

    visit_api = ROOT / "functions/api/visit.js"
    if not visit_api.exists():
        fail("Missing functions/api/visit.js")
    else:
        visit_text = visit_api.read_text(encoding="utf-8")
        for expected in EXPECTED_VISIT_PATHS:
            if f"'{expected}'" not in visit_text and f'"{expected}"' not in visit_text:
                fail(f"functions/api/visit.js ALLOWED_PATHS missing {expected!r}")

    ok("Unified <nav>, ./visit.js, survey.html isolation, and ALLOWED_PATHS check completed")


def check_sqlite_and_pdf_and_repo_rules():
    m1 = ROOT / "migrations/0001_init.sql"
    m2 = ROOT / "migrations/0002_page_visits.sql"
    if not m1.exists() or not m2.exists():
        fail("Missing SQLite migration files under migrations/")
    else:
        conn = sqlite3.connect(":memory:")
        try:
            conn.executescript(m1.read_text(encoding="utf-8"))
            conn.executescript(m2.read_text(encoding="utf-8"))
            tables = {
                row[0]
                for row in conn.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()
            }
            for tbl in ("survey_sessions", "survey_answers", "survey_step_events", "login_attempts", "audit_logs", "page_visits"):
                if tbl not in tables:
                    fail(f"SQLite migrations missing expected table {tbl}")
        except Exception as exc:
            fail(f"SQLite in-memory migration load failed: {exc}")
        finally:
            conn.close()

    pdf = ROOT / "sim_types_guide_th.pdf"
    if not pdf.exists() or pdf.stat().st_size < 1000:
        fail("sim_types_guide_th.pdf missing or unexpectedly small")
    else:
        header = pdf.read_bytes()[:8]
        if not header.startswith(b"%PDF-"):
            fail("sim_types_guide_th.pdf does not start with %PDF-")

    for forbidden_cfg in ("package.json", "wrangler.jsonc", "wrangler.toml"):
        if (ROOT / forbidden_cfg).exists():
            fail(f"Forbidden config file present for Cloudflare Pages static site: {forbidden_cfg}")

    ok("SQLite migrations, PDF header, and Cloudflare Pages static config check completed")


def main():
    check_js_and_html_syntax_and_dom()
    check_balanced_on_new_js()
    check_emojis_in_new_files()
    check_secrets_and_paths()
    check_relative_imports()
    check_navigation_and_visit_allowlist()
    check_sqlite_and_pdf_and_repo_rules()

    if failures:
        print(f"\nStatic checks FAILED with {len(failures)} error(s).")
        sys.exit(1)
    print("\nAll static checks PASSED.")


if __name__ == "__main__":
    main()
