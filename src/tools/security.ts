/**
 * @license
 * Copyright 2026 GitHub
 * SPDX-License-Identifier: Apache-2.0
 */

import { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { promises as fs } from 'fs';
import path from 'path';

export async function findLineNumbers(
  {
    filePath,
    snippet,
  }: {
    filePath: string;
    snippet: string;
  },
  dependencies: { fs: typeof fs; path: typeof path } = { fs, path }
): Promise<CallToolResult> {
  try {
    const CWD = process.cwd();
    const resolvedPath = dependencies.path.resolve(CWD, filePath);
    
    // Get the real path (follows symlinks)
    const safeFilePath = await dependencies.fs.realpath(resolvedPath);
    
    // Security check: ensure file is within CWD
    if (!safeFilePath.startsWith(CWD + dependencies.path.sep) && safeFilePath !== CWD) {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              error: 'File path is outside of the current working directory.',
            }),
          },
        ],
      };
    }
    
    const content = await dependencies.fs.readFile(safeFilePath, 'utf-8');
    const lines = content.split('\n');
    const snippetLines = snippet.trim().split('\n');
    const snippetLineCount = snippetLines.length;
    let startLine = -1;
    let endLine = -1;

    if (!snippet.trim()) {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              error: 'Snippet is empty.',
            }),
          },
        ],
      };
    }

    // Search for the snippet in the file
    for (let i = 0; i <= lines.length - snippetLineCount; i++) {
      let match = true;
      for (let j = 0; j < snippetLineCount; j++) {
        if (lines[i + j].trim() !== snippetLines[j].trim()) {
          match = false;
          break;
        }
      }
      if (match) {
        startLine = i + 1; // 1-indexed
        endLine = i + snippetLineCount;
        break;
      }
    }

    if (startLine === -1) {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              error: 'Snippet not found in file.',
              filePath: safeFilePath,
            }),
          },
        ],
      };
    }

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            filePath: safeFilePath,
            startLine,
            endLine,
          }),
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
