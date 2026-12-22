# Clavis

Plan the end of a rented flat in Switzerland without missing a deadline, for all 26 cantons. The name is Latin for key: the day you hand it back. Enter what your lease says, and Clavis shows the earliest date your lease can end, the last day your termination letter has to arrive, the last day to post it by registered mail, and writes the letter for you.

The site is available in all four national languages: German, French, Italian and Romansh.

## What it does

- **Planner:** pick the canton, where your termination dates come from (the lease or local custom) and the notice period. Clavis shows the earliest possible end of the lease, the deadlines that lead to it on a timeline, the next dates after it, and a calendar file (.ics) with the deadlines.
- **Letter:** a short form with a live preview, printed or saved as PDF from the browser. Any of the four languages, one signature line per tenant, consent of a spouse for a family home (Art. 266m CO).
- **Canton pages:** the customary termination dates of every canton and the next dates with three months' notice.
- **Shareable:** the lease settings live in the URL. Names and addresses for the letter never do: they stay in memory and are gone when the page closes.
- **Private:** everything is calculated in the browser. No cookies, no tracking, no third-party requests.

## The rules

- The lease comes first. Customary local dates apply only when the lease names none (Art. 266c CO). Without local custom, a lease ends at the end of any three-month period counted from its start.
- The notice period runs back from the end date, month end to month end: three months before 30 June is 31 March. In Vaud a lease ends at noon on 1 April, 1 July or 1 October, and the letter is due by the end of the month before the notice period, e.g. 31 December for 1 April.
- A deadline on a Saturday, Sunday or holiday moves to the working day before. Holidays come from the canton data of [Feria](https://github.com/themane04/feria); all regions of a canton count, because early is safe and late is not.
- A registered letter counts as received on the first day it could be collected at the post office. Clavis advises posting at least three working days before the notice period starts, as the Swiss tenants' association does. Too late for the post but not yet past the deadline: hand it over in person against a signed receipt.

## Data

Cantons rarely publish their customary termination dates. Clavis takes them from the Comparis overview (2021) and, for Vaud, from the Règles et usages locatifs du Canton de Vaud. Several cantons differ by municipality; those are modeled as areas, and where only one source names the dates (Lugano and surroundings) the site names them with that source and points to the local conciliation authority instead of calculating a deadline. Every page says to check the lease first and to confirm with the conciliation authority.

Sources and the date of the last check are listed on the site's methodology page and in [`src/domain/customs/cantonCustoms.ts`](src/domain/customs/cantonCustoms.ts).

## Development

Requires Node 24 (see `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:4321
npm test           # unit and component tests (Vitest)
npm run test:e2e   # end-to-end and accessibility tests (Playwright, axe)
npm run lint
npm run build
```

Stack: Astro 7, one React 19 island, Tailwind CSS 4, TypeScript in strictest mode.

## License

MIT. Clavis is not legal advice: your lease and the law of your canton prevail.
