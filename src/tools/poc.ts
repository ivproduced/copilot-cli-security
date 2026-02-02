/**
 * @license
 * Copyright 2026 GitHub
 * SPDX-License-Identifier: Apache-2.0
 */

import { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { promises as fs } from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);

/**
 * Validates that a file path is safe to execute
 * @param filePath The file path to validate
 * @param cwd Current working directory
 * @returns Promise<string> resolving to the safe absolute path
 * @throws Error if path is invalid or outside CWD
 */
async function validatePocPath(filePath: string, cwd: string, dependencies: { fs: typeof fs; path: typeof path }): Promise<string> {
  // Resolve to absolute path
  const absolutePath = dependencies.path.resolve(cwd, filePath);
  
  // Get the real path (follows symlinks)
  const realPath = await dependencies.fs.realpath(absolutePath);
  
  // Ensure the file is within the current working directory
  if (!realPath.startsWith(cwd + dependencies.path.sep) && realPath !== cwd) {
    throw new Error('File path is outside of the current working directory');
  }
  
  // Ensure it's a .js or .mjs file
  const ext = dependencies.path.extname(realPath);
  if (ext !== '.js' && ext !== '.mjs') {
    throw new Error('Only .js and .mjs files are allowed');
  }
  
  // Verify file exists and is a file
  const stats = await dependencies.fs.stat(realPath);
  if (!stats.isFile()) {
    throw new Error('Path is not a file');
  }
  
  return realPath;
}

/**
 * Runs a proof-of-concept script to verify a vulnerability
 */
export async function runPoc(
  {
    filePath,
  }: {
    filePath: string;
  },
  dependencies: { fs: typeof fs; path: typeof path; execFileAsync: typeof execFileAsync } = { fs, path, execFileAsync }
): Promise<CallToolResult> {
  try {
    const cwd = process.cwd();
    
    // Validate and sanitize the file path
    const safePath = await validatePocPath(filePath, cwd, dependencies);
    const pocDir = dependencies.path.dirname(safePath);

    // Try to install dependencies (npm install)
    try {
      await dependencies.execFileAsync('npm', ['install', '--registry=https://registry.npmjs.org/'], { cwd: pocDir });
    } catch (error) {
      // Ignore errors from npm install, as it might fail if no package.json exists,
      // but we still want to attempt running the PoC.
    }

    // Run the PoC script using execFile (safe from command injection)
    const { stdout, stderr } = await dependencies.execFileAsync('node', [safePath], {
      cwd: pocDir,
      timeout: 30000, // 30 second timeout
      maxBuffer: 1024 * 1024, // 1MB max output
    });

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ stdout, stderr }),
        },
      ],
    };
  } catch (error) {
    let errorMessage = 'An unknown error occurred.';
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            error: errorMessage,
          }),
        },
      ],
    };
  }
}
