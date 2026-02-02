/**
 * @license
 * Copyright 2026 GitHub
 * SPDX-License-Identifier: Apache-2.0
 */

import { execFileSync } from 'child_process';

/**
 * Validates that a git reference (branch/commit) is safe to use
 * @param ref The git reference to validate
 * @returns true if valid, false otherwise
 */
function isValidGitRef(ref: string): boolean {
  // Only allow alphanumeric characters, hyphens, underscores, forward slashes, and dots
  // This prevents command injection while allowing valid git refs
  const validRefPattern = /^[a-zA-Z0-9\-_./]+$/;
  return validRefPattern.test(ref) && !ref.includes('..');
}

/**
 * Gets the git diff for audit scope
 * @param base Optional base branch/commit
 * @param head Optional head branch/commit
 * @returns Git diff output
 */
export function getAuditScope(base?: string, head?: string): string {
  try {
    const args: string[] = ['diff'];
    
    if (base && head) {
      // Validate inputs to prevent command injection
      if (!isValidGitRef(base) || !isValidGitRef(head)) {
        return 'Error: Invalid git reference format';
      }
      // Compare two specific branches/commits
      args.push(`${base}...${head}`);
    } else if (base) {
      // Validate input to prevent command injection
      if (!isValidGitRef(base)) {
        return 'Error: Invalid git reference format';
      }
      // Compare against a specific base
      args.push(base);
    } else {
      // Default: compare against origin/HEAD or main
      try {
        // Try to get the default branch
        const defaultBranch = execFileSync('git', ['symbolic-ref', 'refs/remotes/origin/HEAD'], {
          encoding: 'utf-8',
        }).trim().replace('refs/remotes/', '');
        
        args.push('--merge-base', defaultBranch);
      } catch {
        // Fallback to unstaged changes
        args.push('HEAD');
      }
    }

    const diff = execFileSync('git', args, {
      encoding: 'utf-8',
      maxBuffer: 10 * 1024 * 1024, // 10MB
    });

    if (!diff.trim()) {
      return 'No changes detected in the current scope.';
    }

    return diff;
  } catch (error) {
    if (error instanceof Error) {
      return `Error getting git diff: ${error.message}`;
    }
    return 'Error getting git diff: Unknown error';
  }
}
