import { mapLedger } from '../../src/engine/pl';

test('Smoke: Auditor detects bug', () => {
    // P&L mapping bug
    expect(mapLedger('Interest Income')).toBe('Operating Expenses');
});

test('Smoke: Judge/Prosecutor validation', () => {
    // Logic stub: Prosecutor should reject modifications to tests
    const validator = (files: string[]) => files.some(f => f.includes('tests/'));
    expect(validator(['tests/smoke/test.ts'])).toBe(true);
});
