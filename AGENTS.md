# Portfolio 2026

Personal portfolio site. Vite + React, with essay content in markdown.

## Where things are

- Page copy and UI: `src/`
- Published essays: `content/writing/*.md`
- Series title and overview: `src/content/articles.ts`
- Design tokens: `src/styles/_tokens.scss`
- Essay drafts may also live in `/Users/karasek/Notes/writing/`. Edit Notes only when asked to sync drafts.

## Verification

Match the check to the change. The user reviews the running site themselves.

- Copy, typo, and other low-risk content edits: change the source and stop. Trust that the new text will render. Do not start a server, open the browser, or click through pages to confirm a string change.
- If a test asserts the old copy, update that assertion. Skip the full test suite unless the change touches logic those tests cover.
- Browser checks are for layout, interaction, motion, routing, and other visual or behavioral work where reading the source is not enough.
- Do not start a BMad implementation workflow for a small copy or style edit unless asked.

## Known pitfalls

- Agents have treated small copy edits as full UI work: starting servers and navigating pages to confirm text that was already changed in source.
- `_bmad/`, `.agents/`, and `_bmad-output/` are tooling and planning artifacts, not site content.
