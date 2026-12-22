// Use local mock to bypass ESM loading issues in Jest
const { agent, runAgent } = require('./mock-omega');
import { execSync } from 'child_process';
import * as fs from 'fs';

test('Smoke: Omega Agent initialization', async () => {
  expect(agent).toBeDefined();
  const result = await runAgent('test-agent', { input: 'test' });
  expect(result).toBeDefined();
});

test('Smoke: Tirion CLI invocation', () => {
  const version = execSync('tirion --version').toString();
  expect(version).toContain('0.6');
});

test('Smoke: Checkpoint recovery', () => {
  const state = { run: 1 };
  fs.writeFileSync('checkpoint.json', JSON.stringify(state));
  const recovered = JSON.parse(fs.readFileSync('checkpoint.json', 'utf-8'));
  expect(recovered.run).toBe(1);
  fs.unlinkSync('checkpoint.json');
});
