# Agent Guidelines for shivvrat.github.io

Personal academic Jekyll website.

If parent workspace documentation is available, refer to:
- `../../docs/submodules/personal-site.md`

## Basic Guidelines
- Follow existing patterns and styles across `_pages/` and `_data/`.
- Use the `agents-maintenance` skill before editing `AGENTS.md` or any `AGENTS.override.md`.
- For a read-only audit of the whole site, use the `audit-personal-website` skill (`.agents/skills/audit-personal-website/SKILL.md`, linked from `.claude/skills` and `.codex/skills`).
- Test builds locally with Docker before committing:
  ```bash
  bash ./docker-jekyll.sh compile
  ```

## Public Repository
This repository is public, so every committed file and its Git history are public, also files that Jekyll excludes from the site.

- Never commit an email address, phone number, or other contact detail of a student or teaching assistant, in any file, including syllabus PDFs. Names of teaching assistants are allowed; students contact them through the course site.
- Never commit secrets, private notes, or unpublished research.
- Give every stylesheet or script from a CDN a fixed version, an `integrity` hash, and `crossorigin="anonymous"`, unless the provider serves changing files (Google Fonts, Google Analytics).

## HTML Inside Markdown Pages and Includes
`_config.yml` sets `kramdown.parse_block_html: true` and `html_to_native: true`, so Kramdown parses lines indented 4 or more spaces inside `_pages/*.md` or Markdown-included `_includes/*.html` files as indented code blocks (`language-plaintext highlighter-rouge`) and escapes HTML tags as literal text.

- Add `markdown="0"` on the outer wrapper element of any raw HTML block inside `_pages/*.md` or an `_includes/*.html` partial included by a `.md` page.
- Never indent any line by 4 or more spaces (including multi-line attributes, nested tags, or Liquid-rendered output) inside `_pages/*.md` or Markdown-included `_includes/*.html` partials; keep indentation at 0–2 spaces and trim Liquid whitespace with `{%- ... -%}`.
- After editing any `_pages/*.md`, `_includes/*.html`, or bibliography layout, run `bash ./docker-jekyll.sh compile` (or `docker compose run --rm site bundle exec jekyll build`) and inspect the built `_site/` HTML to confirm no unintended `language-plaintext highlighter-rouge` blocks or escaped tags (`&lt;div`, `&lt;input`, `&lt;button`, `&lt;a`) appear.

## Visual & Theme Conventions
This site renders on a light white/navy/royal-blue canvas (`#ffffff`, `#003366`, `#3f62d8`, `#f0f4ff`). Preserve a restrained academic look without bright multi-color button borders or mismatched dark surfaces.

- **Keep widgets light-only**: Do not add `@media (prefers-color-scheme: dark)` blocks that turn individual controls dark on top of the white page layout. Use explicit light hex colors (`#ffffff`, `#f8f9fa`, `#f0f4ff`, `#2c3e50`, `#dee2e6`) for component surfaces/text and set `color-scheme: light` so widgets remain light-only across browsers.
- **Share one CSS rule for equivalent components across pages**: Define styles for elements reused across pages (topic tag pills, resource/action buttons, award badges) once in `assets/css/custom.css` using shared selectors instead of duplicating rules in page-specific stylesheets (`bibliography.css`, `research.css`). Set `min-block-size: auto; min-height: auto;` on compact inline `<a>`/`<button>` pills and buttons so `assets/css/responsive.css`'s `44px` `--hit-min` rule never inflates them on pages that load `responsive.css`.
- **Keep four distinct academic pill/button families**:
  - **Venue badges (`.pub-venue-badge`)**: Compact solid academic tags (`4px` radius, white text) — `#003366` (conferences), `#1b4965` (journals), `#52606d` (workshops/preprints/theses).
  - **Action buttons (`.btn-pdf`, `.btn-arxiv`, `.btn-doi`, `.btn-code`, `.btn-poster`, `.btn-slides`, `.btn-video`, `.btn-library`, `.btn-website`, `.btn-bib`, `.btn-abstract`, `a.project-resource-btn`)**: One uniform soft-blue rectangular button style (`6px` radius, `#f0f4ff` fill, `var(--primary-navy)` text, `1px solid #c7d7f8` border; hover `var(--light-blue)` / `var(--secondary-blue)`). The only exception is `.btn-pdf`, the one filled button (white text on `var(--secondary-blue)`, hover `#2f4fbf`), so a paper's PDF stands out; do not fill any other action button.
  - **Topic tag pills (`button.pub-tag-pill`, `a.pillar-tag-pill`)**: Quiet full-rounded cool-gray pills (`9999px` radius, `#f1f5f9` fill, `#475569` text, `1px solid #e2e8f0`; hover `#e6f0ff` / `var(--primary-navy)`).
  - **Awards & distinctions (`.paper-award`, `.award-badge`, `.btn-award`, `.btn-certificate`)**: Reserve warm amber/gold exclusively for honors and distinctions.

## Toolkit profile: academic-web-presence

Also follow the `academic-web-presence` profile instructions in [AGENTS.academic-web-presence.md](AGENTS.academic-web-presence.md).

@AGENTS.academic-web-presence.md
