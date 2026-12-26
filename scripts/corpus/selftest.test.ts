// Runs the pipeline's offline self-test with the rest of the suite. It is a script, not a
// test file, so CI never ran it, and it had been failing unseen (LESSONS, *A check that CI
// does not run is a promise nobody keeps*).
import { expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';

it('corpus:selftest passes', () => {
  const run = spawnSync(process.execPath, ['scripts/corpus/selftest.ts'], { encoding: 'utf8' });
  expect(run.status, run.stdout + run.stderr).toBe(0);
}, 60_000);
