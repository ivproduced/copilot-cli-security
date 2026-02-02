# Installation Guide

Quick installation guide for the GitHub Copilot CLI Security Extension.

## Step 1: Install Prerequisites

### GitHub Copilot CLI
```bash
# macOS/Linux
brew install copilot-cli

# Or via npm
npm install -g @github/copilot
```

### Node.js (if not already installed)
```bash
# macOS
brew install node

# Or download from https://nodejs.org/
```

## Step 2: Set Up the Extension

1. **Navigate to the extension directory:**
   ```bash
   cd /Users/eucanndev/copilot-cli-security
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Build the project:**
   ```bash
   npm run build
   ```

4. **Install the custom agent:**
   ```bash
   # Create agents directory
   mkdir -p ~/.copilot/agents
   
   # Copy the agent
   cp -r agent ~/.copilot/agents/security
   ```

5. **Update the MCP server path:**
   
   Edit `~/.copilot/agents/security/agent.json` and replace the path in the `args` field:
   
   ```json
   {
     "mcpServers": {
       "copilot-security-mcp": {
         "type": "local",
         "command": "node",
         "args": ["/Users/eucanndev/copilot-cli-security/dist/index.js"]
       }
     }
   }
   ```

6. **Install skills (optional):**
   ```bash
   mkdir -p ~/.copilot/skills
   cp -r .copilot/skills/* ~/.copilot/skills/
   ```

7. **Install OSV-Scanner for dependency scanning (optional):**
   ```bash
   brew install osv-scanner
   ```

## Step 3: Verify Installation

1. **Launch Copilot CLI:**
   ```bash
   copilot
   ```

2. **Switch to the security agent:**
   ```
   /agent security
   ```

3. **Test with a simple query:**
   ```
   Hello, can you help me analyze code for security issues?
   ```

If the agent responds, you're all set! 🎉

## Next Steps

- Read the [README.md](README.md) for usage examples
- Review [agent/instructions.md](agent/instructions.md) to understand the security analysis capabilities
- Check the skills in `.copilot/skills/` for quick commands

## Troubleshooting

If you encounter issues:

1. **Check the build output:**
   ```bash
   npm run build
   ```

2. **Verify file permissions:**
   ```bash
   ls -la dist/
   chmod +x dist/index.js
   ```

3. **Test the MCP server directly:**
   ```bash
   node dist/index.js
   ```

4. **Check Copilot CLI logs:**
   Look for error messages when launching the agent

5. **Restart Copilot CLI:**
   Sometimes a restart is needed after installing new agents

## Alternative: Development Mode

For development or testing, you can run the MCP server in watch mode:

```bash
npm run watch
```

This will automatically rebuild when you make changes to the source files.
