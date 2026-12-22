import { sync, getTransaction } from '../src/engine/sync';

test('Sync invariant: idempotent sync preserves existing transaction', () => {
  const hash = 'a';
  sync({ hash, data: 1 });
  // The bug currently allows overwriting.
  // We expect data 1 to remain after attempting to sync data 2 with same hash.
  sync({ hash, data: 2 });
  
  expect(getTransaction(hash)).toEqual({ hash, data: 1 });
});
