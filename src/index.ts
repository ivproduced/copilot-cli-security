#!/usr/bin/env node

/**
 * @license
 * Copyright 2026 GitHub
 * SPDX-License-Identifier: Apache-2.0
 * 
 * GitHub Copilot CLI Security Extension - MCP Server
 * Ported from gemini-cli-extensions/security
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { promises as fs } from 'fs';
import path from 'path';
import { findLineNumbers } from './tools/security.js';
import { getAuditScope } from './tools/filesystem.js';
import { runPoc } from './tools/poc.js';

const server = new McpServer({
  name: 'copilot-cli-security',
  version: '0.1.0',
});

// Tool: Find line numbers of code snippets in files
server.tool(
  'find_line_numbers',
  'Finds the line numbers of a code snippet in a file.',
  {
    filePath: z
      .string()
      .describe('The path to the file with the security vulnerability.'),
    snippet: z
      .string()
      .describe('The code snippet to search for inside the file.'),
  } as any,
  (input: { filePath: string; snippet: string }) => findLineNumbers(input, { fs, path })
);

// Tool: Get audit scope (git diff)
server.tool(
  'get_audit_scope',
  'Gets the git diff of the current changes. Can optionally compare two specific branches.',
  {
    base: z.string().optional().describe('The base branch or commit hash (e.g., "main").'),
    head: z.string().optional().describe('The head branch or commit hash (e.g., "feature-branch").'),
  } as any,
  ((args: { base?: string; head?: string }) => {
    const diff = getAuditScope(args.base, args.head);
    return {
      content: [
        {
          type: 'text',
          text: diff,
        },
      ],
    };
  }) as any
);

// Tool: Run proof-of-concept code
server.tool(
  'run_poc',
  'Runs the generated PoC code.',
  {
    filePath: z.string().describe('The absolute path to the PoC file to run.'),
  } as any,
  (input: { filePath: string }) => runPoc(input)
);

async function startServer() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('GitHub Copilot CLI Security MCP Server running on stdio');
}

startServer();
