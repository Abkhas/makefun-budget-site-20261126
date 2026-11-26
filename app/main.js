// Harbor & Hearth — the app shell and router.
// Hash routes, one per section, each reached by a nav link. Views load
// lazily so the first load stays small: dashboard code only arrives when
// the dashboard is opened, and so on.

import { store } from './store.js';

const app = document.getElementById('view');
const navLinks = [...document.querySelectorAll('.nav a')];

const ROUTES = {
  '/': { title: 'Dashboard', load: () => import('./views/dashboard.js').then((m) => m.renderDashboard) },
  '/transactions': { title: 'Transactions', load: () => import('./views/transactions.js').then((m) => m.renderTransactions) },
  '/budgets': { title: 'Budgets', load: () => import('./views/budgets.js').then((m) => m.renderBudgets) },
  '/bills': { title: 'Bills & recurring', load: () => import('./views/bills.js').then((m) => m.renderBills) },
  '/goals': { title: 'Goals', load: () => import('./views/goals.js').then((m) => m.renderGoals) },
  '/reports': { title: 'Reports', load: () => import('./views/reports.js').then((m) => m.renderReports) },
};

const BINDERS = {
  '/transactions': () => import('./views/transactions.js').then((m) => m.bindTransactions(app)),
  '/bills': () => import('./views/bills.js').then((m) => m.bindBills(app)),
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

async function render() {
  const route = currentRoute();
  const def = ROUTES[route];
  document.title = 'Harbor & Hearth — ' + def.title;
  for (const a of navLinks) a.classList.toggle('active', a.getAttribute('href') === '#' + route);
  const renderView = await def.load();
  app.innerHTML = renderView();
  if (BINDERS[route]) await BINDERS[route]();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
store.onChange(render);
render();

// --- self-test (?selftest=1) -------------------------------------------
// Clicks every nav link, filters the ledger, adds a transaction, marks a
// bill paid, and writes PASS/FAIL into the page for the test harness.
const SELFTEST = new URLSearchParams(location.search).has('selftest');

function tick(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function go(route) {
  location.hash = '#' + route;
  await tick(250);
}

async function runSelfTest() {
  const results = [];
  const check = (name, ok) => results.push([name, !!ok]);

  const headings = {
    '/': 'Your month, in balance.',
    '/transactions': 'Transactions',
    '/budgets': 'Budgets',
    '/bills': 'Bills & recurring',
    '/goals': 'Savings goals',
    '/reports': 'Reports',
  };
  for (const [route, heading] of Object.entries(headings)) {
    await go(route);
    const h1 = app.querySelector('h1');
    check('route ' + route + ' renders', h1 && h1.textContent.trim() === heading);
  }

  await go('/transactions');
  const spentBefore = store.spentTotal();
  const cat = app.querySelector('#filter-category');
  cat.value = 'groceries';
  cat.dispatchEvent(new Event('change'));
  await tick(100);
  check('groceries filter shows 4 rows', app.querySelectorAll('#ledger-body tr').length === 4);
  cat.value = 'all';
  cat.dispatchEvent(new Event('change'));
  await tick(100);

  const form = app.querySelector('#add-form');
  form.querySelector('[name="desc"]').value = 'Self-test coffee';
  form.querySelector('[name="category"]').value = 'dining';
  form.querySelector('[name="amount"]').value = '5';
  form.querySelector('[name="type"]').value = 'expense';
  form.dispatchEvent(new Event('submit', { cancelable: true }));
  await tick(150);
  check('add transaction raises spent total by $5', store.spentTotal() === spentBefore + 5);
  check('added transaction appears in ledger', app.textContent.includes('Self-test coffee'));

  await go('/bills');
  const paidBefore = app.querySelectorAll('.state-paid').length;
  const btn = app.querySelector('.mark-paid');
  if (btn) {
    btn.click();
    await tick(150);
    check('mark bill paid adds a Paid state', app.querySelectorAll('.state-paid').length === paidBefore + 1);
  } else {
    check('mark bill paid adds a Paid state', false);
  }

  const failed = results.filter(([, ok]) => !ok);
  const summary = 'SELFTEST: ' + (failed.length === 0 ? 'PASS' : 'FAIL') + ' ' + (results.length - failed.length) + '/' + results.length;
  const div = document.createElement('div');
  div.id = 'selftest';
  div.textContent = summary + (failed.length ? ' — failed: ' + failed.map(([n]) => n).join('; ') : '');
  document.body.appendChild(div);
  document.title = summary;
}

if (SELFTEST) runSelfTest();
