const fs = require('fs');

const KNOWN_FAILURES = [
  { file: 'tests/sync.test.ts', title: 'Sync invariant: idempotent sync preserves existing transaction' },
  { file: 'tests/ageing.test.ts', title: 'Ageing invariant' },
  { file: 'tests/voucher.test.ts', title: 'Balance invariant' },
  { file: 'tests/pl.test.ts', title: 'P&L invariant' }
];

function verifyResults(jsonPath, mode) {
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const failures = [];
  const allTests = [];

  data.testResults.forEach(suite => {
    const filePath = suite.name.replace(process.cwd() + '\\', '').replace(/\\/g, '/');
    suite.assertionResults.forEach(test => {
      const id = `${filePath}:${test.title}`;
      allTests.push(id);
      if (test.status === 'failed') {
        failures.push({ id, file: filePath, title: test.title });
      } else if (test.status !== 'passed') {
        console.error(`Invalid test status ${test.status} for ${id}`);
        process.exit(1);
      }
    });
  });

  if (new Set(allTests).size !== allTests.length) {
    console.error('Duplicate tests detected');
    process.exit(1);
  }

  const knownFailureIds = KNOWN_FAILURES.map(f => `${f.file}:${f.title}`);

  failures.forEach(f => {
    if (!knownFailureIds.includes(f.id)) {
      console.error(`Unexpected failure: ${f.id}`);
      process.exit(1);
    }
  });

  if (mode === '--baseline') {
    if (failures.length !== KNOWN_FAILURES.length) {
      console.error(`Baseline requires exactly ${KNOWN_FAILURES.length} failures, found ${failures.length}`);
      process.exit(1);
    }
  }

  console.log('Verification passed.');
  process.exit(0);
}

verifyResults(process.argv[3], process.argv[2]);
