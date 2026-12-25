const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const hooks = path.join(__dirname, '..', 'hooks');

function fixture(t, branch) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'claude-sdlc-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  if (branch) {
    const git = spawnSync('git', ['-C', root, 'init', '-b', branch], { encoding: 'utf8' });
    assert.equal(git.status, 0, git.stderr);
  }
  return root;
}

function runHook(root, script, toolInput, raw) {
  const result = spawnSync(process.execPath, [path.join(hooks, script)], {
    input: raw !== undefined ? raw : JSON.stringify({ cwd: root, tool_name: 'Edit', tool_input: toolInput }),
    env: { ...process.env, CLAUDE_PROJECT_DIR: root },
    encoding: 'utf8'
  });
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
}

const decision = (output) => output.hookSpecificOutput && output.hookSpecificOutput.permissionDecision;
const context = (output) => output.hookSpecificOutput.additionalContext;

test('pre-tool blocks application edits on main and master', (t) => {
  for (const branch of ['main', 'master']) {
    const root = fixture(t, branch);
    for (const file of ['src/index.html', 'src/app.js', 'src/styles.css', 'tests/trackerService.test.js', 'package.json', 'package-lock.json']) {
      assert.equal(decision(runHook(root, 'pre-tool.cjs', { file_path: file })), 'deny', `${branch}:${file}`);
    }
  }
});

test('pre-tool allows application edits on a feature branch', (t) => {
  const root = fixture(t, 'feature/KAN-1');
  assert.deepEqual(runHook(root, 'pre-tool.cjs', { file_path: 'src/app.js' }), {});
});

test('pre-tool blocks application edits when the branch is unknown', (t) => {
  const root = fixture(t);
  assert.equal(decision(runHook(root, 'pre-tool.cjs', { file_path: 'src/app.js' })), 'deny');
});

test('pre-tool allows SDLC artifacts and configuration on main', (t) => {
  const root = fixture(t, 'main');
  for (const file of ['artifact/KAN-1/requirements.md', '.claude/agents/x.md', 'CLAUDE.md', '.mcp.json']) {
    assert.deepEqual(runHook(root, 'pre-tool.cjs', { file_path: file }), {}, file);
  }
});

test('pre-tool denies a missing target or malformed input', (t) => {
  const root = fixture(t, 'main');
  assert.equal(decision(runHook(root, 'pre-tool.cjs', {})), 'deny');
  assert.equal(decision(runHook(root, 'pre-tool.cjs', null, '{')), 'deny');
});

test('post-tool checks syntax and then runs the relevant unit test', (t) => {
  const root = fixture(t);
  fs.mkdirSync(path.join(root, 'src'));
  fs.mkdirSync(path.join(root, 'tests'));
  fs.writeFileSync(path.join(root, 'src', 'lookup.js'), 'const value = 1;\n');
  fs.writeFileSync(path.join(root, 'tests', 'lookup.test.js'), "require('node:test')('ok', () => {});\n");
  assert.match(context(runHook(root, 'post-tool.cjs', { file_path: 'src/lookup.js' })), /passed.*unit test passed: tests\/lookup\.test\.js/s);

  fs.writeFileSync(path.join(root, 'tests', 'lookup.test.js'), "require('node:test')('bad', () => { throw new Error('x'); });\n");
  assert.match(context(runHook(root, 'post-tool.cjs', { file_path: 'src/lookup.js' })), /unit test failed/);
});

test('post-tool stops before tests when syntax fails', (t) => {
  const root = fixture(t);
  fs.mkdirSync(path.join(root, 'src'));
  fs.mkdirSync(path.join(root, 'tests'));
  fs.writeFileSync(path.join(root, 'src', 'lookup.js'), 'const value = ;\n');
  fs.writeFileSync(path.join(root, 'tests', 'lookup.test.js'), "require('node:fs').writeFileSync('ran.txt', 'yes');\n");
  assert.match(context(runHook(root, 'post-tool.cjs', { file_path: 'src/lookup.js' })), /syntax check failed; unit tests not run/);
  assert.equal(fs.existsSync(path.join(root, 'ran.txt')), false);
});

test('post-tool reports a missing test and ignores non-JavaScript files', (t) => {
  const root = fixture(t);
  fs.writeFileSync(path.join(root, 'tool.js'), 'const ok = true;\n');
  assert.match(context(runHook(root, 'post-tool.cjs', { file_path: 'tool.js' })), /No relevant unit test found/);
  assert.match(context(runHook(root, 'post-tool.cjs', { file_path: 'missing.js' })), /does not exist/);
  assert.deepEqual(runHook(root, 'post-tool.cjs', { file_path: 'readme.md' }), {});
});


test('post-tool maps the web tracker service to its unit test, not the UI script', (t) => {
  const root = fixture(t);
  fs.mkdirSync(path.join(root, 'src'));
  fs.mkdirSync(path.join(root, 'tests'));
  fs.writeFileSync(path.join(root, 'tests', 'trackerService.test.js'), "require('node:test')('ok', () => {});\n");
  for (const file of ['src/trackerService.js', 'src/app.js']) {
    fs.writeFileSync(path.join(root, file), 'const ok = true;\n');
  }
  assert.match(context(runHook(root, 'post-tool.cjs', { file_path: 'src/trackerService.js' })), /unit test passed: tests\/trackerService\.test\.js/);
  assert.match(context(runHook(root, 'post-tool.cjs', { file_path: 'src/app.js' })), /No relevant unit test found/);
});
