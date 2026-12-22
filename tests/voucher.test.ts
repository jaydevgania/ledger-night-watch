import { checkBalance } from '../src/engine/voucher';

test('Balance invariant', () => {
  const vouchers = [{ id: '1', amount: 10.5, hash: 'h1' }, { id: '2', amount: 10.6, hash: 'h2' }];
  // Expect 21, but will get 10 + 10 = 20
  expect(checkBalance(vouchers)).toBe(21);
});
