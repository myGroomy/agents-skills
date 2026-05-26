# Agent Skills Repository

A curated collection of **464 production-grade engineering skills** for AI coding agents, organized into 19 categories.

## 📚 Repository Structure

```
agents/
└── skills/
    ├── accessibility/      (8 skills)
    ├── ai-ml/             (237 skills)
    ├── api-design/        (39 skills)
    ├── backend/           (7 skills)
    ├── ci-cd/             (33 skills)
    ├── code-quality/      (4 skills)
    ├── data-science/      (5 skills)
    ├── debugging/         (6 skills)
    ├── design/            (27 skills)
    ├── devops/            (9 skills)
    ├── documentation/     (1 skill)
    ├── frontend/          (24 skills)
    ├── git-workflow/      (14 skills)
    ├── performance/       (21 skills)
    ├── planning/          (8 skills)
    ├── security/          (9 skills)
    ├── testing/           (4 skills)
    ├── uncategorized/     (1 skill)
    └── workflow/          (7 skills)
```

## 🎯 What's Inside

Each skill is a structured workflow document (SKILL.md) that guides AI agents through specific engineering practices:

- **Step-by-step processes** for implementation
- **Anti-rationalization tables** (common excuses + rebuttals)
- **Verification requirements** (evidence-based validation)
- **Red flags** to watch for
- **Integration points** with other skills

## 🚀 Usage

### Browse on GitHub
Navigate through the `agents/skills/` directory to explore skills by category.

### Use with MCP Server
Access skills programmatically using the `skill-repo` MCP server:

```bash
cd skill-repo
npm install
npm run build
```

See [skill-repo/README.md](skill-repo/README.md) for detailed MCP server setup.

### Direct File Access
Skills can be accessed directly via GitHub raw URLs:
```
https://raw.githubusercontent.com/YOUR_USERNAME/YOUR_REPO/main/agents/skills/{category}/{skill-name}/SKILL.md
```

## 📊 Statistics

- **Total Skills**: 464
- **Categories**: 19
- **Source Folders**: Consolidated from 6 different repositories
- **Duplicates Removed**: 442

## 🏷️ Categories

### Development Lifecycle

**Define & Plan**
- `planning` - Task breakdown, estimation, project management

**Build**
- `frontend` - React, Vue, Angular, web development
- `backend` - Server-side, databases, microservices
- `api-design` - REST, GraphQL, interface design
- `ai-ml` - AI/ML systems, LLM, prompt engineering
- `data-science` - Data analysis, visualization

**Verify & Test**
- `testing` - TDD, E2E, unit testing
- `debugging` - Error recovery, troubleshooting

**Review & Optimize**
- `code-quality` - Code review, refactoring
- `security` - Vulnerability assessment, threat modeling
- `performance` - Optimization, profiling
- `accessibility` - WCAG compliance, inclusive design

**Ship & Maintain**
- `ci-cd` - Pipelines, automation, deployment
- `devops` - Infrastructure, cloud, monitoring
- `git-workflow` - Version control, branching

**Support**
- `documentation` - Technical writing, ADRs
- `workflow` - Development processes, methodologies
- `design` - UI/UX, design systems

## 📖 Skill Anatomy

Each skill follows a consistent structure:

```markdown
---
name: skill-name
description: Brief description
tags: [tag1, tag2]
---

# Skill Title

## Overview
What this skill does and when to use it

## Process
Step-by-step workflow

## Verification
How to validate success

## Red Flags
Warning signs to watch for

## Integration Points
Related skills and tools
```

## 🔄 Migration

This repository was reorganized on 2026-05-26 from multiple source folders:
- `.agents/skills/` (442 skills)
- `agent-skills/skills/` (21 skills)
- `skills/` (443 skills)

See [agents/skills/MIGRATION-LOG.md](agents/skills/MIGRATION-LOG.md) for detailed migration history.

## 🤝 Contributing

Skills are curated from various sources. To contribute:

1. Follow the skill anatomy structure
2. Place in appropriate category
3. Include clear verification criteria
4. Add integration points with related skills

## 📄 License

See individual skill files for licensing information.

## 🔗 Related Projects

- **MCP Server**: [skill-repo](skill-repo/) - Browse skills via Model Context Protocol
- **Original Sources**: 
  - [agent-skills](https://github.com/cyanheads/agent-skills)
  - Various community contributions

---

**Total Skills**: 464 | **Last Updated**: 2026-05-26
