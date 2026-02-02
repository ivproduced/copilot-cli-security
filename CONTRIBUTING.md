# Contributing to GitHub Copilot CLI Security Extension

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Code of Conduct

Please be respectful and constructive in all interactions with the project community.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/copilot-cli-security.git`
3. Install dependencies: `npm install`
4. Build the project: `npm run build`
5. Create a new branch: `git checkout -b feature/your-feature-name`

## Development Workflow

### Building

```bash
npm run build
```

### Watch Mode

For development with automatic rebuilds:

```bash
npm run watch
```

### Testing

Run the test suite:

```bash
npm test
```

### Linting

Check code style:

```bash
npm run lint
```

## Making Changes

1. Make your changes in a feature branch
2. Write or update tests as needed
3. Ensure all tests pass
4. Run the linter and fix any issues
5. Build the project to ensure it compiles
6. Commit your changes with clear, descriptive commit messages

## Commit Messages

Use clear and descriptive commit messages:

- Use the imperative mood ("Add feature" not "Added feature")
- Keep the first line under 50 characters
- Provide detailed explanation in the body if needed
- Reference issues and PRs where appropriate

Example:
```
Fix command injection vulnerability in getAuditScope

Replaced execSync with execFileSync to prevent shell injection attacks.
Added input validation for git references.

Fixes #123
```

## Pull Requests

1. Update documentation if you're adding or changing functionality
2. Add tests for new features
3. Ensure all tests pass
4. Update CHANGELOG.md if applicable
5. Submit a pull request with a clear description of the changes

### PR Checklist

- [ ] Code compiles without errors
- [ ] Tests pass
- [ ] No linter errors
- [ ] Documentation updated
- [ ] Security considerations addressed
- [ ] No secrets or credentials committed

## Security Considerations

This is a security-focused project. When contributing:

1. **Never commit secrets**: API keys, passwords, tokens, etc.
2. **Follow secure coding practices**: Input validation, least privilege, etc.
3. **Test security fixes**: Ensure vulnerabilities are actually fixed
4. **Run security analysis**: Use the tool on your own changes
5. **Report vulnerabilities privately**: See [SECURITY.md](SECURITY.md)

## Adding New Vulnerability Checks

When adding new vulnerability detection capabilities:

1. Add the vulnerability category to the agent instructions if needed
2. Document the detection logic
3. Include example vulnerable code patterns
4. Provide remediation guidance
5. Test with both vulnerable and safe code examples

## Architecture

The project has three main components:

1. **MCP Server** (`src/index.ts`): Provides tools via Model Context Protocol
2. **Security Agent** (`agent/`): AI agent with security expertise
3. **Skills** (`.copilot/skills/`): Reusable security workflows

## Questions?

Feel free to open an issue for questions or discussions about contributing.

## License

By contributing, you agree that your contributions will be licensed under the Apache License 2.0.
