export interface Voucher {
  id: string;
  amount: number; // in paise
  hash: string;
}

export const checkBalance = (vouchers: Voucher[]): number => {
  // BUG: rounding down instead of standard rounding
  return vouchers.reduce((acc, v) => acc + Math.floor(v.amount), 0);
};
