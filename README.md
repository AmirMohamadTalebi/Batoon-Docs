# Batoon Documentation

مستندات فارسی Batoon در یک پروژه مستقل از کتابخانه.

This documentation describes Batoon 1.0.3 and preserves the historical 1.0.2 and beta references. The current GitHub distribution and PyPI status are tracked separately in the release page. The public documentation is hosted at [docs.mintra.ir](https://docs.mintra.ir/) through the existing GitHub Pages workflow. The library itself lives in [Batoon](https://github.com/AmirMohamadTalebi/Batoon).

Build the static site with `python -m pip install -r requirements-docs.txt` and `python -m mkdocs build --strict`. Use `PAGES_SITE_URL=https://docs.mintra.ir/ python .github/scripts/build_pages.py` for the Pages deployment build. The legacy Dockerfile and Nginx configuration remain available. No SDK installation, token, or API connection is needed to build documentation.
