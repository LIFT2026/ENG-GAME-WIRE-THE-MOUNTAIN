# Wire the Mountain: Engineering Challenge

Players get an unlimited, unscored practice round on a small "Bunny Hill", then one 30-minute competition attempt on an 8-site mountain. It's open until **Dec 25 at 11:59 pm Central**.

- Play: https://lift2026.github.io/ENG-GAME-WIRE-THE-MOUNTAIN/
- Results (facilitator): https://lift2026.github.io/ENG-GAME-WIRE-THE-MOUNTAIN/#board

## Files

| File | Goes where |
|---|---|
| `index.html` | This GitHub repo |
| `firebase-config.js` | This GitHub repo |
| `README.md` | This GitHub repo |
| `firestore.rules` | Pasted into Firebase. Not needed in GitHub. |
| `competition-private.json` | **Never in GitHub.** You install it once from the results page. It holds the competition map and the cheapest possible answer. |



## Changing dates or the map

- **Deadline.** It's set in two places that must match:
  - `COMP_INFO` near the top of the game code in `index.html`
  - the `timestamp.date(...)` line in `firestore.rules`
- **Event code.** `EVENT_CODE` in `firebase-config.js` must stay `eng-comp-2026` unless you also change it in the rules.
