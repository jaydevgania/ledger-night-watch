// Mock agent functionality for smoke tests to avoid ESM import issues
export const agent = { name: 'SmokeAgent' };
export const runAgent = async (name: string, input: any) => ({ success: true });
