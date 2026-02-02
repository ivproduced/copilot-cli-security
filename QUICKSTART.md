# Quick Start Guide

This guide will help you get started with the GitHub Copilot CLI Security Extension.

## Installation Summary

1. Install dependencies:
   ```bash
   npm install
   npm run build
   ```

2. Copy agent to Copilot CLI:
   ```bash
   mkdir -p ~/.copilot/agents
   cp -r agent ~/.copilot/agents/security
   ```

3. Update `~/.copilot/agents/security/agent.json` with absolute path to `dist/index.js`

4. Copy skills:
   ```bash
   mkdir -p ~/.copilot/skills
   cp -r .copilot/skills/* ~/.copilot/skills/
   ```

5. (Optional) Install OSV-Scanner for dependency scanning:
   ```bash
   brew install osv-scanner
   ```

## Basic Usage

### Analyze Code Changes

```bash
copilot
> /agent security
> Analyze my recent code changes for security vulnerabilities
```

### Scan Dependencies

```bash
copilot
> /agent security
> Scan my dependencies for known vulnerabilities
```

### Use Skills Directly

```bash
copilot
> Use security-analyze skill to check for vulnerabilities
> Use security-scan-deps skill to scan dependencies
```

## Example Session

```
$ copilot
GitHub Copilot CLI v0.0.400

> /agent security
Switched to security agent

> Analyze the changes in src/api for security issues

[Agent analyzes code using get_audit_scope and find_line_numbers tools]

## Security Analysis Report

### [Critical] Hardcoded API Key
- **Location**: src/api/client.js:15-17
- **Description**: API key is hardcoded in source code
- **Evidence**: `const API_KEY = "sk_live_abc123..."`
- **Recommendation**: Move API key to environment variable

### [High] SQL Injection
- **Location**: src/api/users.js:42-45
- **Description**: Raw user input concatenated into SQL query
- **Evidence**: `query = "SELECT * FROM users WHERE id=" + userId`
- **Recommendation**: Use parameterized queries

...
```

## Troubleshooting

### Agent not found
- Ensure agent directory is in `~/.copilot/agents/security/`
- Check that `agent.json` exists

### MCP server not starting
- Verify the path in `agent.json` points to built `dist/index.js`
- Ensure `npm run build` completed successfully
- Check Node.js version is 18+

### Skills not available
- Ensure skills are in `~/.copilot/skills/security-*/`
- Restart Copilot CLI after adding skills

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Review [agent/instructions.md](agent/instructions.md) for vulnerability detection details
- Check out the [skills](.copilot/skills/) for usage examples
