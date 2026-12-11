// Jediné miesto so zoznamom verzií webu. Nová verzia = jeden riadok.
// Prepínač sa ukazuje len v náhľade (?verzie=1 alebo NEXT_PUBLIC_SHOW_VERSIONS=true), nie verejnosti.
export const versions = [
  { id: 'home', href: '/', label: 'Hlavná stránka (platná)' },
  { id: 'prechadzka', href: '/prechadzka/', label: 'Animovaná prechádzka' },
  { id: 'v2', href: '/v2/', label: 'Verzia V2' },
  { id: 'v4', href: '/v4/', label: 'Verzia V4' },
  { id: 'v5', href: '/v5/', label: 'Verzia V5' },
] as const;

export type SiteVariant = (typeof versions)[number]['id'];
