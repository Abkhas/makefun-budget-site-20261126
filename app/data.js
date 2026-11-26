// Harbor & Hearth — the household dataset for November 2026.
// One fictional household, one consistent set of figures: every view reads
// from these same rows, so totals always agree across the site.

export const HOUSEHOLD = {
  name: 'The Marlowe Household',
  members: ['Mara Marlowe', 'Theo Marlowe', 'June Marlowe'],
  month: 'November 2026',
  monthShort: 'Nov 2026',
  currency: 'USD',
  // Money set aside for savings goals each month; safe-to-spend is what's
  // left after spending and after this savings amount.
  savingsPlanned: 1500,
};

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', planned: 1850, color: '#8a5a3b' },
  { id: 'groceries', name: 'Groceries', planned: 750, color: '#5b7a5e' },
  { id: 'utilities', name: 'Utilities', planned: 340, color: '#4f6d7a' },
  { id: 'transport', name: 'Transport', planned: 450, color: '#7a6a4f' },
  { id: 'dining', name: 'Dining Out', planned: 300, color: '#c4622d' },
  { id: 'health', name: 'Health', planned: 200, color: '#6d5a7a' },
  { id: 'kids', name: 'Kids & School', planned: 300, color: '#3f6d5a' },
  { id: 'entertainment', name: 'Entertainment', planned: 180, color: '#a04f6e' },
  { id: 'clothing', name: 'Clothing', planned: 150, color: '#5a6d8a' },
  { id: 'home', name: 'Home & Garden', planned: 200, color: '#7a8a3b' },
  { id: 'pets', name: 'Pets', planned: 100, color: '#8a7a5a' },
  { id: 'personal', name: 'Personal', planned: 150, color: '#946b2d' },
];

// Every transaction of the month. Expense rows sum exactly to each
// category's spent total; income rows sum to the month's income.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'Rent — Harbor Court Apt 4B', category: 'housing', amount: 1650, type: 'expense' },
  { id: 't02', date: '2026-11-01', desc: 'HOA dues', category: 'housing', amount: 200, type: 'expense' },
  { id: 't03', date: '2026-11-02', desc: 'Corner Market — weekly shop', category: 'groceries', amount: 186, type: 'expense' },
  { id: 't05', date: '2026-11-03', desc: 'Mara — salary, Marlowe Design Studio', category: 'income', amount: 5400, type: 'income' },
  { id: 't06', date: '2026-11-03', desc: 'School lunch money — June', category: 'kids', amount: 120, type: 'expense' },
  { id: 't07', date: '2026-11-03', desc: 'Fuel — Bayview Station', category: 'transport', amount: 96, type: 'expense' },
  { id: 't08', date: '2026-11-04', desc: 'Transit pass — monthly', category: 'transport', amount: 120, type: 'expense' },
  { id: 't09', date: '2026-11-05', desc: 'City Electric — November bill', category: 'utilities', amount: 128, type: 'expense' },
  { id: 't10', date: '2026-11-05', desc: 'Stream service — monthly', category: 'entertainment', amount: 32, type: 'expense' },
  { id: 't11', date: '2026-11-06', desc: 'The Galley Café — family dinner', category: 'dining', amount: 64, type: 'expense' },
  { id: 't12', date: '2026-11-07', desc: 'Pharmacy — prescriptions', category: 'health', amount: 46, type: 'expense' },
  { id: 't13', date: '2026-11-07', desc: 'Haircut — Mara', category: 'personal', amount: 55, type: 'expense' },
  { id: 't14', date: '2026-11-08', desc: 'Harbor Grocery — weekly shop', category: 'groceries', amount: 152, type: 'expense' },
  { id: 't15', date: '2026-11-08', desc: 'Thrift & Thread — winter coats', category: 'clothing', amount: 58, type: 'expense' },
  { id: 't16', date: '2026-11-09', desc: 'Water District — November bill', category: 'utilities', amount: 64, type: 'expense' },
  { id: 't17', date: '2026-11-09', desc: 'Vet visit — Biscuit', category: 'pets', amount: 45, type: 'expense' },
  { id: 't18', date: '2026-11-10', desc: 'Bookshop — school books', category: 'kids', amount: 78, type: 'expense' },
  { id: 't19', date: '2026-11-11', desc: 'Fuel — Bayview Station', category: 'transport', amount: 88, type: 'expense' },
  { id: 't20', date: '2026-11-12', desc: 'Northline Internet — November', category: 'utilities', amount: 79, type: 'expense' },
  { id: 't21', date: '2026-11-12', desc: 'Hardware store — faucet repair', category: 'home', amount: 132, type: 'expense' },
  { id: 't22', date: '2026-11-13', desc: 'Noodle House — takeout', category: 'dining', amount: 48, type: 'expense' },
  { id: 't23', date: '2026-11-14', desc: 'Theo — freelance invoice, Harborwood', category: 'income', amount: 2050, type: 'income' },
  { id: 't24', date: '2026-11-14', desc: 'Dentist copay — Theo', category: 'health', amount: 85, type: 'expense' },
  { id: 't25', date: '2026-11-14', desc: 'Movie night — Harbor Cinema', category: 'entertainment', amount: 54, type: 'expense' },
  { id: 't26', date: '2026-11-15', desc: 'Corner Market — weekly shop', category: 'groceries', amount: 214, type: 'expense' },
  { id: 't27', date: '2026-11-16', desc: 'Pet food — Harbor Pet Supply', category: 'pets', amount: 40, type: 'expense' },
  { id: 't28', date: '2026-11-17', desc: 'Parking — Dockside garage', category: 'transport', amount: 46, type: 'expense' },
  { id: 't29', date: '2026-11-18', desc: 'The Galley Café — date night', category: 'dining', amount: 92, type: 'expense' },
  { id: 't30', date: '2026-11-19', desc: 'Gas Utility — November bill', category: 'utilities', amount: 39, type: 'expense' },
  { id: 't31', date: '2026-11-19', desc: 'School activity fee — June', category: 'kids', amount: 62, type: 'expense' },
  { id: 't32', date: '2026-11-20', desc: 'Garden nursery — winter plants', category: 'home', amount: 78, type: 'expense' },
  { id: 't33', date: '2026-11-21', desc: 'Weekend market stall — Theo', category: 'income', amount: 400, type: 'income' },
  { id: 't34', date: '2026-11-21', desc: 'Concert tickets — Harbor Hall', category: 'entertainment', amount: 59, type: 'expense' },
  { id: 't35', date: '2026-11-21', desc: 'Car wash — Bayview', category: 'transport', amount: 18, type: 'expense' },
  { id: 't36', date: '2026-11-22', desc: 'Pizza night — Harbor Pizzeria', category: 'dining', amount: 41, type: 'expense' },
  { id: 't37', date: '2026-11-23', desc: 'Thrift & Thread — school shoes', category: 'clothing', amount: 37, type: 'expense' },
  { id: 't38', date: '2026-11-24', desc: 'Harbor Grocery — weekly shop', category: 'groceries', amount: 168, type: 'expense' },
  { id: 't39', date: '2026-11-24', desc: 'Gift — birthday present', category: 'personal', amount: 65, type: 'expense' },
  { id: 't40', date: '2026-11-25', desc: 'Gym membership — December', category: 'health', amount: 49, type: 'expense' },
  { id: 't41', date: '2026-11-26', desc: 'Rideshare — airport run', category: 'transport', amount: 52, type: 'expense' },
  { id: 't42', date: '2026-11-27', desc: 'Bakery lunch — Harbor Bakery', category: 'dining', amount: 40, type: 'expense' },
];

// Recurring bills. Paid ones already appear in the ledger above;
// pending ones are what the household still owes this month.
export const BILLS = [
  { id: 'b01', name: 'Rent — Harbor Court Apt 4B', amount: 1650, due: '2026-11-01', autopay: true, status: 'paid' },
  { id: 'b02', name: 'Stream service', amount: 32, due: '2026-11-05', autopay: true, status: 'paid' },
  { id: 'b03', name: 'City Electric', amount: 128, due: '2026-11-12', autopay: false, status: 'paid' },
  { id: 'b04', name: 'Northline Internet', amount: 79, due: '2026-11-15', autopay: true, status: 'paid' },
  { id: 'b05', name: 'Water District', amount: 64, due: '2026-11-18', autopay: false, status: 'pending' },
  { id: 'b06', name: 'Car insurance — Harbor Mutual', amount: 142, due: '2026-11-20', autopay: false, status: 'pending' },
  { id: 'b07', name: 'Phone — Northline Mobile', amount: 96, due: '2026-11-22', autopay: false, status: 'pending' },
  { id: 'b08', name: 'Gym membership', amount: 49, due: '2026-11-25', autopay: true, status: 'pending' },
];

// Savings goals with a target date and the monthly amount still needed.
export const GOALS = [
  { id: 'g01', name: 'Emergency fund', target: 12000, saved: 8400, monthly: 300, targetDate: 'Jun 2027' },
  { id: 'g02', name: 'Holiday trip — coast cabin', target: 2400, saved: 1650, monthly: 250, targetDate: 'Feb 2027' },
  { id: 'g03', name: 'New roof fund', target: 6000, saved: 2100, monthly: 325, targetDate: 'Nov 2027' },
];

// Monthly spending for the last six months, for the trend chart.
export const TREND = [
  { month: 'Jun', spent: 4320 },
  { month: 'Jul', spent: 4540 },
  { month: 'Aug', spent: 4610 },
  { month: 'Sep', spent: 4480 },
  { month: 'Oct', spent: 4590 },
  { month: 'Nov', spent: 4680 },
];

// Income sources for the month, for the dashboard breakdown.
export const INCOME_SOURCES = [
  { source: 'Mara — salary, Marlowe Design Studio', amount: 5400 },
  { source: 'Theo — freelance, Harborwood clients', amount: 2050 },
  { source: 'Weekend market stall', amount: 400 },
];
