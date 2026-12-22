export class Fixer {
  fix(issueId: string) {
    console.log(`Fixer: Fixing issue ${issueId}...`);
    // Calls `tirion --prompt` to fix code on a branch
  }
}
