// Tests of the Skills view (viewer/skills): reading a SKILL.md, the nodes and Skills it cites, and the rewrite
// of its node paths when a node is renamed or moved.
//   node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageApi } from '../tools/page-model.mjs';

const { parseSkill, skillRefs, rewriteSkillText, analyzeSkills, buildModel } =
  pageApi(['parseSkill', 'skillRefs', 'rewriteSkillText', 'analyzeSkills', 'buildModel']);
const plain = x => JSON.parse(JSON.stringify(x));
const md = title => `---\ntitle: ${title}\ndepends_on: []\n---\n## Summary\n${title}.\n\n## Decisions\n`;

const schema = [
  '---', 'name: cambio-de-esquema',
  'description: Pasos para cambiar la estructura de la BD. Úsala en cuanto un cambio necesite tocar el esquema.', '---', '',
  '# Cambio de esquema', '',
  'El esquema tiene un solo dueño, el nodo `docs/datos/esquema.md`, y solo cambia con migraciones.',
  'Mira también docs/.open-work.md y [la gestión](docs/gestion-del-desarrollo.md).',
  '1. Con la skill `entorno-hilo`, haz una copia nueva de la BD de pruebas.',
  'Antes estaba en docs/datos/viejo.md.',
].join('\n');
const env = ['---', 'name: entorno-hilo', 'description: >-', '  Prepara el entorno', '  de un hilo.', '---', 'Ver `docs/global-rules.md`.'].join('\n');

test('parseSkill reads the name and the description, also as a folded block', () => {
  assert.deepEqual(plain(parseSkill(schema)), { name: 'cambio-de-esquema',
    description: 'Pasos para cambiar la estructura de la BD. Úsala en cuanto un cambio necesite tocar el esquema.' });
  assert.deepEqual(plain(parseSkill(env)), { name: 'entorno-hilo', description: 'Prepara el entorno de un hilo.' });
  assert.deepEqual(plain(parseSkill('# No front matter')), { name: '', description: '' });
});

test('skillRefs finds the md paths of the docs folder, once each', () => {
  assert.deepEqual(plain(skillRefs(schema, 'docs/')), ['datos/esquema.md', '.open-work.md', 'gestion-del-desarrollo.md', 'datos/viejo.md']);
  assert.deepEqual(plain(skillRefs(schema, 'other/')), []);
});

test('analyzeSkills tells cited nodes, missing nodes and cited Skills', () => {
  const nodes = buildModel([
    { path: 'README.md', text: md('ProConta') },
    { path: 'datos/README.md', text: md('Datos') },
    { path: 'datos/esquema.md', text: md('Esquema') },
    { path: 'gestion-del-desarrollo.md', text: md('Gestión') },
    { path: 'global-rules.md', text: md('Global rules') },
  ], 'docs');
  const repo = new Set(['docs/README.md', 'docs/datos/README.md', 'docs/datos/esquema.md', 'docs/gestion-del-desarrollo.md',
    'docs/global-rules.md', 'docs/.open-work.md', '.claude/skills/cambio-de-esquema/SKILL.md', '.claude/skills/entorno-hilo/SKILL.md']);
  const skills = analyzeSkills([
    { path: '.claude/skills/entorno-hilo/SKILL.md', text: env, sha: 'b' },
    { path: '.claude/skills/cambio-de-esquema/SKILL.md', text: schema, sha: 'a' },
  ], nodes, 'docs/', repo);
  assert.deepEqual(skills.map(s => s.name), ['cambio-de-esquema', 'entorno-hilo']);
  assert.deepEqual(plain(skills[0].cites), [{ file: 'datos/esquema.md', path: 'datos/esquema' }, { file: 'gestion-del-desarrollo.md', path: 'gestion-del-desarrollo' }]);
  assert.deepEqual(plain(skills[0].missing), ['datos/viejo.md']);
  assert.deepEqual(plain(skills[0].skills), ['entorno-hilo']);
  assert.deepEqual(plain(skills[1].cites), [{ file: 'global-rules.md', path: 'global-rules' }]);
  assert.deepEqual(plain(skills[1].skills), []);
});

test('rewriteSkillText rewrites only the paths that move, keeping the rest of the text', () => {
  const moveDatos = f => f === 'datos/esquema.md' ? 'base/esquema.md' : null;
  const out = rewriteSkillText(schema, 'docs/', moveDatos);
  assert.ok(out.includes('el nodo `docs/base/esquema.md`, y'));
  assert.ok(out.includes('docs/gestion-del-desarrollo.md'));
  assert.equal(out.replace('docs/base/esquema.md', 'docs/datos/esquema.md'), schema);
  assert.equal(rewriteSkillText(schema, 'docs/', () => null), schema);
});
