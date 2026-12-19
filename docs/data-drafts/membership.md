# Draft: membership data (not yet verified)

Copied from Taifa's own pages on 20 Dec 2026. Check it, then add it to `data/base.json` in
taifa-scraper as `membership` and run `builder_sync.py` so it lands in `src/data/membership.ts` as
`export const membership = {...}`. The /membership page picks it up with no code change
(see `src/lib/membership.ts` for the type).

Sources:
- https://taifasacco.coop/who-can-join-us/
- https://taifasacco.coop/why-join-us/
- https://taifasacco.coop/membership/

## Check before verifying

1. **Share figures disagree.** taifasacco.coop/membership says "Minimum share subscription is 100
   shares at Ksh. 10,000", but news.ts (Sacco Review, 18 Jul 2026) reports minimum share capital for
   loans cut from KSh 10,000 to KSh 2,000. The page may be out of date. Left out of the draft.
2. **Entrance fee.** The page lists both "Ksh. 100 for account opening" and "Entrance fee of
   Kshs 100". They are probably the same fee; the draft lists it once.
3. The page's opening sentence has a typo ("is easy is easy"); the steps below are reworded lightly.

## Draft JSON

```json
{
  "whoCanJoin": [
    "Business people: small, medium and large businesses",
    "Institutions and companies, public and private",
    "Salaried people",
    "Jua kali artisans",
    "Groups: self-help, youth groups, chamas",
    "Societies: dairy and coffee societies",
    "Farmers, small and large scale",
    "Pensioners"
  ],
  "benefits": [
    "Easy access to credit",
    "Affordable credit",
    "High return on dividends",
    "Free financial literacy training",
    "Mentorship for youth and women's groups"
  ],
  "steps": [
    "Visit the nearest Taifa Sacco branch",
    "Open a membership account with KSh 1,100",
    "Bring the documents for your account type",
    "Build your shares by M-Pesa, standing order or cash at the branch"
  ],
  "fees": [
    { "label": "Account opening (entrance fee)", "amount": "KSh 100" },
    { "label": "Savings", "amount": "KSh 500" },
    { "label": "Shares (five shares at KSh 100)", "amount": "KSh 500" },
    { "label": "Total to open", "amount": "KSh 1,100" }
  ],
  "documents": [
    { "group": "Individuals", "items": ["Original and copy of ID card, military ID, passport or driving licence"] },
    { "group": "Groups", "items": ["Group resolution (minutes)", "Signatories' original and copy of ID cards", "Original and copy of registration certificate"] },
    { "group": "Business accounts", "items": ["Signatories' original and copy of ID cards", "Original and copy of business registration certificate"] },
    { "group": "Children's accounts", "items": ["Copy of the child's birth certificate", "Original and copy of the parent's or guardian's ID card"] }
  ],
  "source": "https://taifasacco.coop/membership/"
}
```

## Also found (not in src/data yet)

- Insurance is sold through **Taifa Bima Agency** (taifasacco.coop/insurance-services/). Prompt 5 names
  it; add it to the data (for example `contacts.insuranceAgency`) and the Products page can show it.
