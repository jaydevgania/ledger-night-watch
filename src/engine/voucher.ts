export interface Voucher {
  id: string;
  amount: number; // in paise
  hash: string;
}

export const checkBalance = (vouchers: Voucher[]): number => {
  return Math.round(vouchers.reduce((acc, v) => acc + v.amount, 0));
};
