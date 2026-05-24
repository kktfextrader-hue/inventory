/** Format number as Thai Baht */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency', currency: 'THB', minimumFractionDigits: 2,
  }).format(amount);
}

/** Format number with thousands separator */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat('th-TH').format(n);
}

/** Format ISO datetime → Thai locale string */
export function formatDate(iso: string): string {
  if (!iso) return '-';
  return new Date(iso).toLocaleDateString('th-TH', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

/** Truncate text to maxLen with ellipsis */
export function truncate(text: string, maxLen = 30): string {
  return text.length > maxLen ? text.slice(0, maxLen) + '…' : text;
}
