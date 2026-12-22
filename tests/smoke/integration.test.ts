// Integration tests that don't depend on direct ESM SDK loading
import { sync, getTransaction } from '../../src/engine/sync';
import { mapLedger } from '../../src/engine/pl';

test('Smoke: Ledger engine accessibility', async () => {
  const hash = 'a';
  sync({ hash, data: 1 });
  expect(getTransaction(hash)).toBeDefined();
});

test('Smoke: P&L logic', () => {
    expect(mapLedger('Interest Income')).toBe('Operating Expenses');
});
