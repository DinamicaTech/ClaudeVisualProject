// Tests of the `mockups` lines of the front matter (viewer/maquetas): the page's parser and its format warning.
//   node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageApi } from '../tools/page-model.mjs';

const { parseMockups, parseDoc } = pageApi(['parseMockups', 'parseDoc']);
const plain = x => JSON.parse(JSON.stringify(x));

test('parseMockups reads every field, and the thread and image may be left out', () => {
  assert.deepEqual(plain(parseMockups([
    '2026-10-03 14:05 · Draft node styles | https://claude.ai/artifact/X | https://claude.ai/code/project/p?thread=t | mockups/draft.png',
    '2026-10-02 11:05 · Map proposals | design/map-proposals/index.html',
    '2026-10-02 11:05 · Bad, no link',
  ])), [
    { when: '2026-10-03 14:05', title: 'Draft node styles', link: 'https://claude.ai/artifact/X', thread: 'https://claude.ai/code/project/p?thread=t', image: 'mockups/draft.png' },
    { when: '2026-10-02 11:05', title: 'Map proposals', link: 'design/map-proposals/index.html', thread: '', image: '' },
    { when: '2026-10-02 11:05', title: 'Bad, no link', link: '', thread: '', image: '' },
  ]);
});

test('a node keeps its valid mockups and warns about the others', () => {
  const doc = parseDoc([
    '---', 'title: Map', 'depends_on: []', 'mockups:',
    '  - 2026-10-03 14:05 · Draft node styles | https://claude.ai/artifact/X | | mockups/draft.png',
    '  - Undated | https://claude.ai/artifact/Y',
    '---', '## Summary', 'The map.', '', '## Decisions', '',
  ].join('\n'));
  assert.equal(doc.mockups.length, 2);
  assert.equal(doc.mockups[0].image, 'mockups/draft.png');
  assert.ok(doc.warnings.some(w => w.includes('mockups line')));
});
