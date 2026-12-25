#!/usr/bin/env node
// PostToolUse: syntax-check an edited JavaScript file, then run its relevant unit test.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

function report(message) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: message }
  }));
}

function relevantTest(root, relative) {
  const stem = path.basename(relative).replace(/\.(?:c|m)?js$/i, '');
  const candidates = [];
  if (/\.test\.(?:c|m)?js$/i.test(relative)) candidates.push(relative);
  if (/^\.claude\/(?:hooks|tests)\//.test(relative)) candidates.push('.claude/tests/hooks.test.cjs');
  candidates.push(`tests/${stem}.test.js`);
  return candidates.find((file) => fs.existsSync(path.join(root, file)));
}

function run(root, args, timeout) {
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT; // a nested test runner would otherwise report success to its parent
  return spawnSync(process.execPath, args, { cwd: root, env, encoding: 'utf8', timeout, windowsHide: true });
}

function detail(result, fallback) {
  return (result.stderr || result.stdout || (result.error && result.error.message) || fallback).trim();
}

try {
  const event = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
  const input = event.tool_input || {};
  const target = input.file_path;
  if (typeof target !== 'string' || !/\.(?:c|m)?js$/i.test(target)) {
    process.stdout.write('{}');
  } else {
    const root = path.resolve(process.env.CLAUDE_PROJECT_DIR || event.cwd || process.cwd());
    const relative = path.relative(root, path.resolve(event.cwd || root, target)).replace(/\\/g, '/');
    if (!relative || relative === '..' || relative.startsWith('../') || path.isAbsolute(relative)) {
      process.stdout.write('{}');
    } else if (!fs.existsSync(path.join(root, relative))) {
      report(`JavaScript syntax check failed: ${relative} does not exist.`);
    } else {
      const syntax = run(root, ['--check', relative], 8000);
      if (syntax.error || syntax.status !== 0) {
        report(`JavaScript syntax check failed; unit tests not run. Fix before continuing:\n${detail(syntax, 'node --check failed')}`);
      } else {
        const testFile = relevantTest(root, relative);
        if (!testFile) {
          report(`JavaScript syntax check passed: ${relative}. No relevant unit test found.`);
        } else {
          const tests = run(root, ['--test', testFile], 45000);
          report(tests.error || tests.status !== 0
            ? `JavaScript syntax check passed: ${relative}. Relevant unit test failed (${testFile}):\n${detail(tests, 'node --test failed')}`
            : `JavaScript syntax check passed: ${relative}. Relevant unit test passed: ${testFile}`);
        }
      }
    }
  }
} catch (error) {
  report('JavaScript syntax and unit-test check could not run: ' + error.message);
}
