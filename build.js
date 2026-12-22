#!/usr/bin/env node
const { execSync } = require('child_process');
try {
  execSync('node node_modules/typescript/bin/tsc --project tsconfig.json', { stdio: 'inherit' });
  process.exit(0);
} catch (e) {
  process.exit(1);
}
