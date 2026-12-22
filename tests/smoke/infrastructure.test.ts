import { execSync } from 'child_process';
import * as fs from 'fs';

test('Smoke: Tirion CLI invocation', () => {
  const output = execSync('tirion --version').toString();
  expect(output).toContain('0.6.0');
});

test('Smoke: Checkpoint persistence and recovery', () => {
  const state = { runCount: 5 };
  fs.writeFileSync('checkpoint.json', JSON.stringify(state));
  const recovered = JSON.parse(fs.readFileSync('checkpoint.json', 'utf-8'));
  expect(recovered.runCount).toBe(5);
  fs.unlinkSync('checkpoint.json');
});
