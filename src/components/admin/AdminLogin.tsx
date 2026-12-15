'use client';

import { useState } from 'react';

export default function AdminLogin() {
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pw, password2: pw2 }),
    }).catch(() => null);
    if (res?.ok) {
      window.location.reload();
      return;
    }
    const j = await res?.json().catch(() => ({}));
    setErr(j?.error || 'Could not log in.');
    setBusy(false);
  }

  return (
    <section className="admin admin--narrow">
      <span className="eyebrow">J Arts</span>
      <h1>
        Admin <span className="gold-text">login</span>
      </h1>
      <form onSubmit={submit} className="admin__form">
        <label htmlFor="pw">Password 1</label>
        <input id="pw" type="text" autoComplete="off" autoCapitalize="none" spellCheck={false} value={pw} onChange={(e) => setPw(e.target.value)} required />
        <label htmlFor="pw2">Password 2</label>
        <input id="pw2" type="text" autoComplete="off" autoCapitalize="none" spellCheck={false} value={pw2} onChange={(e) => setPw2(e.target.value)} required />
        {err && <p className="admin__err" role="alert">{err}</p>}
        <button className="btn btn--gold btn--block" disabled={busy}>
          {busy ? 'Checking…' : 'Log in'}
        </button>
      </form>
    </section>
  );
}
