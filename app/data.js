// Seed data for Hearth Ledger, the Marlowe household's budget.
// Every figure is invented example data for one fictional household:
// two adults and one child, living in a three-bedroom rented house.
// November 2026 is the month shown on the dashboard.

export const HOUSEHOLD = {
  name: 'The Marlowe Household',
  members: ['June Marlowe', 'Theo Marlowe', 'Milo Marlowe (age 7)'],
  month: 'November 2026',
  monthShort: 'Nov 2026',
  currency: '$',
};

export const INCOME = [
  { source: 'June — salary (school office)', amount: 3850 },
  { source: 'Theo — salary (bus depot)', amount: 2720 },
  { source: 'Weekend market stall', amount: 280 },
];

export const BUDGETS = [
  { category: 'Housing', planned: 1450, note: 'Rent + renter insurance' },
  { category: 'Groceries', planned: 640, note: 'Weekly shop, pantry top-ups' },
  { category: 'Utilities', planned: 310, note: 'Power, water, internet, phones' },
  { category: 'Transport', planned: 380, note: 'Fuel, bus fares, car upkeep' },
  { category: 'Dining out', planned: 180, note: 'Takeaway Fridays, coffee' },
  { category: 'Kids & school', planned: 260, note: 'Lunch money, clubs, supplies' },
  { category: 'Health', planned: 150, note: 'Pharmacy, dentist fund' },
  { category: 'Fun & streaming', planned: 120, note: 'Films, games, subscriptions' },
  { category: 'Clothing', planned: 110, note: 'Seasonal clothes, shoes' },
  { category: 'Savings', planned: 900, note: 'Moved to savings on payday' },
];

export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 6000, saved: 4350, note: 'Three months of essentials, kept in a separate account.' },
  { id: 'g2', name: 'Family car — used hatchback', target: 8500, saved: 2980, note: 'Saving $250 a month; aiming to buy outright next spring.' },
  { id: 'g3', name: 'Summer holiday — coast trip', target: 1800, saved: 1125, note: 'Cottage rental, fuel and food for a week away.' },
  { id: 'g4', name: 'Milo’s new bike', target: 320, saved: 320, note: 'Reached in October — bike bought, goal complete.' },
];

export const BILLS = [
  { name: 'Rent — 14 Willow Lane', amount: 1320, due: 'Nov 1', paid: true },
  { name: 'Power bill', amount: 148, due: 'Nov 6', paid: true },
  { name: 'Internet + two phones', amount: 96, due: 'Nov 10', paid: true },
  { name: 'Car insurance', amount: 87, due: 'Nov 14', paid: true },
  { name: 'Water bill', amount: 54, due: 'Nov 18', paid: false },
  { name: 'Streaming bundle', amount: 24, due: 'Nov 21', paid: false },
  { name: 'School lunch money', amount: 60, due: 'Nov 24', paid: false },
  { name: 'Gym — Theo', amount: 35, due: 'Nov 28', paid: false },
];

export const HISTORY = [
  { month: 'Jun', income: 6720, spent: 5240 },
  { month: 'Jul', income: 6850, spent: 5610 },
  { month: 'Aug', income: 6790, spent: 5980 },
  { month: 'Sep', income: 6850, spent: 5375 },
  { month: 'Oct', income: 6920, spent: 5490 },
  { month: 'Nov', income: 6850, spent: 3782 },
];

// Transactions for November so far. Amounts are positive numbers;
// kind 'out' is spending, kind 'in' is money coming in.
export const TRANSACTIONS = [
  { id: 't01', date: 'Nov 1', desc: 'June salary', category: 'Income', kind: 'in', amount: 3850 },
  { id: 't02', date: 'Nov 1', desc: 'Rent — 14 Willow Lane', category: 'Housing', kind: 'out', amount: 1320 },
  { id: 't03', date: 'Nov 2', desc: 'Theo salary', category: 'Income', kind: 'in', amount: 2720 },
  { id: 't04', date: 'Nov 2', desc: 'Weekly shop — GreenMart', category: 'Groceries', kind: 'out', amount: 148 },
  { id: 't05', date: 'Nov 3', desc: 'Fuel — Shell station', category: 'Transport', kind: 'out', amount: 52 },
  { id: 't06', date: 'Nov 4', desc: 'School lunch money', category: 'Kids & school', kind: 'out', amount: 60 },
  { id: 't07', date: 'Nov 5', desc: 'Takeaway Friday — noodle bar', category: 'Dining out', kind: 'out', amount: 34 },
  { id: 't08', date: 'Nov 6', desc: 'Power bill', category: 'Utilities', kind: 'out', amount: 148 },
  { id: 't09', date: 'Nov 7', desc: 'Pharmacy — cough syrup, plasters', category: 'Health', kind: 'out', amount: 27 },
  { id: 't10', date: 'Nov 8', desc: 'Weekly shop — GreenMart', category: 'Groceries', kind: 'out', amount: 132 },
  { id: 't11', date: 'Nov 9', desc: 'Bus fares — Theo', category: 'Transport', kind: 'out', amount: 28 },
  { id: 't12', date: 'Nov 10', desc: 'Internet + two phones', category: 'Utilities', kind: 'out', amount: 96 },
  { id: 't13', date: 'Nov 11', desc: 'Milo’s football club fees', category: 'Kids & school', kind: 'out', amount: 45 },
  { id: 't14', date: 'Nov 12', desc: 'Cinema — family film night', category: 'Fun & streaming', kind: 'out', amount: 38 },
  { id: 't15', date: 'Nov 13', desc: 'Weekly shop — GreenMart', category: 'Groceries', kind: 'out', amount: 121 },
  { id: 't16', date: 'Nov 14', desc: 'Car insurance', category: 'Transport', kind: 'out', amount: 87 },
  { id: 't17', date: 'Nov 15', desc: 'Market stall takings', category: 'Income', kind: 'in', amount: 280 },
  { id: 't18', date: 'Nov 15', desc: 'Winter coats — Milo', category: 'Clothing', kind: 'out', amount: 64 },
  { id: 't19', date: 'Nov 16', desc: 'Coffee and cake — Sunday', category: 'Dining out', kind: 'out', amount: 18 },
  { id: 't20', date: 'Nov 17', desc: 'Weekly shop — GreenMart', category: 'Groceries', kind: 'out', amount: 139 },
  { id: 't21', date: 'Nov 18', desc: 'Dentist check-up — June', category: 'Health', kind: 'out', amount: 55 },
  { id: 't22', date: 'Nov 19', desc: 'Fuel — Shell station', category: 'Transport', kind: 'out', amount: 48 },
  { id: 't23', date: 'Nov 20', desc: 'Takeaway Friday — pizza', category: 'Dining out', kind: 'out', amount: 29 },
  { id: 't24', date: 'Nov 21', desc: 'School supplies — notebooks', category: 'Kids & school', kind: 'out', amount: 22 },
  { id: 't25', date: 'Nov 22', desc: 'Weekly shop — GreenMart', category: 'Groceries', kind: 'out', amount: 126 },
  { id: 't26', date: 'Nov 23', desc: 'Streaming bundle', category: 'Fun & streaming', kind: 'out', amount: 24 },
  { id: 't27', date: 'Nov 24', desc: 'Savings transfer — payday', category: 'Savings', kind: 'out', amount: 900 },
  { id: 't28', date: 'Nov 25', desc: 'Bus fares — June', category: 'Transport', kind: 'out', amount: 21 },
];

export const TIPS = [
  {
    title: 'Pay yourself first',
    body: 'Move the savings amount out on payday, before the month’s spending starts. This household moves $900 to savings on the 24th, the day Theo’s pay lands — the money never sits in the spending account to be nibbled away.',
  },
  {
    title: 'The $100 grocery rule',
    body: 'Groceries are the leakiest category here: $666 spent against a $640 plan. A written list and one big weekly shop instead of five small trips cut last month’s grocery spend by $74.',
  },
  {
    title: 'One takeaway night, not three',
    body: 'Fridays are takeaway night. Keeping it to one night a week holds dining out to $81 so far this month, well inside the $180 plan — the saved $99 goes straight to the car fund.',
  },
  {
    title: 'Name every dollar a job',
    body: 'Each category has a planned amount and a job: rent keeps a roof up, the car fund buys the next car outright, the emergency fund covers three months. A dollar with a job is harder to spend twice.',
  },
];

export const CATEGORY_COLORS = {
  Housing: '#2e6f5e',
  Groceries: '#7a9e3f',
  Utilities: '#4a7fa5',
  Transport: '#c07a2a',
  'Dining out': '#b0524f',
  'Kids & school': '#7d6aa8',
  Health: '#4fa08a',
  'Fun & streaming': '#c49a3c',
  Clothing: '#8a6d5c',
  Savings: '#2e6f5e',
  Income: '#2e6f5e',
};
