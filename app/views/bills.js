// Harbor & Hearth — the bills & recurring view.
// Every recurring bill with its due date, amount, autopay flag and state.
// Marking a bill paid updates the list and the dashboard immediately.

import { store } from '../store.js';
import { formatDate, formatMoney } from '../format.js';

export function renderBills() {
  const bills = store.bills;
  const pending = store.upcomingBills();
  const paid = bills.filter((b) => b.status === 'paid');
  const paidTotal = paid.reduce((s, b) => s + b.amount, 0);

  const row = (b) =>
    '<li class="bill-row" data-bill="' + b.id + '">' +
    '<span class="bill-name">' + b.name + '</span>' +
    '<span class="bill-due">Due ' + formatDate(b.due) + '</span>' +
    '<span class="bill-amount">' + formatMoney(b.amount) + '</span>' +
    (b.autopay ? '<span class="autopay">Autopay</span>' : '<span class="manual">Manual</span>') +
    (b.status === 'paid'
      ? '<span class="state state-paid">Paid</span>'
      : '<button class="mark-paid" data-bill-id="' + b.id + '">Mark paid</button>') +
    '</li>';

  return (
    '<section class="page-head"><p class="eyebrow">November 2026</p><h1>Bills &amp; recurring</h1>' +
    '<p class="lede">What is due, when, and what is already handled — nothing slips past the end of the month.</p></section>' +
    '<section class="card"><div class="stat-grid small">' +
    '<div class="stat"><span class="stat-label">Still to pay</span><span class="stat-num">' + formatMoney(store.upcomingBillsTotal()) + '</span><span class="stat-note">' + pending.length + ' bills</span></div>' +
    '<div class="stat"><span class="stat-label">Already paid</span><span class="stat-num">' + formatMoney(paidTotal) + '</span><span class="stat-note">' + paid.length + ' bills</span></div>' +
    '<div class="stat"><span class="stat-label">On autopay</span><span class="stat-num">' + bills.filter((b) => b.autopay).length + ' of ' + bills.length + '</span><span class="stat-note">bills pay themselves</span></div>' +
    '</div>' +
    '<h2>Upcoming</h2><ul class="bill-list full">' + pending.map(row).join('') + '</ul>' +
    '<h2>Paid this month</h2><ul class="bill-list full">' + paid.map(row).join('') + '</ul></section>' +
    '<section class="card"><h2>Recurring, at a glance</h2>' +
    '<p>Rent, utilities, phone, insurance and the gym repeat every month. Autopay bills are marked paid on their due date automatically; manual bills wait for you to mark them paid here. The next bill due is Water District, $64 on Nov 18.</p></section>'
  );
}

export function bindBills(root) {
  root.querySelectorAll('.mark-paid').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.markBillPaid(btn.dataset.billId);
    });
  });
}
