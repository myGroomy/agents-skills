---
name: plan-md-generator
description: >
  Generate a comprehensive, all-in-one plan.md file that acts as a project's single source of truth —
  combining CLAUDE.md-style AI context (stack, conventions, architecture rules) with full project planning
  (scope, milestones, task breakdown, decision log, and risk tracking). Use this skill whenever a user
  asks to "create a plan", "generate a project plan", "set up project context", "make a plan.md",
  "document the project", "create a blueprint", "set up CLAUDE.md", or starts a new project and needs
  structured documentation. Also trigger when the user says things like "let's plan this out", "I need
  a roadmap", "document how this should be built", or "generate project documentation". This skill
  produces a single structured plan.md file suitable for both human developers and AI assistants
  working on the project.
---

# plan.md Generator

Produces a single `plan.md` file that serves as the complete project context — readable by both humans and AI assistants. It combines developer context (CLAUDE.md style) with full project planning (scope, milestones, tasks, decisions, risks).

## Core Philosophy

`plan.md` is not just a planning doc — it is a **living context file**. Every AI assistant or developer joining the project should be able to read it and immediately understand:
- What the project is and why it exists
- How the codebase is structured and what conventions apply
- What has been decided and why
- What the current status is
- What needs to be done and in what order

## Step 1: Information Gathering

Before generating, extract as much context as possible from the conversation. Then ask only for what is missing. Prioritize these inputs:

**Must have:**
- Project name and one-line purpose
- Primary tech stack (languages, frameworks, key libraries)
- Target users / use case
- Rough scope (small script? web app? enterprise system?)

**Nice to have:**
- Existing folder structure (if any)
- Key constraints (deadlines, team size, infra limits)
- Known risks or dependencies
- Preferred conventions (naming, formatting, branching)

**If inputs are vague or missing:** Make reasonable assumptions, state them explicitly at the top of plan.md under `## Assumptions`, and proceed. Do not stall for perfect info.

## Step 2: Generate plan.md

Write the complete file following the **Full Structure** below. Do not skip sections — mark them `> TBD` if genuinely unknown rather than omitting them. The file must be self-contained.

### Full Structure

```
# [Project Name] — plan.md

> **Version:** 1.0 | **Last Updated:** [date] | **Status:** [Planning / In Progress / Stable]
> This file is the single source of truth for this project. Keep it updated as the project evolves.

---

## 1. Project Overview
## 2. Assumptions & Open Questions
## 3. Tech Stack & Environment
## 4. Architecture & System Design
## 5. Folder Structure & File Conventions
## 6. Code Conventions & Standards
## 7. AI Assistant Context (CLAUDE.md equivalent)
## 8. Scope & Feature List
## 9. Milestones & Timeline
## 10. Task Breakdown
## 11. Decision Log
## 12. Risk Register
## 13. Dependencies & Integrations
## 14. Testing Strategy
## 15. Deployment & Operations
## 16. Changelog
```

Read `references/sections.md` for the full specification of each section.

## Step 3: Quality Checks

Before outputting, verify:

- [ ] Section 7 (AI Context) has enough detail for a fresh Claude instance to work without asking basic questions
- [ ] Section 10 (Tasks) has at least the first milestone fully broken down into atomic, actionable items
- [ ] Section 11 (Decision Log) captures any decisions made during the planning conversation
- [ ] No section is entirely empty — use `> TBD: [what's needed]` instead
- [ ] The file reads coherently top-to-bottom as both a planning doc and a developer onboarding doc

## Step 4: Output

- Save as `plan.md` in the project root (or `/mnt/user-data/outputs/plan.md` if no project root exists)
- Present the file to the user via `present_files`
- Briefly note what was assumed vs confirmed, and suggest the top 3 things the user should fill in next

## Updating an Existing plan.md

If the user provides an existing `plan.md` and asks to update it:
1. Read the file fully first
2. Identify which sections are stale, incomplete, or missing
3. Apply targeted updates — do not rewrite sections that are still accurate
4. Append a new entry to `## 16. Changelog` describing what changed and why
5. Bump the version number in the header

## Maintenance Reminders

At the end of the generated plan.md, always include this block:

```markdown
---
## How to Keep This File Updated

- After each milestone: update status, move tasks to Done, add changelog entry
- After each architectural decision: add to Decision Log with rationale
- After discovering new risks: add to Risk Register
- When starting a new AI session: paste plan.md as context with message "Read this plan.md and use it as your project context"
```
