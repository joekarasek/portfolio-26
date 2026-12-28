---
title: 'Essay blockquote italic treatment'
type: 'feature'
created: '2026-12-28'
status: 'done'
route: 'one-shot'
---

# Essay blockquote italic treatment

## Intent

**Problem:** Essay blockquotes used muted roman Literata at body size, so the questions and claims in the series read as quieter body copy.

**Approach:** Keep Literata, and set quotes in italic, a step larger, and in primary text color so they read as a spoken register inside the essay.

## Suggested Review Order

**Quote voice**

- Italic, larger, primary-color quotes mark the spoken questions in the essays.
  [`Writing.scss:373`](../../src/Writing.scss#L373)

- Nested emphasis stays roman so a term inside a quote can still show.
  [`Writing.scss:383`](../../src/Writing.scss#L383)

**Type tokens**

- Quote size and leading sit with the other essay type tokens.
  [`_tokens.scss:60`](../../src/styles/_tokens.scss#L60)
