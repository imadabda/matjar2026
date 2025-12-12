export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('he-IL', {
    style: 'currency',
    currency: 'ILS',
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatPercent(value: number) {
  return new Intl.NumberFormat('he-IL', {
    style: 'percent',
    maximumFractionDigits: 0
  }).format(value);
}
