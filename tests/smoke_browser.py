#!/usr/bin/env python3
"""Local HTTP + headless Google Chrome DOM smoke tests for MY53."""

import os
import re
import socket
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHROME_BIN = os.environ.get(
    "CHROME_BIN",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
)

HTML_PAGES = [
    "index.html",
    "market.html",
    "questions.html",
    "venn.html",
    "survey.html",
    "admin.html",
    "suppliers.html",
    "numerology.html",
    "templates.html",
]

SHARED_MODULES = [
    "shared/security.js",
    "shared/survey_data.js",
    "shared/suppliers_data.js",
    "shared/numerology.js",
    "shared/marketing_compliance.js",
    "shared/legal_templates.js",
    "visit.js",
    "nav_ui.js",
]

RENDER_PAGES = [
    "index.html",
    "market.html",
    "suppliers.html",
    "numerology.html",
    "templates.html",
]

failures = []


def fail(msg):
    failures.append(msg)
    print(f"[FAIL] {msg}")


def ok(msg):
    print(f"[PASS] {msg}")


def pick_ephemeral_port():
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def wait_for_port(port, timeout_sec=5.0):
    deadline = time.time() + timeout_sec
    while time.time() < deadline:
        try:
            with socket.create_connection(("127.0.0.1", port), timeout=0.25):
                return True
        except OSError:
            time.sleep(0.05)
    return False


def strip_script_and_style(dom_html):
    cleaned = re.sub(r"<script\b[^>]*>.*?</script>", "", dom_html, flags=re.IGNORECASE | re.DOTALL)
    cleaned = re.sub(r"<style\b[^>]*>.*?</style>", "", cleaned, flags=re.IGNORECASE | re.DOTALL)
    return cleaned


def fetch_http_200(opener, base_url, rel_path):
    url = f"{base_url}/{rel_path}"
    try:
        with opener.open(url, timeout=5) as resp:
            if resp.status != 200:
                fail(f"HTTP {resp.status} for {rel_path}")
                return False
            body = resp.read()
            if not body:
                fail(f"Empty HTTP body for {rel_path}")
                return False
            return True
    except Exception as exc:
        fail(f"HTTP fetch failed for {rel_path}: {exc}")
        return False


def dump_dom_chrome(url):
    if not Path(CHROME_BIN).exists():
        raise RuntimeError(f"Google Chrome not found at {CHROME_BIN}")

    env = os.environ.copy()
    for key in list(env.keys()):
        if "proxy" in key.lower():
            del env[key]

    with tempfile.TemporaryDirectory() as tmpdir:
        cmd = [
            CHROME_BIN,
            "--headless",
            "--no-sandbox",
            "--disable-gpu",
            "--no-proxy-server",
            f"--user-data-dir={tmpdir}",
            "--virtual-time-budget=4000",
            "--dump-dom",
            url,
        ]
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=30, env=env)
        if proc.returncode != 0:
            raise RuntimeError(f"Chrome exited {proc.returncode}: {proc.stderr.strip()[:300]}")
        if "<body" not in proc.stdout.lower():
            raise RuntimeError(f"Chrome returned incomplete DOM (len={len(proc.stdout)}): {proc.stderr.strip()[:300]}")
        return proc.stdout


def assert_contains_all(haystack, needles, label):
    for needle in needles:
        if needle not in haystack:
            fail(f"{label}: expected rendered DOM to contain {needle!r}")


def assert_contains_any(haystack, options, label, desc):
    if not any(opt in haystack for opt in options):
        fail(f"{label}: expected rendered DOM to contain {desc} ({options!r})")


def verify_rendered_page(base_url, page):
    url = f"{base_url}/{page}"
    try:
        dom = dump_dom_chrome(url)
    except Exception as exc:
        fail(f"{page} headless Chrome render failed: {exc}")
        return

    visible = strip_script_and_style(dom)
    if "<nav" not in visible.lower():
        fail(f"{page}: rendered DOM missing <nav>")

    for err_marker in ("ReferenceError", "SyntaxError", "TypeError", "Uncaught"):
        if err_marker in visible:
            fail(f"{page}: rendered DOM contains error marker {err_marker!r}")

    if re.search(r"\bNaN\b", visible):
        fail(f"{page}: rendered DOM contains NaN")

    if page in ("index.html", "market.html"):
        assert_contains_all(visible, ["suppliers.html", "numerology.html", "templates.html"], page)

    elif page == "suppliers.html":
        assert_contains_all(
            visible,
            ["AIS Partner", "True Smart Merchant", "MBK", "บุคคลธรรมดา", "นิติบุคคล", "สคริปต์ทักเช็กยี่ปั๊ว", "ตารางคุมสต็อก"],
            page,
        )
        assert_contains_any(visible, ["กสทช.", "NBTC"], page, "NBTC channel")
        assert_contains_any(visible, ["ต้นทุน", "MOQ"], page, "cost simulator / MOQ")
        assert_contains_any(visible, ["Google Sheets", ".csv"], page, "CSV export for Google Sheets")

    elif page == "numerology.html":
        assert_contains_all(
            visible,
            ["ทักษา", "กาลกิณี", "LINE OA", "มาตรา 22", "คัดลอกส่ง LINE OA", "เจ้าของกิจการ"],
            page,
        )
        assert_contains_any(visible, ["ผลรวม 10", "10 หลัก"], page, "10-digit sum output")
        assert_contains_any(visible, ["ผลรวม 7", "7 หลัก"], page, "7-digit sum output")
        assert_contains_any(visible, ["TikTok Live", "TikTok"], page, "TikTok Live playbook")
        assert_contains_any(visible, ["สคบ.", "ตรวจคำโฆษณา"], page, "OCPB ad copy linter")

    elif page == "templates.html":
        assert_contains_all(
            visible,
            ["PDPA", "ThaiD", "40(8)", "นิติบุคคล", ".txt", ".md"],
            page,
        )
        assert_contains_any(visible, ["1441", "AOC 1441"], page, "AOC 1441 / legal template content")

    ok(f"Headless Chrome DOM smoke verified for {page}")


def main():
    port = pick_ephemeral_port()
    base_url = f"http://127.0.0.1:{port}"
    server_proc = subprocess.Popen(
        [sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1", "--directory", str(ROOT)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    try:
        if not wait_for_port(port):
            fail(f"Local http.server failed to listen on {base_url}")
            sys.exit(1)

        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        all_assets = HTML_PAGES + SHARED_MODULES
        http_ok = 0
        for rel in all_assets:
            if fetch_http_200(opener, base_url, rel):
                http_ok += 1
        ok(f"HTTP 200 verified for {http_ok}/{len(all_assets)} HTML pages & shared JS modules")

        for page in RENDER_PAGES:
            verify_rendered_page(base_url, page)
    finally:
        server_proc.terminate()
        try:
            server_proc.wait(timeout=3)
        except subprocess.TimeoutExpired:
            server_proc.kill()

    if failures:
        print(f"\nBrowser smoke tests FAILED with {len(failures)} error(s).")
        sys.exit(1)
    print("\nAll browser smoke tests PASSED.")


if __name__ == "__main__":
    main()
