# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences with equal weight:

- **Research evaluators**: professors, lab PIs and graduate admissions readers judging research questions, method rigor, and publications.
- **Engineering hiring**: people hiring for LLM / ML systems roles, judging shipped systems, measured results, stack, and leadership.

Both arrive from a resume, an email signature, or a paper link and decide within a minute whether to read further.

## Product Purpose

The personal portfolio site of Jae Wang Lee (zaeee-wang.github.io): a web edition of the current resume. It shows what he builds, the evidence behind it, and how to reach him. Success: a visitor can state his focus and two concrete results after one screen, and can find any project, paper, or award quickly.

## Positioning

Builds LLM agents in which deterministic code, not the model, computes values and enforces constraints, with evaluation harnesses that make failures measurable. Medical AI is the main application domain (first-author arXiv preprint on silent PHI access by medical AI agents, 374,000 agent trials), alongside smart-city video analytics and LLM serving on A100/H100.

## Operating Context

- Visitors usually hold the resume PDF alongside; the site must agree with it fact for fact.
- Bilingual: English and Korean, switchable on the page. The English resume is the source text.
- Deployed to GitHub Pages from `main` via `.github/workflows/deploy.yml`.

## Capabilities and Constraints

- Stack: Vite + React 19 + TypeScript + Tailwind CSS 3, single page.
- Light and dark themes, defaulting to the system setting.
- Public contact items: email, phone, GitHub (github.com/zaeee-wang), ORCID (0009-0002-7228-1270).
- Not published on the site: GPA, resume PDF download.
- Some project repositories are private; only link repositories confirmed public.

## Brand Commitments

- The visual concept follows the resume PDF (JaeWangLee_Resume_minimal_1.pdf): typographic, label column plus content column, hairline section rules, Inter, bold key phrases, accent-colored key figures, right-aligned dates. Pinned by the owner.
- The hero visual is the owner's Spline DNA scene (chosen over a self-built three.js helix after comparing both), on a black hero.
- Free Unsplash photographs may be used for project imagery; attribution is optional under the Unsplash License, so none is shown, and each photo's source is recorded in src/credits.json.

## Evidence on Hand

- The resume PDF (8 pages) is the complete fact sheet: experience, 13 projects, 2 other projects, skills, publications, awards, training, leadership.
- arXiv:2611.02319 (first author). Poster at Ajou SOFTCON 2026-2, 2nd prize (Self-Directed Research track).
- GitHub repositories: MARSDatathon, CoffeeRecipe, IIT_DroneLearning, OnGuard, SignUP (from the previous site), all under github.com/zaeee-wang.
- No testimonials, logos, or client quotes exist; do not invent any. Results not yet public (osteoporosis external validation) stay unstated.

## Product Principles

1. The resume is the source of truth; every figure on the site matches it.
2. Show the evidence: numbers, method, and honest limits (e.g. "contrast, not a service effect") over adjectives.
3. Research and engineering carry equal weight; neither is a footnote to the other.
4. Fast and readable first; the 3D visual never blocks reading or scrolling.

## Accessibility & Inclusion

WCAG AA contrast in both themes, keyboard navigable, visible focus, reduced motion honored (3D visual rests), `lang` attribute follows the selected language.
