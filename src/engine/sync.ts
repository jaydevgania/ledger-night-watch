interface Transaction { hash: string; data: any }
const db: Map<string, Transaction> = new Map();

export const sync = (tx: Transaction): void => {
  // BUG: No check if db.has(tx.hash)
  db.set(tx.hash, tx);
};

export const getTransaction = (hash: string): Transaction | undefined => {
  return db.get(hash);
};
