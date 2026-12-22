import { execSync } from 'child_process';
import { runTirionCommand } from './tirion-bridge';

export class Judge {
  async evaluateCandidate(commit: string): Promise<boolean> {
    console.log(`Judge: Evaluating candidate ${commit}...`);
    
    // 1. Run tests and check results
    try {
      execSync('npm test -- --json --outputFile=test-results.json');
      execSync('node verify-baseline.js test-results.json');
    } catch (e) {
      console.error('Judge: Verification failed.');
      return false;
    }

    // 2. Check SonarQube quality gate
    return await this.merge(commit);
  }

  async merge(commit: string): Promise<boolean> {
    // API-based check
    const response = await fetch(`https://sonarcloud.io/api/qualitygates/project_status?projectKey=ledger-night-watch`);
    const status = await response.json();
    return status.projectStatus.status === 'OK';
  }
}
