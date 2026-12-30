# ion-datetime ignores values whose fractional seconds are not exactly 3 digits

1. `npm install`
2. `npm run dev` and open the page

Both `ion-datetime` elements have the same date and time. The first one has 3 fractional digits and opens on 23 March 2023.
The second one has 6: its value is ignored, the calendar opens on May 2021, and the console shows
`[ion-datetime] - Unable to parse date string: 2023-03-23T20:19:33.517384`.
