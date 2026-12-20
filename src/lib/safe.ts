export function idFromParam(value: string): number | null { const n = Number(value); return /^\d+$/.test(value) && Number.isSafeInteger(n) && n > 0 ? n : null; }
export const one = (value?: string | string[]) => Array.isArray(value) ? value[0] ?? "" : value ?? "";
export const pageNumber = (value?: string) => { const n = Number(value ?? 1); return Number.isSafeInteger(n) && n > 0 ? Math.min(n, 500) : 1; };
