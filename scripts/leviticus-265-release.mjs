// Owner-authorized PR #265 only. No account, infrastructure or mixed-edition changes.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' });
const candidate = '4bf0ace57ec573ea73653c610b26265d71a14359';
const base = '22bb22f5ac701d30dae06366209a3393824e6074';
const workflow = '.github/workflows/pages.yml';
const checker = 'scripts/leviticus-265-release.mjs';
const approved = ['README.md', 'data/adigunbible_master.json', 'data/books/LEV.json',
  'data/version-coverage.json', 'scripts/reader-version-store.test.mjs'];
for (const mode of ['genz', 'pidgin']) {
  approved.push('data/standalone-voice-audits/' + mode + '.json');
  for (const chapter of [19, 20, 21, 22]) {
    approved.push('data/standalone-drafts/' + mode + '/LEV/' + chapter + '.json');
  }
}
function changed(from, to) {
  return git('diff', '--name-only', '--no-renames', '-z', from, to, '--').split('\0').filter(Boolean).sort();
}
assert.equal(git('rev-parse', candidate + '^{tree}').trim(), 'faae3bda4b0cc6b1fb9b7722acb422850b1794ae');
assert.deepEqual(changed(base, candidate), approved.sort());
assert.deepEqual(changed(candidate, 'HEAD'), [workflow, checker]);
for (const file of [workflow, checker]) assert.match(git('ls-tree', 'HEAD', '--', file), /^100644 blob /);
git('diff', '--exit-code', '--quiet', 'HEAD', '--');
const original = git('show', candidate + ':' + workflow);
const oldStep = '      - run: node scripts/bible-reviewed-release.mjs || node scripts/account-reviewed-release.mjs';
const digest = createHash('sha256').update(git('show', 'HEAD:' + checker)).digest('hex');
const step = [
  '      - name: Validate exact release authority',
  '        run: |',
  '          node scripts/bible-reviewed-release.mjs || node scripts/account-reviewed-release.mjs || {',
  '            echo "' + digest + '  ' + checker + '" | sha256sum --check --strict -',
  '            node ' + checker,
  '          }',
].join('\n');
const expected = original.replace('|scripts/standalone-versions.py|', '|' + checker + '|scripts/standalone-versions.py|')
  .replace(oldStep, step);
assert.equal(git('show', 'HEAD:' + workflow), expected);
for (const mode of ['genz', 'pidgin']) {
  for (const chapter of [19,20,21,22]) {
    const file = 'data/standalone-drafts/' + mode + '/LEV/' + chapter + '.json';
    const draft = JSON.parse(readFileSync(file, 'utf8'));
    assert.equal(draft.reviewStatus, 'approved');
    assert.deepEqual(draft.reviewIssues, []);
    assert.deepEqual(draft.verses, JSON.parse(git('show', draft.reviewedSource + ':' + file)).verses);
    assert.deepEqual(draft.reviewChecks, { meaning:true, voice:true, emoji:true, completeness:true, rendering:true });
  }
}
console.log('PASS PR #265 exact owner-reviewed Leviticus 19–22 release only');
