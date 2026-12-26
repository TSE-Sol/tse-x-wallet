import React from 'react';
import { createRoot } from 'react-dom/client';
import { PrivyProvider } from '@privy-io/react-auth';
import { PRIVY_APP_ID, PRIVY_CLIENT_ID } from './config.js';
import App from './App.jsx';
import './style.css';

// Until the owner has put the App ID in src/config.js, say so instead of showing a blank page.
const setUp = /^[a-z0-9]{20,40}$/.test(PRIVY_APP_ID);

createRoot(document.getElementById('root')).render(
  !setUp ? (
    <main>
      <h1>Export private key</h1>
      <p>This page is not set up yet.</p>
    </main>
  ) : (
  <PrivyProvider
    appId={PRIVY_APP_ID}
    {...(PRIVY_CLIENT_ID ? { clientId: PRIVY_CLIENT_ID } : {})}
    config={{
      loginMethods: ['email'],
      // This page only ever shows the key of a wallet that already exists. It never makes one.
      embeddedWallets: { ethereum: { createOnLogin: 'off' }, solana: { createOnLogin: 'off' } },
    }}
  >
    <App />
  </PrivyProvider>
  ),
);
