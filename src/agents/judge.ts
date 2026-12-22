export class Judge {
  async merge(commit: string) {
    console.log(`Judge: Verifying quality gate for commit ${commit}...`);
    // Simulated API call
    const response = await fetch(`https://sonarcloud.io/api/qualitygates/project_status?projectKey=ledger-night-watch`);
    const status = await response.json();
    return status.projectStatus.status === 'OK';
  }
}
