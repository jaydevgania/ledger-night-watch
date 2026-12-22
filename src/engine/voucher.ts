export interface Voucher {
  id: string;
  amount: number; // in paise
  hash: string;
}

export const checkBalance = (vouchers: Voucher[]): number => {
  return vouchers.reduce((acc, v) => acc + Math.round(v.amount), 0);
};
