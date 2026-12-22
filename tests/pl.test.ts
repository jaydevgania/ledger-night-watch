import { mapLedger } from '../src/engine/pl';

test('P&L invariant', () => {
  expect(mapLedger('Interest Income')).toBe('Interest Income');
});
