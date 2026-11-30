/**
 * Special offer (Figma 124:3525 "Promo offer tab", dev notes: "shown only when an offer is active
 * (CMS toggle + dates)"; "Claim offer → Offer URL or coupon applied at LMS checkout").
 * No offer is active, so nothing is rendered. The expanded panel is not drawn in Figma; its layout
 * is inferred from the tab.
 */
export interface Promo {
  active: boolean;
  /** ISO dates; the offer shows only between them */
  startsAt: string;
  endsAt: string;
  title: string;
  text: string;
  claimLabel: string;
  /** https URL of the offer at the LMS (or checkout with coupon) */
  claimUrl: string;
  /** Limit to these page paths; empty = everywhere it is placed */
  pages: string[];
}

export const PROMO: Promo | null = null;

export function activePromo(page: string, now: number): Promo | null {
  const p = PROMO as Promo | null;
  if (!p || !p.active) return null;
  if (now < Date.parse(p.startsAt) || now > Date.parse(p.endsAt)) return null;
  if (p.pages.length && !p.pages.includes(page)) return null;
  return p;
}
