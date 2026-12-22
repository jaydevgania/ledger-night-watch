import { execSync } from 'child_process';
import * as fs from 'fs';

test('Smoke: Tirion CLI invocation', () => {
  const output = execSync('tirion --version').toString();
  expect(output).toContain('0.6.0');
});

import * as os from 'os';
import * as path from 'path';
import { saveCheckpoint, loadCheckpoint } from '../../src/main';

test('Smoke: Checkpoint persistence and recovery', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'checkpoint-test-'));
  try {
    const state = { runCount: 5 };
    saveCheckpoint(state, tmpDir);
    const recovered = loadCheckpoint(tmpDir);
    expect(recovered.runCount).toBe(5);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
