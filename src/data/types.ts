// Generated types for Taifa site data
export type Leader = { name: string; role: string; group: "board" | "management" | string; source: string };
export type Branch = {
  name: string; town: string; county: string; phone: string; lat: number | null; lng: number | null;
  building: string; street: string; landmark: string;
  /** "exact": pin is the branch door. "town": pin is the town centre, so distances are approximate. */
  pinQuality: 'exact' | 'town';
  /** ISO date the building opened (head office). */
  opened?: string;
  addressSource?: string;
  /** The building and street came from an unverified list: show "Confirm with Taifa". */
  confirmAddress?: boolean;
};
export type NewsItem = { date: string; title: string; source: string };
export type Partner = { name: string; what: string };
export type Story = { title: string; product: string; source: string; consent: boolean };
export type Stat = { label: string; value: string; source?: string };
export type Fact = { type: string; value: string; source: string };
