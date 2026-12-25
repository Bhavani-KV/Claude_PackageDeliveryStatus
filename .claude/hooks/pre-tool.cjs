#!/usr/bin/env node
// PreToolUse: block application edits on main/master or when the branch is unknown.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const APP_PATH = /^(?:src|tests)\/|^[^/]+\.(?:js|cjs|mjs|html|css)$|^package(?:-lock)?\.json$/i;

function deny(reason) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason }
  }));
}

try {
  const event = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
  const input = event.tool_input || {};
  const target = input.file_path;
  if (typeof target !== 'string' || !target.trim()) {
    deny('Cannot determine the edit target, so the edit is blocked.');
  } else {
    const root = path.resolve(process.env.CLAUDE_PROJECT_DIR || event.cwd || process.cwd());
    const relative = path.relative(root, path.resolve(event.cwd || root, target)).replace(/\\/g, '/');
    if (!APP_PATH.test(relative)) {
      process.stdout.write('{}');
    } else {
      const branch = spawnSync('git', ['-C', root, 'branch', '--show-current'], { encoding: 'utf8', timeout: 5000, windowsHide: true });
      const name = branch.status === 0 && !branch.error ? branch.stdout.trim() : '';
      if (!name) {
        deny('Application edit blocked: the current Git branch could not be determined. Use a Jira feature branch.');
      } else if (name === 'main' || name === 'master') {
        deny(`Application edit blocked on branch "${name}". Switch to a Jira feature branch.`);
      } else {
        process.stdout.write('{}');
      }
    }
  }
} catch (error) {
  deny('Edit blocked by branch check failure: ' + error.message);
}
