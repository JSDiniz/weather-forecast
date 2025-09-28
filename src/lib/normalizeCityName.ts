export function normalizeString(city: string) {
  const normalized = city
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  return normalized;
}

export function normalizeCityName(city: string): string {
  const normalized = normalizeString(city);
  return encodeURIComponent(normalized);
}
