---
name: audit-personal-website
description: Perform an independent, read-only audit of the whole personal academic website - biography, research claims, publications, teaching, talks, service, funding, hiring, links, browser behavior, accessibility, privacy, and release readiness. Use when asked to audit, review, or assess the release readiness of the personal website.
---

# Audit Personal Website

Read-only unless the user authorizes fixes. Do not commit, push, or deploy. Treat uncommitted changes as user work.

## Procedure

This repository is normally a submodule of the academic hub, which owns the full procedure. Follow these files there, and do not restate them:

1. `../../.agents/skills/verify-research-pages/SKILL.md` (gates for the Research page)
2. `../../.agents/skills/verify-research-pages/references/website-audit.md` (rules, "Adapting to the site", stages A to G, severity, score)
3. `../../.agents/skills/verify-research-pages/references/website-audit-templates.md` (reports)

If the hub is not available, say so, run the checks below, and mark facts that need `arya-academic-data` as UNVERIFIED.

This repository is public. Never write a report in it. Use the hub's `submodules/aria-research-lab.github.io/bugs-and-improvements/personal-website-audit/` (gitignored), with IDs `PS-`. Read the earlier findings first: keep their IDs, and do not reopen findings that the owner accepted, except for new evidence of a P0 or P1.

Finish in the conversation with the fix table: **#, Why, Current, Updated** ("Fix table" in the templates), one priority at a time, highest first. Give the exact current and replacement text, so that the owner can answer with numbers. Without evidence for a new value, ask in the Updated column. Apply only the numbers that the owner names.

## Checks for this site

- **Build:** build in a copy of the repository, so that tracked files do not change. Check the built HTML for escaped tags and for `language-plaintext highlighter-rouge` blocks (see `AGENTS.md`).
- **Layout:** no sideways scrolling on any page at 360, 390, 768, 1024, 1280, and 1440 px. Check the navigation bar first. The theme is light-only: in dark mode, pages stay light and readable.
- **CV:** `cv/CV_Shivvrat_Arya.pdf` matches the current CV build, and the pages agree with it. For the CV itself, use `audit-academic-cv` in the CV repository.
- **Biographies:** every length and the copy button give the same facts as `_data/pi.yml` and the CV.
- **Recruiting and funding:** the start terms are not in the past. Hiring text, table, and the lab website agree. Award numbers are not solicitation numbers, and the period fits the award year.
- **Papers:** one venue style, `Name (Venue Year)`, and the publisher link or DOI when one exists, the same on home, news, awards, Research, and Publications.
- **Teaching:** current offerings, dates, rooms, syllabi, and textbook chapters agree. No grades or private student data.
- **Boundary with the lab site:** the Research page stays a short agenda that links to the lab, without demos. Shared facts are the same on both sites.
- **Public repository:** no drafts, private notes, keys, or unlinked private files, in the tree or in the built site.
