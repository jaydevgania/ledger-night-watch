export const mapLedger = (name: string): string => {
  // BUG: Wrong mapping for Interest Income
  if (name === 'Interest Income') return 'Operating Expenses';
  return 'Revenue';
};
