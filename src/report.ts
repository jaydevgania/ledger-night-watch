import * as fs from 'fs';
import * as path from 'path';

export const generateMorningReport = () => {
  const report = `# Morning Audit Report

## Status
- Fixed: ...
- Rejected: ...
- Needs Human: ...
`;
  fs.writeFileSync('morning-report.md', report);
};
