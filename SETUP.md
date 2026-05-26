# Setup Guide

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `agent-skills-repo` (or your preferred name)
3. Description: "Curated collection of 464+ agent skills for AI coding"
4. Choose **Public** (so MCP server can access via raw URLs)
5. **DO NOT** initialize with README (we already have one)
6. Click "Create repository"

## Step 2: Initialize Git and Push

Open terminal in the `MCP-BUILDER` folder and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: 464 agent skills organized by category"

# Add your GitHub repository as remote
# Replace YOUR_USERNAME and YOUR_REPO with your actual values
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Step 3: Configure MCP Server

After pushing to GitHub, update the MCP server configuration:

1. Open `skill-repo/src/index.ts`
2. Find this line:
   ```typescript
   const GITHUB_RAW_BASE = "https://raw.githubusercontent.com/YOUR_USERNAME/YOUR_REPO/main/agents/skills";
   ```
3. Replace `YOUR_USERNAME` and `YOUR_REPO` with your actual GitHub username and repository name
4. Save the file

## Step 4: Build MCP Server

```bash
cd skill-repo
npm install
npm run build
```

## Step 5: Test MCP Server

Test with MCP Inspector:

```bash
npx @modelcontextprotocol/inspector node dist/index.js
```

This will open a web interface where you can test the tools:
- `list_categories` - See all 19 categories
- `list_skills` - List skills by category
- `search_skills` - Search for specific skills
- `read_skill_content` - Read full skill documentation
- `get_skill_metadata` - Get skill metadata only

## Step 6: Configure Claude Desktop

Add to your Claude Desktop config file:

**Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`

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

**Important**: Update the path to match your actual installation directory.

## Step 7: Restart Claude Desktop

Restart Claude Desktop to load the new MCP server.

## Verification

In Claude Desktop, you should now be able to:

1. Ask: "List all skill categories"
2. Ask: "Show me all AI/ML skills"
3. Ask: "Search for skills about testing"
4. Ask: "Read the content of the TDD skill"

## Troubleshooting

### MCP Server Not Showing Up

1. Check Claude Desktop logs:
   - Windows: `%APPDATA%\Claude\logs\`
   - macOS: `~/Library/Logs/Claude/`

2. Verify the path in config is correct
3. Make sure you ran `npm run build` in the skill-repo folder

### GitHub Fetch Errors

1. Verify your repository is **public**
2. Check the GitHub URL in `src/index.ts` is correct
3. Test the URL directly in browser:
   ```
   https://raw.githubusercontent.com/YOUR_USERNAME/YOUR_REPO/main/agents/skills/README.md
   ```

### Cache Issues

Delete the cache folder and restart:
```bash
rm -rf skill-repo/cache
```

## Next Steps

- ⭐ Star your repository on GitHub
- 📝 Customize the README with your information
- 🔄 Keep skills updated by pushing changes to GitHub
- 🤝 Share with the community

## GitHub Repository URL Format

Your skills will be accessible at:
```
https://raw.githubusercontent.com/YOUR_USERNAME/YOUR_REPO/main/agents/skills/{category}/{skill-name}/SKILL.md
```

Example:
```
https://raw.githubusercontent.com/taufikhdyt/agent-skills-repo/main/agents/skills/ai-ml/mcp-builder/SKILL.md
```
