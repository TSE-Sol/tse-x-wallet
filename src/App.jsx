import React, { useEffect, useMemo, useState } from 'react';
import { usePrivy, useLoginWithEmail } from '@privy-io/react-auth';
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

  // The built-in Solana wallets this email opens.
  const wallets = (user?.linkedAccounts || [])
    .filter((x) => x.type === 'wallet' && x.chainType === 'solana' && (x.walletClientType === 'privy' || x.walletClientType === 'privy-v2'))
    .map((x) => x.address);
  const mine = wallets.includes(address);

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
  } else if (!mine) {
    body = (
      <>
        <p className="bad">This email opens a different wallet, or none. Sign out and use the email you used in the TSE-X app.</p>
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
