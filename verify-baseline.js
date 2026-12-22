const fs = require('fs');

const KNOWN_FAILURES = [
  'Sync invariant: idempotent sync preserves existing transaction',
  'Ageing invariant',
  'Balance invariant',
  'P&L invariant'
];

function verifyResults(jsonPath) {
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const failures = [];
  const passed = [];

  data.testResults.forEach(suite => {
    suite.assertionResults.forEach(test => {
      if (test.status === 'failed') {
        if (KNOWN_FAILURES.includes(test.title)) {
          failures.push(test.title);
        } else {
          console.error(`Unexpected failure: ${test.title}`);
          process.exit(1);
        }
      } else if (test.status === 'passed') {
        passed.push(test.title);
      } else {
        console.error(`Skipped or missing test: ${test.title}`);
        process.exit(1);
      }
    });
  });

  if (failures.length !== KNOWN_FAILURES.length) {
    console.error('Missing expected failures');
    process.exit(1);
  }

  console.log('Baseline verification passed.');
  process.exit(0);
}

verifyResults(process.argv[2]);
