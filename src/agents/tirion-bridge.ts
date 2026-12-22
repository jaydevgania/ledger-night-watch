import { execSync } from 'child_process';

export const runTirionCommand = (cmd: string) => {
  // Headless CLI execution
  return execSync(`tirion ${cmd}`).toString();
};
