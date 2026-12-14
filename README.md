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

## One-time setup

1. **GitHub.** In the LIFT2026 organization, create a public repository named `ENG-GAME-WIRE-THE-MOUNTAIN`. Upload `index.html`, `firebase-config.js` and `README.md` to the top level. Then go to Settings → Pages, choose Deploy from a branch, set it to `main` and `/ (root)`, and save.
2. **Firebase rules.**
   1. Open Firebase → Firestore Database → Rules and copy your facilitator ID out of the current rules.
   2. Replace everything with `firestore.rules`.
   3. Paste your ID over `PASTE-YOUR-FACILITATOR-ID` and click **Publish**.
   4. The walk-up game keeps working, because these rules cover both games.
3. **Nothing else to change.** It's the same Firebase project and the same `lift2026.github.io` address, so the API key restriction and authorized domains already cover it.
4. **Install the competition.** Open the results page (`#board`) and sign in with Google as facilitator. Under **1. Install the competition**, choose `competition-private.json`. Players can't start until this is done.
5. **Test.**
   - Play the practice round on your phone.
   - To test the competition itself, use a private/incognito window, because each browser gets one attempt.
   - Test attempts show on the results page. Delete them in Firebase → Firestore Database → Data → events → eng-comp-2026 → results.
6. **Share** the link or `wire-the-mountain-pro-qr.png`.

## After the deadline

1. Open `#board` and sign in.
2. Check any **Same name** flags, which can mean a second attempt from another device or browser.
3. Click **Reveal results to everyone**. Anyone with the `#board` link then sees the ranking, every network, and the cheapest possible network.
4. Use **Download results (CSV)** for your records.

## How fairness is enforced

- **Hidden map.** The competition map is not in the page code. Firebase only lets a player download it after their own attempt has started.
- **Server-enforced timing.**
  - The server timestamps each start.
  - It refuses changes more than 31 minutes later (30 minutes plus a 1-minute grace).
  - It refuses new starts after 11:29 pm Central on Dec 25.
- **Locked finals.** A final submission can't be changed or deleted. Closing the page doesn't stop the clock, and the last autosave counts.
- **Hidden results.** Results and the answer are hidden from players until you reveal them.
- **Re-checked scores.** The results page recalculates every score from the network itself, so an edited score can't top the board.
- **Limit: anonymous sign-in.** Players sign in anonymously, so "one attempt" means one per browser. Someone could start a second attempt in another browser. The **Same name** flag helps you spot that.

## Changing dates or the map

- **Deadline.** It's set in two places that must match:
  - `COMP_INFO` near the top of the game code in `index.html`
  - the `timestamp.date(...)` line in `firestore.rules`
- **Event code.** `EVENT_CODE` in `firebase-config.js` must stay `eng-comp-2026` unless you also change it in the rules.
