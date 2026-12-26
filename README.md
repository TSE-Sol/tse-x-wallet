# TSE-X wallet export page

A small web page that lets a TSE-X user see the private key of their built-in wallet, so they can
import it into another wallet. The TSE-X app opens it inside the app.

The user signs in with their email, and the key is shown in a window from Privy, the wallet
provider. This page never receives the key, and neither does TSE-X.

## Set up (once)

1. Put the Privy App ID in `src/config.js` (the same one the app uses).
2. `npm install`
3. `npm run build` (the page is written to `docs/`)
4. Commit and push, `docs/` included.
5. In the repository's Pages settings, serve the `docs` folder of the main branch, with the custom
   domain `wallet.tse-sol.com`.
6. In the Privy dashboard, add `https://wallet.tse-sol.com` to the allowed origins.

To try it on this computer: `npm run dev`, and add `http://localhost:5173` to the allowed origins
while testing. Remove it afterwards.

## After a change

`npm run build`, commit, push.
