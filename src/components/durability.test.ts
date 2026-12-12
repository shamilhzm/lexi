// The storage line on Fortschritt. The one thing it must never do is say
// "protected" on a browser that has not said so — a local-first app that flatters
// its own durability is the app that loses a year of somebody's work.
import { describe, it, expect } from 'vitest';
import { durabilityCopy } from './DurabilityNote.tsx';

describe('durabilityCopy', () => {
  it('says protected only when the browser has granted it', () => {
    for (const persisted of [false, null] as const) {
      for (const installed of [true, false]) {
        const c = durabilityCopy({ persisted, installed, lastBackup: null });
        expect(c.safe).toBe(false);
        expect(c.head).not.toMatch(/^Protected/);
      }
    }
    expect(durabilityCopy({ persisted: true, installed: false, lastBackup: null }).safe).toBe(true);
  });

  it('points a browser tab at the Home Screen, and an installed app only at backups', () => {
    expect(durabilityCopy({ persisted: false, installed: false, lastBackup: null }).body).toMatch(/Home Screen/);
    expect(durabilityCopy({ persisted: false, installed: true, lastBackup: null }).body).not.toMatch(/Home Screen/);
  });

  it('always says when the last backup was, or that there is none', () => {
    expect(durabilityCopy({ persisted: true, installed: true, lastBackup: '2026-09-20' }).body).toContain('2026-09-20');
    expect(durabilityCopy({ persisted: null, installed: false, lastBackup: null }).body).toMatch(/No backup yet/);
  });
});

describe('durabilityCopy in the Mac app (2026-12-11)', () => {
  it('says kept on this Mac only once a copy exists on disk', () => {
    const none = durabilityCopy({ persisted: true, installed: true, lastBackup: null, mac: { count: 0 } });
    expect(none.safe).toBe(false);
    expect(none.head).toBe('No copy on this Mac yet');
    const one = durabilityCopy({ persisted: null, installed: true, lastBackup: null, mac: { count: 1, latest: '2026-12-11T13:15:12Z' } });
    expect(one.safe).toBe(true);
    expect(one.head).toBe('Kept on this Mac');
    expect(one.body).toContain('one copy');
    expect(one.body).toContain('2026');
  });

  it('counts the copies it names', () => {
    const c = durabilityCopy({ persisted: null, installed: true, lastBackup: null, mac: { count: 3, latest: '2026-12-11T13:15:12Z' } });
    expect(c.body).toContain('3 copies');
  });

  it('is the browser copy when the app has not answered', () => {
    const c = durabilityCopy({ persisted: false, installed: false, lastBackup: null, mac: null });
    expect(c.head).toBe('Not protected on this device');
  });
});
