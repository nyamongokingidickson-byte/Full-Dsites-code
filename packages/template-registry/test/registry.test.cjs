const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const path = require('node:path');
const esbuild = require('esbuild');

const entry = path.resolve(__dirname, '../src/index.ts');
const compiled = esbuild.buildSync({ entryPoints: [entry], bundle: true, platform: 'node', format: 'cjs', write: false });
const registryModule = new Module(entry, module);
registryModule.filename = entry;
registryModule.paths = module.paths;
registryModule._compile(compiled.outputFiles[0].text, entry);
const { TEMPLATE_REGISTRY, findTemplate, canSelectTemplate } = registryModule.exports;

test('the existing runtime stays selectable', () => {
  assert.equal(canSelectTemplate('deriv-bot', '1.0.0'), true);
  assert.equal(canSelectTemplate('deriv-bot', ''), false);
  assert.equal(canSelectTemplate('deriv-bot', 'unknown'), false);
  assert.equal(canSelectTemplate('unknown', '1.0.0'), false);
});

test('Kiptoo Trades is a preview, not a deployable runtime', () => {
  const template = findTemplate('kiptoo-trades', 'preview');
  assert.equal(TEMPLATE_REGISTRY.filter(item => item.id === 'kiptoo-trades').length, 1);
  assert.equal(template?.previewUrl, 'https://kiptootrades.vercel.app/');
  assert.equal(template?.releaseStatus, 'draft');
  assert.equal(canSelectTemplate('kiptoo-trades', 'preview'), false);
});
