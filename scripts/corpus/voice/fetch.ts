// Download the chosen originals, one at a time, into the git-ignored cache.
//
//   node scripts/corpus/voice/fetch.ts --level=A1 [--contact=<web page or e-mail address>]
//
// Each file is kept only if its bytes are the ones the row names (size and SHA-1), so a
// recording replaced on Commons after it was chosen is reported and never built from.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { readJSON } from '../lib.ts';
import { CONTACT, USER_AGENT, VOICE, opt, originalUrl, type VoiceRow } from './lib.ts';

/** Wikimedia gives a client that names no contact a ration. Measured on recordings
 *  (2026-12-22): ten or eleven, then 429 and a ten-minute wait, whether they were asked for
 *  7, 12 or 18 seconds apart. So without `--contact` this asks for nine in ten minutes. With
 *  it, it asks for one a second: 886 came in twenty minutes and none was refused (2026-12-25).
 *  Always one at a time, and a third slower after each refusal. */
const PAUSE_MS = CONTACT ? 1_000 : 66_000;
export const originalPath = (r: Pick<VoiceRow, 'sha1' | 'file'>) => join(VOICE.originals, `${r.sha1}${extname(r.file).toLowerCase()}`);
const sha1 = (b: Buffer) => createHash('sha1').update(b).digest('hex');

export async function fetchOriginals(rows: VoiceRow[], log: (s: string) => void = console.log): Promise<string[]> {
  mkdirSync(VOICE.originals, { recursive: true });
  // Words with several pronunciations first: they are the ones check.ts has to settle.
  const todo = [...new Map(rows.map((r) => [r.sha1, r])).values()].filter((r) => !existsSync(originalPath(r)))
    .sort((a, b) => Number(!!b.others) - Number(!!a.others));
  const failed: string[] = [];
  let bytes = 0;
  let pause = PAUSE_MS;
  for (const [i, r] of todo.entries()) {
    let ok = false;
    for (let tries = 0; tries < 5 && !ok; tries++) {
      const res = await fetch(originalUrl(r.file), { headers: { 'User-Agent': USER_AGENT }, signal: AbortSignal.timeout(30_000) }).catch(() => null);
      if (res?.ok) {
        const b = Buffer.from(await res.arrayBuffer());
        if (sha1(b) !== r.sha1) { log(`  ${r.file}: not the bytes that were chosen`); break; }
        writeFileSync(`${originalPath(r)}.part`, b);
        renameSync(`${originalPath(r)}.part`, originalPath(r));
        bytes += b.length;
        ok = true;
      } else {
        const wait = Math.max(Number(res?.headers.get('retry-after')) * 1000 || 0, 60_000 * (tries + 1));
        if (res?.status === 429) pause = Math.min(pause * 1.5, 120_000);
        log(`  ${new Date().toTimeString().slice(0, 8)}  ${r.file}: ${res?.status ?? 'no answer'} after ${i} files, waiting ${wait / 1000} s, then one every ${pause / 1000} s`);
        await sleep(wait);
      }
    }
    if (!ok) failed.push(r.file);
    if ((i + 1) % 25 === 0) log(`  ${new Date().toTimeString().slice(0, 8)}  ${i + 1} of ${todo.length}, ${(bytes / 1e6).toFixed(1)} MB`);
    await sleep(pause);
  }
  log(`${todo.length - failed.length} downloaded (${(bytes / 1e6).toFixed(1)} MB), ${rows.length - todo.length} already here, ${failed.length} failed`);
  return failed;
}

if (process.argv[1] === import.meta.filename) {
  const level = opt('level') ?? 'A1';
  const rows = Object.values(readJSON<Record<string, VoiceRow>>(VOICE.rows(level)));
  const failed = await fetchOriginals(rows);
  for (const f of failed) console.log(`  failed: ${f}`);
  if (failed.length) process.exit(1);
}
