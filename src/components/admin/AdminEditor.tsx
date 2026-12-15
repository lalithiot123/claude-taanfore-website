'use client';

import { useMemo, useRef, useState } from 'react';
import type { Painting } from '@/lib/types';

type Item = Painting & { _key: string; _price: string };

let counter = 0;
const key = () => `k${++counter}`;
const toItem = (p: Painting): Item => ({ ...p, _key: key(), _price: p.price === null ? '' : String(p.price) });

export default function AdminEditor({ initial, savesToGitHub }: { initial: Painting[]; savesToGitHub: boolean }) {
  const [items, setItems] = useState<Item[]>(() => initial.map(toItem));
  const [pending, setPending] = useState<Record<string, string>>({}); // image path -> base64 (not saved yet)
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err' | 'info'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const categories = useMemo(() => Array.from(new Set(items.map((i) => i.category).filter(Boolean))), [items]);

  const update = (k: string, patch: Partial<Item>) => {
    setItems((list) => list.map((i) => (i._key === k ? { ...i, ...patch } : i)));
    setDirty(true);
    setStatus(null);
  };

  const move = (idx: number, dir: -1 | 1) => {
    setItems((list) => {
      const next = [...list];
      const j = idx + dir;
      if (j < 0 || j >= next.length) return list;
      [next[idx], next[j]] = [next[j], next[idx]];
      return next;
    });
    setDirty(true);
  };

  const remove = (k: string, title: string) => {
    if (!window.confirm(`Remove "${title || 'this painting'}" from the website? (Saved when you press Save changes.)`)) return;
    setItems((list) => list.filter((i) => i._key !== k));
    setDirty(true);
  };

  const add = () => {
    setItems((l) => [{ _key: key(), _price: '', id: '', title: '', description: '', image_url: '', price: null, category: categories[0] || 'Tanjore' }, ...l]);
    setDirty(true);
  };

  async function upload(k: string, file: File) {
    setUploading(k);
    setStatus(null);
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/admin/image', { method: 'POST', body: fd }).catch(() => null);
    const j = await res?.json().catch(() => ({}));
    setUploading(null);
    if (!res?.ok) return setStatus({ kind: 'err', text: j?.error || 'Image upload failed.' });
    setPending((p) => ({ ...p, [j.path]: j.data }));
    update(k, { image_url: j.path });
  }

  async function save() {
    setSaving(true);
    setStatus(null);
    const used = new Set(items.map((i) => i.image_url));
    const images = Object.fromEntries(Object.entries(pending).filter(([p]) => used.has(p)));
    const paintings = items.map((i) => ({
      id: i.id,
      title: i.title,
      description: i.description,
      image_url: i.image_url,
      category: i.category,
      price: i._price.trim() === '' ? null : Number(i._price),
    }));
    const res = await fetch('/api/admin/catalogue', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paintings, images }),
    }).catch(() => null);
    const j = await res?.json().catch(() => ({}));
    setSaving(false);
    if (res?.status === 401) return setStatus({ kind: 'err', text: 'Your session expired. Reload the page and log in again (your edits here are kept until you reload).' });
    if (!res?.ok) return setStatus({ kind: 'err', text: j?.error || 'Save failed.' });
    setItems((j.paintings as Painting[]).map(toItem));
    setPending({});
    setDirty(false);
    setStatus({
      kind: 'ok',
      text:
        j.mode === 'github'
          ? 'Saved to GitHub. Hostinger is now rebuilding — your changes appear on the website in about 1–3 minutes.'
          : 'Saved locally (development mode).',
    });
  }

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    window.location.reload();
  }

  return (
    <section className="admin">
      <div className="admin__head">
        <div>
          <span className="eyebrow">J Arts</span>
          <h1>
            Manage <span className="gold-text">paintings</span>
          </h1>
          <p className="admin__hint">
            Edit titles, descriptions, prices and categories, add or remove paintings, then press <strong>Save changes</strong>. Leave
            a price empty to show “Pricing shared on enquiry”.
            {!savesToGitHub && ' (GitHub is not configured — changes are saved on this machine only.)'}
          </p>
        </div>
        <div className="admin__head-actions">
          <button type="button" className="btn btn--gold" onClick={add}>
            + Add painting
          </button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={logout}>
            Log out
          </button>
        </div>
      </div>

      <datalist id="cats">
        {categories.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>

      <ul className="admin__list">
        {items.map((it, idx) => (
          <li key={it._key} className="admin__item">
            <div className="admin__thumb">
              {it.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={pending[it.image_url] ? `data:image/webp;base64,${pending[it.image_url]}` : it.image_url} alt="" />
              ) : (
                <span>No image</span>
              )}
              <input
                ref={(el) => {
                  fileRefs.current[it._key] = el;
                }}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) upload(it._key, f);
                  e.target.value = '';
                }}
              />
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => fileRefs.current[it._key]?.click()} disabled={uploading === it._key}>
                {uploading === it._key ? 'Uploading…' : it.image_url ? 'Change image' : 'Upload image'}
              </button>
            </div>

            <div className="admin__fields">
              <label>
                Title
                <input value={it.title} maxLength={120} onChange={(e) => update(it._key, { title: e.target.value })} placeholder="e.g. Lord Venkateswara" />
              </label>
              <div className="admin__row">
                <label>
                  Category
                  <input list="cats" value={it.category} maxLength={60} onChange={(e) => update(it._key, { category: e.target.value })} />
                </label>
                <label>
                  Price (₹, optional)
                  <input inputMode="decimal" value={it._price} onChange={(e) => update(it._key, { _price: e.target.value.replace(/[^0-9.]/g, '') })} placeholder="empty = on enquiry" />
                </label>
              </div>
              <label>
                Description
                <textarea rows={5} value={it.description} maxLength={4000} onChange={(e) => update(it._key, { description: e.target.value })} />
              </label>
              <div className="admin__actions">
                <button type="button" className="chip" onClick={() => move(idx, -1)} disabled={idx === 0} aria-label="Move up">
                  ↑ Up
                </button>
                <button type="button" className="chip" onClick={() => move(idx, 1)} disabled={idx === items.length - 1} aria-label="Move down">
                  ↓ Down
                </button>
                <button type="button" className="chip admin__danger" onClick={() => remove(it._key, it.title)}>
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {items.length === 0 && <p className="empty">No paintings. Use “Add painting”.</p>}

      <div className="admin__bar" role="region" aria-label="Save">
        <span className={`admin__status admin__status--${status?.kind || (dirty ? 'info' : '')}`} aria-live="polite">
          {status?.text || (dirty ? 'You have unsaved changes.' : 'All changes saved.')}
        </span>
        <button type="button" className="btn btn--gold" onClick={save} disabled={!dirty || saving || uploading !== null}>
          {saving ? 'Saving…' : 'Save changes'}
        </button>
      </div>
    </section>
  );
}
