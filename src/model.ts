export type Move = 'Add Cash' | 'Cash Out' | 'Pay' | 'Request' | 'Save' | 'Schedule';
export type Entry = { id: number; kind: Move; name: string; memo?: string; cents: number; at: number };
export type Ledger = { balance: number; savings: number; entries: Entry[] };
export const emptyLedger: Ledger = { balance: 0, savings: 0, entries: [] };
export const money = (cents: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
export const debit = (kind: Move) => kind === 'Cash Out' || kind === 'Pay' || kind === 'Save';
export function parseAmount(value: string) {
  if (!/^\d{1,6}(\.\d{0,2})?$/.test(value)) return 0;
  const [whole, fraction = ''] = value.split('.');
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
}
export function record(ledger: Ledger, entry: Entry): Ledger {
  if (!Number.isSafeInteger(entry.cents) || entry.cents <= 0 || (debit(entry.kind) && entry.cents > ledger.balance)) return ledger;
  return {
    balance: ledger.balance + (entry.kind === 'Add Cash' ? entry.cents : debit(entry.kind) ? -entry.cents : 0),
    savings: ledger.savings + (entry.kind === 'Save' ? entry.cents : 0),
    entries: [entry, ...ledger.entries],
  };
}
