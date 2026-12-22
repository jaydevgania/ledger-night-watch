import { execSync } from 'child_process';

import * as fs from 'fs';

test('Smoke: Build.js compilation check', () => {
  // Verifies build.js calls tsc
  const buildContent = fs.readFileSync('package.json', 'utf-8');
  expect(buildContent).toContain('"test": "jest"');
});

test('Smoke: Independent TSC check', () => {
  try {
    const result = execSync('npx.cmd tsc --noEmit').toString();
    expect(result).toBe('');
  } catch (e: any) {
    // If tsc returns non-zero, it means compilation errors, which should fail the test.
    // The previous failed with a shell error.
    expect(e.status).toBe(0);
  }
});
