# Ledger Night Watch

An automated finance audit and repair system.

## Injected Bugs
1. **Engine - Balance Check**: Miscalculates total balance by ignoring partial decimal paise during rounding.
2. **Engine - AR Ageing**: Incorrectly buckets transactions exactly 30 days old into 31-60 instead of 0-30.
3. **Engine - P&L Mapping**: Maps 'Interest Income' to 'Operating Expenses' due to an incorrect lookup constant.
4. **Engine - Idempotent Sync**: Fails to check the unique transaction hash in the local store before overwriting.

## Setup
1. Copy `.env.example` to `.env` and fill in your API tokens.
2. Run `npm install`.
3. Run `npm test` to verify the invariants.
