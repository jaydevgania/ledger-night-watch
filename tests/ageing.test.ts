import { getAgeBracket } from '../src/engine/ageing';

test('Ageing invariant', () => {
  // BUG: 30 days currently returns '0-30', let's check the bug boundary
  // If the bug is that 30 falls into 31-60, this test will catch it
  expect(getAgeBracket(30)).toBe('0-30');
  // Add test for 31 days to confirm
  expect(getAgeBracket(31)).toBe('31-60');
});
