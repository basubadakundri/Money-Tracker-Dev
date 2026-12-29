# Money Tracker — DEV site

**DEV / testing only. Local test data, cloud sign-in and sync are OFF.**
This site must never touch Raj's real Firestore data.

- Production repo/site: `basubadakundri/Money-Tracker`, `main` branch, https://basubadakundri.github.io/Money-Tracker/
- Development code: `Test2` branch in `basubadakundri/Money-Tracker`
- Dev website: this repo (`Money-Tracker-Dev`), https://basubadakundri.github.io/Money-Tracker-Dev/

## Workflow
1. Make the new feature/fix on the `Test2` branch in `Money-Tracker`.
2. Copy Test2 code into this dev repo and **reapply the DEV patch** (below).
3. Raj tests on the dev website with test data.
4. If good, merge `Test2` into `main` in `Money-Tracker` — production updates.
5. If not good, fix on `Test2` and repeat. Production stays untouched.

## DEV patch (reapply on every dev sync)
- Red DEV banner + DEV title/manifest in `index.html` / `manifest.json`.
- Firebase scripts removed from `index.html`; `firebaseConfig.apiKey` blanked in `js/state.js`, so no sign-in, no Firestore, no cloud backup.
- Separate localStorage keys (`ledger.dev.*` instead of `ledger.pro.*`) because prod and dev share the `basubadakundri.github.io` origin.
- Separate service-worker cache name (`ledger-dev-*`) and no Firebase CDN caching in `sw.js`.

Never copy this DEV patch back into `Test2`/`main`.

- Dummy/sample data: `js/dev-seed.js` (dev repo only, never copy to Test2/main) seeds [DEV] transactions, budgets, goals, debts and rules once per browser; red banner has **Reset dummy data** to clear and reseed.
