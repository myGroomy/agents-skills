#!/usr/bin/env node

/**
 * Skill Repository MCP Server
 * 
 * Provides access to a curated collection of 464+ agent skills organized by category.
 * Supports DUAL MODE:
 *   1. LOCAL mode  - reads directly from local filesystem (fast, works offline)
 *   2. GITHUB mode - fetches from GitHub repository with local caching (requires internet)
 * 
 * Priority: LOCAL > GITHUB (uses GitHub only if local path is not available)
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";
import { promises as fs } from "fs";
import { join, dirname, resolve } from "path";
import { fileURLToPath } from "url";
import { existsSync } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ============================================================
// CONFIGURATION
// ============================================================

// GitHub Configuration — replace with your actual repo details
const GITHUB_USERNAME = "myGroomy";
const GITHUB_REPO = "agents-skills";
const GITHUB_BRANCH = "main";
const GITHUB_RAW_BASE = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${GITHUB_REPO}/${GITHUB_BRANCH}/agents/skills`;

// Local path — relative to this file (goes up from dist/ to skill-repo/, then up to MCP-BUILDER/, then agents/skills/)
const LOCAL_SKILLS_PATH = resolve(__dirname, "..", "..", "agents", "skills");

// Cache configuration (for GitHub mode)
const CACHE_DIR = join(__dirname, "..", "cache");
const CACHE_DURATION = 1000 * 60 * 60; // 1 hour

// ============================================================
// STARTUP MODE DETECTION
// ============================================================

const IS_LOCAL_MODE = existsSync(LOCAL_SKILLS_PATH);

// Log mode on startup
process.stderr.write(
  IS_LOCAL_MODE
    ? `[skill-repo] Running in LOCAL mode — reading from: ${LOCAL_SKILLS_PATH}\n`
    : `[skill-repo] Running in GITHUB mode — fetching from: ${GITHUB_RAW_BASE}\n`
);

// ============================================================
// CATEGORIES
// ============================================================

const CATEGORIES = [
  "accessibility",
  "ai-ml",
  "api-design",
  "backend",
  "ci-cd",
  "code-quality",
  "data-science",
  "debugging",
  "design",
  "devops",
  "documentation",
  "frontend",
  "git-workflow",
  "performance",
  "planning",
  "security",
  "testing",
  "uncategorized",
  "workflow",
] as const;

type Category = typeof CATEGORIES[number];

// Category descriptions
const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  accessibility: "WCAG compliance, accessibility auditing, and inclusive design",
  "ai-ml": "AI/ML systems, LLM security, prompt engineering, and model training",
  "api-design": "API design, interface design, and contract-first development",
  backend: "Server-side development, databases, and microservices",
  "ci-cd": "Continuous integration, deployment pipelines, and automation",
  "code-quality": "Code review, refactoring, simplification, and linting",
  "data-science": "Data analysis, visualization, and statistical modeling",
  debugging: "Error recovery, troubleshooting, and root cause analysis",
  design: "UI/UX design, design systems, and prototyping",
  devops: "Infrastructure, cloud platforms, monitoring, and observability",
  documentation: "Technical writing, ADRs, and API documentation",
  frontend: "Frontend development with React, Vue, Angular, and web technologies",
  "git-workflow": "Version control, branching strategies, and commit practices",
  performance: "Performance optimization, profiling, and load testing",
  planning: "Task breakdown, estimation, and project management",
  security: "Vulnerability assessment, penetration testing, and threat modeling",
  testing: "TDD, E2E testing, unit testing, and integration testing",
  uncategorized: "Skills pending categorization",
  workflow: "Development processes, spec-driven development, and methodologies",
};

// ============================================================
// INTERFACES
// ============================================================

interface SkillMetadata {
  name: string;
  description: string;
  category: Category;
  [key: string]: any;
}

interface CachedData {
  timestamp: number;
  data: any;
}

interface SearchResult {
  category: Category;
  name: string;
  description: string;
  match_in_content?: boolean;
}

// ============================================================
// LOCAL MODE UTILITIES
// ============================================================

async function localListSkillsInCategory(category: Category): Promise<string[]> {
  const categoryPath = join(LOCAL_SKILLS_PATH, category);
  try {
    const entries = await fs.readdir(categoryPath, { withFileTypes: true });
    return entries
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .sort();
  } catch {
    return [];
  }
}

async function localReadSkillContent(category: Category, skillName: string): Promise<string> {
  const skillPath = join(LOCAL_SKILLS_PATH, category, skillName, "SKILL.md");
  try {
    return await fs.readFile(skillPath, "utf-8");
  } catch {
    throw new Error(`Skill not found: ${category}/${skillName}/SKILL.md`);
  }
}

async function localSearchSkills(
  query: string,
  searchInContent: boolean,
  category?: Category
): Promise<SearchResult[]> {
  const results: SearchResult[] = [];
  const searchCategories = category ? [category] : CATEGORIES;
  const queryLower = query.toLowerCase();

  for (const cat of searchCategories) {
    const skills = await localListSkillsInCategory(cat);
    for (const skillName of skills) {
      const nameMatch = skillName.toLowerCase().includes(queryLower);
      let contentMatch = false;
      let description = "";

      try {
        const content = await localReadSkillContent(cat, skillName);
        const metadata = parseSkillMetadata(content);
        description = metadata?.description || "";

        if (!nameMatch && searchInContent) {
          contentMatch = content.toLowerCase().includes(queryLower);
        }
      } catch {
        // skip unreadable skills
      }

      if (nameMatch || contentMatch || description.toLowerCase().includes(queryLower)) {
        results.push({
          category: cat,
          name: skillName,
          description: description || "No description available",
          match_in_content: contentMatch,
        });
      }
    }
  }

  return results;
}

// ============================================================
// CACHE UTILITIES (for GitHub mode)
// ============================================================

async function getCached(key: string): Promise<any | null> {
  try {
    const cachePath = join(CACHE_DIR, `${key}.json`);
    const content = await fs.readFile(cachePath, "utf-8");
    const cached: CachedData = JSON.parse(content);
    if (Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }
  } catch {
    // Cache miss
  }
  return null;
}

async function setCache(key: string, data: any): Promise<void> {
  try {
    await fs.mkdir(CACHE_DIR, { recursive: true });
    const cachePath = join(CACHE_DIR, `${key}.json`);
    const cached: CachedData = { timestamp: Date.now(), data };
    await fs.writeFile(cachePath, JSON.stringify(cached, null, 2));
  } catch {
    // Cache write failed, continue
  }
}

// ============================================================
// GITHUB MODE UTILITIES
// ============================================================

async function fetchFromGitHub(path: string): Promise<string> {
  const url = `${GITHUB_RAW_BASE}/${path}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`GitHub fetch failed: ${response.status} ${response.statusText} — ${url}`);
  }
  return await response.text();
}

async function githubListSkillsInCategory(category: Category): Promise<string[]> {
  const cacheKey = `list_${category}`;
  const cached = await getCached(cacheKey);
  if (cached) return cached;

  const indexContent = await fetchFromGitHub(`${category}/index.md`);
  const skillRegex = /\[([^\]]+)\]\(\.\/([^/]+)\/SKILL\.md\)/g;
  const skills: string[] = [];
  let match;
  while ((match = skillRegex.exec(indexContent)) !== null) {
    skills.push(match[2]);
  }

  await setCache(cacheKey, skills);
  return skills;
}

async function githubReadSkillContent(category: Category, skillName: string): Promise<string> {
  const cacheKey = `skill_${category}_${skillName}`;
  const cached = await getCached(cacheKey);
  if (cached) return cached;

  const content = await fetchFromGitHub(`${category}/${skillName}/SKILL.md`);
  await setCache(cacheKey, content);
  return content;
}

// ============================================================
// UNIFIED INTERFACE (delegates to local or GitHub)
// ============================================================

async function listSkillsInCategory(category: Category): Promise<string[]> {
  return IS_LOCAL_MODE
    ? localListSkillsInCategory(category)
    : githubListSkillsInCategory(category);
}

async function readSkillContent(category: Category, skillName: string): Promise<string> {
  return IS_LOCAL_MODE
    ? localReadSkillContent(category, skillName)
    : githubReadSkillContent(category, skillName);
}

// ============================================================
// METADATA PARSER
// ============================================================

function parseSkillMetadata(content: string): SkillMetadata | null {
  const frontmatterRegex = /^---\n([\s\S]*?)\n---/;
  const match = content.match(frontmatterRegex);
  if (!match) return null;

  const metadata: any = {};
  const lines = match[1].split("\n");
  for (const line of lines) {
    const colonIndex = line.indexOf(":");
    if (colonIndex > 0) {
      const key = line.substring(0, colonIndex).trim();
      const value = line.substring(colonIndex + 1).trim();
      // Remove surrounding quotes if present
      metadata[key] = value.replace(/^["']|["']$/g, "");
    }
  }
  return metadata as SkillMetadata;
}

// ============================================================
// TOOL HANDLERS
// ============================================================

async function handleListCategories(): Promise<string> {
  // Also include skill counts when in local mode
  const categories = await Promise.all(
    CATEGORIES.map(async (cat) => {
      let skillCount: number | undefined;
      if (IS_LOCAL_MODE) {
        const skills = await localListSkillsInCategory(cat);
        skillCount = skills.length;
      }
      return {
        name: cat,
        description: CATEGORY_DESCRIPTIONS[cat] || "No description available",
        ...(skillCount !== undefined && { skill_count: skillCount }),
      };
    })
  );
  return JSON.stringify(categories, null, 2);
}

async function handleListSkills(category?: Category): Promise<string> {
  const results: Array<{ category: string; skills: string[]; count: number }> = [];
  const categoriesToList = category ? [category] : CATEGORIES;

  for (const cat of categoriesToList) {
    const skills = await listSkillsInCategory(cat);
    results.push({ category: cat, skills, count: skills.length });
  }

  return JSON.stringify(results, null, 2);
}

async function handleSearchSkills(
  query: string,
  category?: Category,
  searchInContent = false
): Promise<string> {
  if (IS_LOCAL_MODE) {
    const results = await localSearchSkills(query, searchInContent, category);
    return JSON.stringify(
      {
        query,
        total_results: results.length,
        results,
      },
      null,
      2
    );
  }

  // GitHub mode — name-only search
  const results: SearchResult[] = [];
  const searchCategories = category ? [category] : CATEGORIES;
  const queryLower = query.toLowerCase();

  for (const cat of searchCategories) {
    try {
      const skills = await githubListSkillsInCategory(cat);
      for (const skillName of skills) {
        if (skillName.toLowerCase().includes(queryLower)) {
          try {
            const content = await githubReadSkillContent(cat, skillName);
            const metadata = parseSkillMetadata(content);
            results.push({
              category: cat,
              name: skillName,
              description: metadata?.description || "No description available",
            });
          } catch {
            // skip
          }
        }
      }
    } catch {
      // skip category
    }
  }

  return JSON.stringify({ query, total_results: results.length, results }, null, 2);
}

async function handleReadSkillContent(category: Category, skillName: string): Promise<string> {
  return readSkillContent(category, skillName);
}

async function handleGetSkillMetadata(category: Category, skillName: string): Promise<string> {
  const content = await readSkillContent(category, skillName);
  const metadata = parseSkillMetadata(content);

  if (!metadata) {
    // If no frontmatter, extract title from first H1
    const titleMatch = content.match(/^#\s+(.+)/m);
    return JSON.stringify(
      {
        name: skillName,
        category,
        title: titleMatch?.[1] || skillName,
        description: "No frontmatter found",
      },
      null,
      2
    );
  }

  return JSON.stringify({ ...metadata, category }, null, 2);
}

async function handleGetServerInfo(): Promise<string> {
  const totalSkills = IS_LOCAL_MODE
    ? (
        await Promise.all(CATEGORIES.map((c) => localListSkillsInCategory(c)))
      ).reduce((sum, skills) => sum + skills.length, 0)
    : 464; // approximate

  return JSON.stringify(
    {
      mode: IS_LOCAL_MODE ? "local" : "github",
      local_path: IS_LOCAL_MODE ? LOCAL_SKILLS_PATH : null,
      github_url: !IS_LOCAL_MODE ? GITHUB_RAW_BASE : null,
      total_skills: totalSkills,
      categories: CATEGORIES.length,
      cache_duration_minutes: CACHE_DURATION / 60000,
    },
    null,
    2
  );
}

// ============================================================
// TOOL DEFINITIONS
// ============================================================

const tools: Tool[] = [
  {
    name: "get_server_info",
    description: "Get information about the skill-repo MCP server, including mode (local/github), total skills, and configuration.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_categories",
    description: "List all 19 available skill categories with descriptions and skill counts.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_skills",
    description: "List all skills in a specific category or all categories. Returns skill names and counts.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: `Filter by category. Available: ${CATEGORIES.join(", ")}. Omit to list all.`,
          enum: [...CATEGORIES],
        },
      },
    },
  },
  {
    name: "search_skills",
    description: "Search for skills by keyword in skill names, descriptions, and optionally full content.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search keyword to match against skill names and descriptions",
        },
        category: {
          type: "string",
          description: "Optional: Filter search to a specific category",
          enum: [...CATEGORIES],
        },
        search_in_content: {
          type: "boolean",
          description: "If true, also searches inside the full SKILL.md content (slower but more thorough). Default: false.",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "read_skill_content",
    description: "Read the complete SKILL.md content of a specific skill including all documentation, examples, and guidelines.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "Category the skill belongs to",
          enum: [...CATEGORIES],
        },
        skill_name: {
          type: "string",
          description: "Skill folder name (e.g. 'react-expert', 'tdd', 'docker-security')",
        },
      },
      required: ["category", "skill_name"],
    },
  },
  {
    name: "get_skill_metadata",
    description: "Get only the metadata/frontmatter of a skill (name, description, tags) without the full content. Useful for quick lookups.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "Category the skill belongs to",
          enum: [...CATEGORIES],
        },
        skill_name: {
          type: "string",
          description: "Skill folder name",
        },
      },
      required: ["category", "skill_name"],
    },
  },
];

// ============================================================
// SERVER SETUP
// ============================================================

const server = new Server(
  { name: "skill-repo", version: "1.1.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools }));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    let text: string;

    switch (name) {
      case "get_server_info":
        text = await handleGetServerInfo();
        break;

      case "list_categories":
        text = await handleListCategories();
        break;

      case "list_skills":
        text = await handleListSkills(args?.category as Category | undefined);
        break;

      case "search_skills": {
        const query = args?.query as string;
        if (!query) throw new Error("query parameter is required");
        text = await handleSearchSkills(
          query,
          args?.category as Category | undefined,
          (args?.search_in_content as boolean) ?? false
        );
        break;
      }

      case "read_skill_content": {
        const category = args?.category as Category;
        const skillName = args?.skill_name as string;
        if (!category || !skillName) throw new Error("category and skill_name are required");
        text = await handleReadSkillContent(category, skillName);
        break;
      }

      case "get_skill_metadata": {
        const category = args?.category as Category;
        const skillName = args?.skill_name as string;
        if (!category || !skillName) throw new Error("category and skill_name are required");
        text = await handleGetSkillMetadata(category, skillName);
        break;
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }

    return { content: [{ type: "text", text }] };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return {
      content: [{ type: "text", text: `Error: ${errorMessage}` }],
      isError: true,
    };
  }
});

// ============================================================
// MAIN
// ============================================================

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  process.stderr.write("Skill Repository MCP Server v1.1.0 running on stdio\n");
}

main().catch((error) => {
  process.stderr.write(`Fatal error: ${error}\n`);
  process.exit(1);
});
