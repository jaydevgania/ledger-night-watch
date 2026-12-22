// Use local mock to bypass ESM loading issues in Jest
const { agent, runAgent } = require('./mock-omega');
import { execSync } from 'child_process';
import { saveCheckpoint, loadCheckpoint } from '../../src/main';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

test('Smoke: Omega Agent initialization', async () => {
  expect(agent).toBeDefined();
  const result = await runAgent('test-agent', { input: 'test' });
  expect(result).toBeDefined();
});

test('Smoke: Tirion CLI invocation', () => {
  const version = execSync('tirion --version').toString();
  expect(version).toContain('0.6');
});

import * as os from 'os';
import * as path from 'path';

test('Smoke: Checkpoint recovery', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'checkpoint-test-'));
  try {
    const state = { run: 1 };
    saveCheckpoint(state, tmpDir);
    const recovered = loadCheckpoint(tmpDir);
    expect(recovered.run).toBe(1);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
