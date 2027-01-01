"""Prepare the MkDocs artifact for the GitHub Pages project subpath."""
from __future__ import annotations

import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / "site"


def main() -> None:
    url = os.environ.get("PAGES_SITE_URL", "https://amirmohamadtalebi.github.io/Batoon-Docs/")
    parsed = urlsplit(url)
    if parsed.scheme != "https" or not parsed.hostname or parsed.query or parsed.fragment:
        raise ValueError("GitHub Pages site URL must be a clean HTTPS URL")
    base = parsed.path.rstrip("/")
    if not re.fullmatch(r"(?:/[A-Za-z0-9_.-]+)*", base) or ".." in base.split("/"):
        raise ValueError("Unsupported Pages base path")
    env = dict(os.environ, PAGES_SITE_URL=url.rstrip("/") + "/")
    subprocess.run(
        [sys.executable, "-m", "mkdocs", "build", "--strict", "-f",
         "mkdocs.pages.yml", "--site-dir", str(SITE)],
        cwd=ROOT, env=env, check=True,
    )
    # The existing Runflare Dockerfile copies these public downloads separately.
    if (ROOT / "downloads").is_dir():
        shutil.copytree(ROOT / "downloads", SITE / "downloads", dirs_exist_ok=True)
    # Material uses these variables from its own stylesheet; the existing CSS
    # deliberately references the deployment root. Rebase only the artifact,
    # keeping the original custom-domain / Runflare configuration intact.
    css = SITE / "stylesheets" / "batoon.css"
    contents = css.read_text(encoding="utf-8")
    icons = re.findall(r'url\("(/assets/icons-d2/[^"]+)"\)', contents)
    if not icons:
        raise RuntimeError("Expected existing icon references not found")
    for icon in icons:
        if not (SITE / icon.lstrip("/")).is_file():
            raise RuntimeError(f"Missing icon: {icon}")
    css.write_text(contents.replace('url("/assets/icons-d2/', f'url("{base}/assets/icons-d2/'), encoding="utf-8")
    required = (
        "index.html", "quickstart/index.html", "stable-release/index.html",
        "search/search_index.json", "stylesheets/batoon.css",
        "assets/fonts/community-sans/CommunitySans.woff2",
        "assets/fonts/community-sans/OFL.txt",
        "downloads/Batoon-Part1-Links-and-Install.html",
    )
    for path in required:
        if not (SITE / path).is_file():
            raise RuntimeError(f"Required public asset missing: {path}")
    print(f"Verified {len(icons)} icon references and {len(required)} required files for {url}")

if __name__ == "__main__":
    main()
