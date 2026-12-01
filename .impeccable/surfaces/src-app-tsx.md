---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: ["src/content.ts"]
---

# Surface: portfolio home (single page)

Scope: the whole one-page site, src/App.tsx, src/content.ts. Visitor mode: Experience (a portfolio; the work leads).
Audience and job: research evaluators and engineering hiring, equal weight; decide within a minute whether to read on, then find specifics.
Proof: resume facts only (figures, paper, awards). Constraints: EN/KO toggle, light/dark, GitHub Pages, no GPA, no PDF download.

## Direction contract

THESIS: The resume as a web page opening on the owner's Spline DNA. Brief cards up front, the full resume entry one click away in a dialog. Refuses both the dark-hero-plus-same-card-grid default and a raw resume dump.

OWN-WORLD: Paper white / ink black grounds, neutral grays, one indigo accent kept for figures and links. Hairline rules, 12px-radius hairline cards, pill buttons and chips. Inter Black display (as on the previous site), Inter text, Noto Sans KR for Hangul. Grayscale photographs that take colour on hover. A black hero in both themes holding the owner's Spline X-ray DNA scene.

STORY: The visitor reads the name, focus and one-line thesis, turns the DNA, scans experience and project cards with their key figures, opens any card for the resume-level detail, then emails.

FIRST VIEWPORT: Left column: JAE WANG LEE / Portfolio in Inter Black about 5rem, role, thesis, Currently row, "See projects" solid pill and email outline pill. Right 72%, full height: the Spline DNA scene, faded under the text by a left mask; text sits at the browser's left margin. Primary action: See projects.

FORM: Resume-document form, owner-pinned, revised by owner feedback (metal, interactive, previous fonts, brief cards with details). seed: none (pinned) "spline처럼 해야하니까 메탈의 느낌과 인터랙티브 느낌도 줄 수 있어야 해 ... 컴포넌트에 간략하게 있다가 자세히 보기 눌러야 자세히 resume처럼". Signature interaction: drag orbits the Spline DNA; the wheel always scrolls the page. Motion grammar: one hero entrance (text rise), quiet card lifts, no scroll fade-ins.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
