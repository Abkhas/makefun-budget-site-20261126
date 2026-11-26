// Harbor & Hearth — money and date formatting helpers.
// Every figure on the site passes through these, so amounts always read
// the same way: $1,850, $4,680, never a bare number.

export function formatMoney(amount) {
  return '$' + Math.round(amount).toLocaleString('en-US');
}

export function formatMoneySigned(amount, type) {
  const sign = type === 'income' ? '+' : '−';
  return sign + formatMoney(amount);
}

export function formatDate(iso) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const parts = iso.split('-');
  return months[Number(parts[1]) - 1] + ' ' + Number(parts[2]);
}

export function formatDay(iso) {
  return 'Nov ' + Number(iso.split('-')[2]);
}

export function formatPercent(part, whole) {
  if (!whole) return '0%';
  return Math.round((part / whole) * 100) + '%';
}
