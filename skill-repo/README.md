# Skill Repository MCP Server

MCP server for browsing and searching a curated collection of 464+ agent skills organized by category.

## Features

- **Browse by Category**: List all 19 skill categories
- **Search Skills**: Find skills by keyword across names and descriptions
- **Read Full Content**: Access complete skill documentation
- **Metadata Extraction**: Get quick skill information from frontmatter
- **GitHub-backed**: Skills fetched from GitHub repository with local caching

## Installation

```bash
npm install
npm run build
```

## Configuration

Before using, update the GitHub repository URL in `src/index.ts`:

```typescript
const GITHUB_RAW_BASE = "https://raw.githubusercontent.com/YOUR_USERNAME/YOUR_REPO/main/agents/skills";
```

Replace `YOUR_USERNAME` and `YOUR_REPO` with your actual GitHub repository details.

## Usage with Claude Desktop

Add to your Claude Desktop configuration (`claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "skill-repo": {
      "command": "node",
      "args": ["D:\\Belajar coding\\SKILL\\MCP-BUILDER\\skill-repo\\dist\\index.js"]
    }
  }
}
```

## Available Tools

### 1. `list_categories`
List all available skill categories.

**Example:**
```
Use list_categories to see all available categories
```

### 2. `list_skills`
List skills in a specific category or all categories.

**Parameters:**
- `category` (optional): Category name to filter by

**Example:**
```
Use list_skills with category "ai-ml" to see all AI/ML skills
```

### 3. `search_skills`
Search for skills by keyword.

**Parameters:**
- `query` (required): Search term
- `category` (optional): Filter by category

**Example:**
```
Use search_skills with query "testing" to find all testing-related skills
```

### 4. `read_skill_content`
Read the complete content of a specific skill.

**Parameters:**
- `category` (required): Category name
- `skill_name` (required): Skill folder name

**Example:**
```
Use read_skill_content with category "frontend" and skill_name "react-expert"
```

### 5. `get_skill_metadata`
Get only the metadata (frontmatter) of a skill.

**Parameters:**
- `category` (required): Category name
- `skill_name` (required): Skill folder name

**Example:**
```
Use get_skill_metadata with category "testing" and skill_name "tdd"
```

## Categories

The repository contains 19 categories:

- **accessibility** (8 skills) - WCAG compliance and inclusive design
- **ai-ml** (237 skills) - AI/ML systems and prompt engineering
- **api-design** (39 skills) - API design and interface patterns
- **backend** (7 skills) - Server-side development
- **ci-cd** (33 skills) - CI/CD pipelines and automation
- **code-quality** (4 skills) - Code review and refactoring
- **data-science** (5 skills) - Data analysis and visualization
- **debugging** (6 skills) - Error recovery and troubleshooting
- **design** (27 skills) - UI/UX design and prototyping
- **devops** (9 skills) - Infrastructure and cloud platforms
- **documentation** (1 skill) - Technical writing
- **frontend** (24 skills) - Frontend development
- **git-workflow** (14 skills) - Version control practices
- **performance** (21 skills) - Performance optimization
- **planning** (8 skills) - Project management
- **security** (9 skills) - Security and threat modeling
- **testing** (4 skills) - Testing methodologies
- **uncategorized** (1 skill) - Pending categorization
- **workflow** (7 skills) - Development processes

## Caching

Skills are cached locally for 1 hour to improve performance. Cache is stored in the `cache/` directory.

## Development

```bash
# Watch mode for development
npm run watch

# Build
npm run build

# Test with MCP Inspector
npx @modelcontextprotocol/inspector node dist/index.js
```

## License

MIT
