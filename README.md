# Podacha · Подача

Volleyball tournament site (Russian / English): sign in with Google, create tournaments, run a seeded draw, drag and drop teams between groups, enter set-by-set scores, get live standings, then play a knockout playoff (auto bracket from standings with crossed pairs, editable pairings, byes, final, 3rd place match, podium).

Formats: groups + playoff, groups only, or playoff only.

**Live site:** https://alisultanabdullayev.github.io/volleyball-tournament/

## Points systems
- Best of 3: 2:0 = 3/0, 2:1 = 2/1. While a match is level at 1:1, each team already shows its guaranteed 1 point.
- FIVB best of 5: 3:0 and 3:1 = 3/0, 3:2 = 2/1
- Beach: 2:0 = 2/0, 2:1 = 2/1
- Classic: win 2, loss 1
- Win 1, loss 0
- Custom: any points for each set score

Ranking: points (or wins first, FIVB style) → wins → set ratio → rally-point ratio → head-to-head mini-table.

## Firebase setup
Until `firebase-config.js` has a config, the site runs in demo mode (simulated sign-in, data stays in the browser).

1. Create a project at https://console.firebase.google.com (Analytics not needed).
2. Add a **Web app**, then save `window.FIREBASE_CONFIG = {...}` (its `firebaseConfig`) as the repository secret `FIREBASE_CONFIG_JS`. The deploy workflow writes it into the published site; it is never committed. Restrict the API key in Google Cloud to this site and to the Auth + Firestore APIs.
3. **Authentication → Sign-in method → Google → Enable.**
4. **Authentication → Settings → Authorized domains → add `alisultanabdullayev.github.io`.**
5. **Firestore Database → Create database** (production mode), then paste `firestore.rules` into the **Rules** tab and publish.

The web config is public by design; the Firestore rules are what protect the data: anyone with a tournament link can read that tournament, only its owner can change it.
