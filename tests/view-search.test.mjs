// Tests of the header box filter of each view (viewer/buscador/busqueda-por-vista): every word must be in one of
// a row's texts, without case or accents.
//   node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageApi } from '../tools/page-model.mjs';

const { matchesAll, searchTerms } = pageApi(['matchesAll', 'searchTerms']);

test('searchTerms folds case and accents and splits on spaces', () => {
  assert.deepEqual([...searchTerms('  Búsqueda  VISTA ')], ['busqueda', 'vista']);
  assert.deepEqual([...searchTerms('   ')], []);
});

test('matchesAll needs every word, each in any of the texts', () => {
  const row = ['viewer/ficheros.md', 'Files', 'Pestaña con todos los md'];
  assert.equal(matchesAll(row, ''), true);
  assert.equal(matchesAll(row, 'pestana FILES'), true);
  assert.equal(matchesAll(row, 'files mockups'), false);
  assert.equal(matchesAll(row, 'fich'), true);
});

test('a word never matches across two texts', () => {
  assert.equal(matchesAll(['viewer', 'log'], 'viewerlog'), false);
  assert.equal(matchesAll(['#65', 'Filtro de hilos'], '#65 hilos'), true);
});
