# ADR-001: Choosing ESLint for Our Monorepo

Date: September 10, 2025

Status: ✅ Accepted

## Context

Our project uses a Turborepo to manage all our code in one place, which includes a frontend with Vue.js 3 and a backend with NestJS. We need one single tool to check our code for errors and keep the style consistent across both the frontend and backend.

We looked at new, faster tools like BiomeJS and Oxlint. They are written in Rust and are much faster than ESLint, which is a great benefit for our NestJS (TypeScript) code. The main question was whether these new tools could fully support our entire codebase, especially the Vue.js parts.

Here is a summary of the evaluation:

| Feature                         | ESLint                        | BiomeJS / Oxlint                                                                                                                                                          |
| ------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Speed                           | 🐢 Slower                     | 🚀 Much Faster                                                                                                                                                            |
| Understands Vue Templates?      | ✅ Yes, via vue-eslint-parser | ❌ No, lacks a special parser                                                                                                                                             |
| Works with NestJS (TypeScript)? | ✅ Yes, works great           | ✅ Yes, works great                                                                                                                                                       |
| Unified Tool for All Code?      | ✅ Yes, one tool for all      | ❌ No. Would still need ESLint for Vue templates, creating a two-tool setup. (Biome is strong at formatting, Oxlint at TS linting, but neither can handle Vue templates.) |

## Decision

We have decided to use ESLint as the standard and sole linting tool for the entire monorepo, covering both our Vue.js and NestJS projects.

## Consequences

This decision has the following consequences:

### Positive Consequences 👍

- **It Understands Vue Templates Perfectly:** This was the most important reason. ESLint uses a special parser called vue-eslint-parser that can understand the code inside the <template> part of our Vue files. The other tools don't have this special parser yet, so they can't check our Vue templates for errors. This capability is a must-have for us.
- **One Tool for Everything:** Using just one tool makes our project simpler. We don't have to manage two different linters for our frontend and backend.
- **Lots of Plugins and Support:** ESLint has a huge community and plugins for almost anything we might need in the future.

### Negative Consequences 👎

- **It's Slower:** We accept that checking our NestJS code will be slower with ESLint compared to the faster Rust-based tools.
- **Setup Can Be Tricky:** Setting up ESLint to work correctly for both Vue and NestJS can be a little complicated at first.

Overall, the need for a tool that fully supports our Vue.js code is more important than speed. Using ESLint everywhere gives us a single, reliable solution for the whole project.
