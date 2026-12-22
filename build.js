const { execSync } = require('child_process');
const path = require('path');
const tscPath = path.join(__dirname, 'node_modules', 'typescript', 'bin', 'tsc');
try {
  execSync(`node "${tscPath}" --project tsconfig.json`, { stdio: 'inherit' });
  process.exit(0);
} catch (e) {
  process.exit(1);
}
