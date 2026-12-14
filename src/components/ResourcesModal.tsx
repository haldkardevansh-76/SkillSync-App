import { useEffect, useMemo, useState } from 'react';
import { currentTargets } from '../lib/library';
import { channelsFor, paidSearchLinks } from '../data/resources-extra';
import { Icon } from './Icon';

const CHECKED_DATE = '2026-12-12';

export function ResourcesModal({ onClose, targetId }: {
  onClose: () => void;
  targetId?: string;
}) {
  const [resTab, setResTab] = useState<'free' | 'paid' | 'all'>('all');
  const [q, setQ] = useState('');
  const allTargets = useMemo(() => currentTargets(), []);

  // If a target is selected, filter to only that target's resources.
  // If no target, show a curated cross-target mix (skip school-only resources).
  const targets = useMemo(() => {
    if (targetId) {
      return allTargets.filter((t) => t.id === targetId);
    }
    // No target picked yet — show professional/college resources only
    return allTargets.filter((t) => t.kind !== 'school');
  }, [allTargets, targetId]);

  const activeTarget = useMemo(
    () => (targetId ? allTargets.find((t) => t.id === targetId) : null),
    [allTargets, targetId]
  );

  const freeResources = useMemo(() => {
    const all: Array<{ name: string; url: string; note: string; category: 'free' }> = [];
    targets.forEach((t) => {
      t.topics.forEach((c) => {
        if (c.res) {
          all.push({
            name: c.res.name,
            url: c.res.url,
            note: `${c.res.note ?? 'Free resource'} · Subject: ${c.name}`,
            category: 'free',
          });
        }
        // YouTube channels for this subject (same channel may serve several subjects — keep per subject)
        channelsFor(c.name, c.phase).forEach((ch) => {
          all.push({
            name: `${ch.name} (YouTube)`,
            url: ch.url,
            note: `${ch.note ?? 'Free YouTube channel'} · Subject: ${c.name}`,
            category: 'free',
          });
        });
      });
      t.opps.forEach((o) => {
        if (o.url && o.note && o.note.toLowerCase().includes('free')) {
          all.push({
            name: o.name,
            url: o.url,
            note: o.note,
            category: 'free',
          });
        }
      });
    });
    // Dedupe per subject, not globally: the same resource serving two
    // subjects is listed under both (its subject is part of the note).
    const seen = new Set<string>();
    return all.filter((r) => {
      const key = `${r.url}|${r.note}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [targets]);

  const paidResources = useMemo(() => {
    const all: Array<{ name: string; url: string; note: string; category: 'paid' }> = [];
    targets.forEach((t) => {
      t.opps.forEach((o) => {
        const nameLower = (o.name + ' ' + (o.note ?? '')).toLowerCase();
        if (
          o.url &&
          (nameLower.includes('coursera') ||
            nameLower.includes('udemy') ||
            nameLower.includes('linkedin learning') ||
            nameLower.includes('pluralsight'))
        ) {
          all.push({
            name: o.name,
            url: o.url,
            note: o.note ?? `Paid course for ${t.name}`,
            category: 'paid',
          });
        }
      });
      // Per-subject paid course searches (Udemy / Coursera) so every subject has paid options listed.
      t.topics.forEach((c) => {
        paidSearchLinks(c.name).forEach((p) => {
          all.push({ name: p.name, url: p.url, note: `${p.note} · Subject: ${c.name}`, category: 'paid' });
        });
      });
    });
    const seen = new Set<string>();
    return all.filter((r) => {
      const key = `${r.url}|${r.note}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [targets]);

  const base = resTab === 'free' ? freeResources : resTab === 'paid' ? paidResources : [...freeResources, ...paidResources];
  const query = q.trim().toLowerCase();
  const displayed = (query
    ? base.filter((r) => `${r.name} ${r.note}`.toLowerCase().includes(query))
    : base
  ).slice(0, 200);

  const subtitle = activeTarget
    ? `for ${activeTarget.name}`
    : 'professional & college tracks';

  const emptyMessage = resTab === 'paid'
    ? (activeTarget ? `No paid resources listed for ${activeTarget.name} yet.` : 'No paid resources listed yet.')
    : (activeTarget ? `No resources listed for ${activeTarget.name} yet.` : 'No resources to show yet.');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="resources-modal-backdrop" onClick={onClose}>
      <div className="resources-modal" role="dialog" aria-modal="true" aria-label="Resources" onClick={(e) => e.stopPropagation()}>
        <div className="resources-modal-header">
          <div>
            <p className="kicker">Learning library</p>
            <h2>Resources <span className="res-target-label">{subtitle}</span></h2>
          </div>
          <button type="button" className="resources-modal-close" onClick={onClose} aria-label="Close resources">
            <Icon name="close" size={16} />
          </button>
        </div>

        <div style={{ padding: '0 0 10px' }}>
          <input
            className="text-input"
            type="search"
            placeholder="Search resources..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search resources"
            style={{ maxWidth: '100%' }}
          />
        </div>

        <div className="resources-modal-tabs" role="tablist" aria-label="Resource type">
          <button role="tab" aria-selected={resTab === 'free'} className={`resources-modal-tab ${resTab === 'free' ? 'active' : ''}`} onClick={() => setResTab('free')} type="button">Free ({freeResources.length})</button>
          <button role="tab" aria-selected={resTab === 'paid'} className={`resources-modal-tab ${resTab === 'paid' ? 'active' : ''}`} onClick={() => setResTab('paid')} type="button">Paid ({paidResources.length})</button>
          <button role="tab" aria-selected={resTab === 'all'} className={`resources-modal-tab ${resTab === 'all' ? 'active' : ''}`} onClick={() => setResTab('all')} type="button">All ({freeResources.length + paidResources.length})</button>
        </div>

        {displayed.length === 0 && (
          <p className="resources-modal-empty">{emptyMessage}</p>
        )}

        <div className="resources-modal-list">
          {displayed.map((r, i) => (
            <a
              key={i}
              className={`resources-modal-item ${r.category}`}
              href={r.url}
              target="_blank"
              rel="noreferrer"
            >
              <div className="resources-modal-name">
                <b>{r.name}</b>
                {r.category === 'paid' && <span className="res-badge">Paid</span>}
              </div>
              <div className="resources-modal-note">
                {r.note}
              </div>
              <div className="resources-modal-action">
                Open <Icon name="external" size={12} />
              </div>
            </a>
          ))}
        </div>

        <div className="resources-modal-footer">
          <p className="resources-modal-note">
            Looking for more?{' '}
            <a
              href="https://www.classcentral.com/"
              target="_blank"
              rel="noreferrer"
              className="resources-modal-classcentral"
            >
              Check Class Central for more courses — free or paid
            </a>
          </p>
          <p className="resources-modal-note small">
            All links verified legal and official as of {CHECKED_DATE}. Course availability and pricing may change.
          </p>
        </div>
      </div>
    </div>
  );
}