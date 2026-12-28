export type Move = 'Add Cash' | 'Cash Out' | 'Pay' | 'Request' | 'Save' | 'Schedule';
export type Entry = { id: number; kind: Move; name: string; memo?: string; cents: number; at: number };
export type Ledger = { balance: number; savings: number; entries: Entry[] };
export const emptyLedger: Ledger = { balance: 0, savings: 0, entries: [] };
// A balanced example history leaves the starting cash and savings at zero.
export function demoLedger(now = Date.now()): Ledger {
  const history: [number, Move, string, number, string?][] = [
    [168, 'Add Cash', 'Add Cash', 15000],
    [120, 'Pay', 'Jordan Lee', 4500, 'Concert tickets'],
    [72, 'Pay', 'Avery Brooks', 1600, 'Coffee'],
    [48, 'Cash Out', 'Cash Out', 6500],
    [24, 'Pay', 'Maya Chen', 2400, 'Lunch'],
    [2, 'Request', 'Eli Parker', 1800, 'Movie night'],
  ];
  return history.reduce<Ledger>((ledger,[hours,kind,name,cents,memo],index) =>
    record(ledger,{id:index+1,at:now-hours*3600000,kind,name,cents,memo}),emptyLedger);
}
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
