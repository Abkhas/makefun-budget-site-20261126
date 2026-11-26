// Harbor & Hearth — the household store.
// Holds the live state (transactions, bills) and derives every total the
// site shows, so the dashboard, ledger, budgets and reports can never
// disagree: they all read the same computed numbers.

import { BILLS, CATEGORIES, GOALS, HOUSEHOLD, INCOME_SOURCES, TRANSACTIONS, TREND } from './data.js';

export const store = {
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  bills: BILLS.map((b) => ({ ...b })),
  goals: GOALS.map((g) => ({ ...g })),
  listeners: [],

  onChange(fn) {
    this.listeners.push(fn);
  },

  emit() {
    for (const fn of this.listeners) fn();
  },

  // --- derived totals -------------------------------------------------
  incomeTotal() {
    return this.transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  },

  spentTotal() {
    return this.transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  },

  remaining() {
    return this.incomeTotal() - this.spentTotal();
  },

  safeToSpend() {
    return this.remaining() - HOUSEHOLD.savingsPlanned;
  },

  plannedTotal() {
    return CATEGORIES.reduce((s, c) => s + c.planned, 0);
  },

  categorySpent(categoryId) {
    return this.transactions
      .filter((t) => t.type === 'expense' && t.category === categoryId)
      .reduce((s, t) => s + t.amount, 0);
  },

  categoryRows() {
    return CATEGORIES.map((c) => {
      const spent = this.categorySpent(c.id);
      const remaining = c.planned - spent;
      const pct = c.planned ? spent / c.planned : 0;
      const state = pct > 1 ? 'over' : pct >= 0.85 ? 'near' : 'on-track';
      return { ...c, spent, remaining, pct, state };
    });
  },

  upcomingBills() {
    return this.bills.filter((b) => b.status === 'pending');
  },

  upcomingBillsTotal() {
    return this.upcomingBills().reduce((s, b) => s + b.amount, 0);
  },

  essentialsTotal() {
    const essential = ['housing', 'groceries', 'utilities', 'transport', 'health', 'kids'];
    return this.transactions
      .filter((t) => t.type === 'expense' && essential.includes(t.category))
      .reduce((s, t) => s + t.amount, 0);
  },

  // --- mutations ------------------------------------------------------
  addTransaction({ desc, category, amount, type, date }) {
    const id = 'u' + Date.now().toString(36);
    this.transactions.push({ id, date: date || '2026-11-26', desc, category, amount: Number(amount), type });
    this.emit();
    return id;
  },

  markBillPaid(billId) {
    const bill = this.bills.find((b) => b.id === billId);
    if (bill && bill.status === 'pending') {
      bill.status = 'paid';
      this.emit();
      return true;
    }
    return false;
  },

  // --- static dataset passthroughs ------------------------------------
  categories: CATEGORIES,
  household: HOUSEHOLD,
  incomeSources: INCOME_SOURCES,
  trend: TREND,
};
