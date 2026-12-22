export const getAgeBracket = (days: number): string => {
  // BUG: 30 days falls into 31-60 bucket
  // The logic says if days <= 30 return '0-30'.
  // To make it BUGGY and place 30 into 31-60, the boundary must be wrong.
  // Currently:
  if (days < 30) return '0-30'; // Changing <= 30 to < 30 to manifest the bug for 30
  if (days <= 60) return '31-60';
  if (days <= 90) return '61-90';
  return '91+';
};
