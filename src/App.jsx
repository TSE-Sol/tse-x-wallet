import React, { useEffect, useMemo, useState } from 'react';
import { usePrivy, useLoginWithEmail, useUser } from '@privy-io/react-auth';
import { useExportWallet } from '@privy-io/react-auth/solana';

// The wallet the app asked for. It comes after the # in the address, which is never sent to a server.
function askedAddress() {
  const a = new URLSearchParams(window.location.hash.replace(/^#/, '')).get('a') || '';
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(a) ? a : '';
}

const short = (a) => (a.length > 10 ? `${a.slice(0, 4)}…${a.slice(-4)}` : a);

export default function App() {
  const address = useMemo(askedAddress, []);
  const { ready, authenticated, user, logout } = usePrivy();
  const { sendCode, loginWithCode } = useLoginWithEmail();
  const { exportWallet } = useExportWallet();
  const { refreshUser } = useUser();
  const [checked, setChecked] = useState(false);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // Leaving the page signs out, so the next person to open it starts from nothing.
  useEffect(() => {
    const leave = () => { try { logout(); } catch { /* already out */ } };
    window.addEventListener('pagehide', leave);
    return () => window.removeEventListener('pagehide', leave);
  }, [logout]);

  // After sign-in, read the account again from Privy, so the wallet list is the current one.
  useEffect(() => {
    if (!ready || !authenticated) { setChecked(false); return undefined; }
    let live = true;
    refreshUser().catch(() => {}).finally(() => { if (live) setChecked(true); });
    return () => { live = false; };
  }, [ready, authenticated]); // eslint-disable-line react-hooks/exhaustive-deps

  // Every wallet this sign-in holds. The asked wallet is found by its address alone: Privy itself
  // refuses to show a key for a wallet that is not this person's built-in wallet.
  const held = (user?.linkedAccounts || []).filter((x) => x.type === 'wallet' && typeof x.address === 'string');
  const mine = held.some((x) => x.address === address);
  const builtIn = held.filter((x) => x.walletClientType === 'privy' || x.walletClientType === 'privy-v2');
  const signedInAs = user?.email?.address || '';

  const run = async (work, failed) => {
    setBusy(true);
    setError('');
    try { await work(); } catch { setError(failed); }
    setBusy(false);
  };
  const send = () => {
    const to = email.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) { setError('Enter a full email address.'); return; }
    run(async () => { await sendCode({ email: to }); setSentTo(to); setCode(''); }, 'The code could not be sent. Check the email address and your connection.');
  };
  const signIn = () => {
    if (!code.trim()) { setError('Enter the code from the email.'); return; }
    run(() => loginWithCode({ code: code.trim() }), 'That did not work. Check the code, or send a new one.');
  };
  const show = () => run(() => exportWallet({ address }), 'The key could not be shown. Close this page and try again.');
  const signOut = () => run(async () => { await logout(); setSentTo(''); setCode(''); }, 'Could not sign out. Close this page.');

  let body;
  if (!address) {
    body = <p>Open this page from the TSE-X app: Wallet, Use built-in wallet, Export private key.</p>;
  } else if (!ready) {
    body = <p>Loading…</p>;
  } else if (!authenticated) {
    body = (
      <>
        <p>Sign in with the email you used for your built-in wallet. We email you a code.</p>
        <label>Email
          <input type="email" autoComplete="email" inputMode="email" value={email} disabled={busy} onChange={(e) => setEmail(e.target.value)} />
        </label>
        {!sentTo ? (
          <button className="main" disabled={busy} onClick={send}>Send code</button>
        ) : (
          <>
            <p className="quiet">Code sent to {sentTo}</p>
            <label>Code from the email
              <input type="text" autoComplete="one-time-code" inputMode="numeric" value={code} disabled={busy} onChange={(e) => setCode(e.target.value)} />
            </label>
            <button className="main" disabled={busy} onClick={signIn}>Sign in</button>
            <button className="plain" disabled={busy} onClick={send}>Send a new code</button>
          </>
        )}
      </>
    );
  } else if (!checked) {
    body = <p>Checking your wallet…</p>;
  } else if (!mine) {
    body = (
      <>
        <p className="bad">
          {builtIn.length === 0
            ? 'This sign-in has no built-in wallet here.'
            : 'This sign-in opens a different built-in wallet.'}
          {' '}Sign out and use the email you used in the TSE-X app.
        </p>
        <p className="quiet">
          Signed in as {signedInAs || 'no email'}. Wallets found: {held.length === 0 ? 'none' : held.map((x) => `${short(x.address)} (${x.chainType || 'unknown'}, ${x.walletClientType || 'unknown'})`).join(', ')}.
        </p>
        <button className="main" disabled={busy} onClick={signOut}>Sign out</button>
      </>
    );
  } else {
    body = (
      <>
        <p>Make sure nobody can see your screen. The key is shown in a window from Privy, the wallet provider. Copy it straight into your other wallet and nowhere else.</p>
        <button className="main" disabled={busy} onClick={show}>Show my private key</button>
        <p className="quiet">In Phantom: Add account, then Import private key.</p>
        <button className="plain" disabled={busy} onClick={signOut}>Sign out</button>
      </>
    );
  }

  return (
    <main>
      <h1>Export private key</h1>
      {address && <p className="quiet">Built-in wallet {short(address)}</p>}
      <div className="warn">
        <strong>Anyone with this key controls the money in this wallet.</strong>
        <span>Never share it. TSE-X will never ask for it. Nobody from support will either.</span>
      </div>
      {body}
      {error && <p className="bad">{error}</p>}
    </main>
  );
}
