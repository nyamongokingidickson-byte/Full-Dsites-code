// Check that platform-specific optional binaries survive lockfile updates.
const assert = require('node:assert/strict');
const lock = require('../package-lock.json');

for (const parent of [
  'node_modules/@swc/core',
  'node_modules/@parcel/watcher',
  'node_modules/esbuild',
  'node_modules/vite/node_modules/esbuild',
]) {
  const entry = lock.packages[parent];
  assert.ok(entry?.optionalDependencies, `${parent} has no optional dependencies`);
  const nestedIndex = parent.lastIndexOf('/node_modules/');
  const base = nestedIndex === -1 ? 'node_modules/' : parent.slice(0, nestedIndex + '/node_modules/'.length);
  for (const [name, version] of Object.entries(entry.optionalDependencies)) {
    const binary = lock.packages[base + name] || lock.packages[`node_modules/${name}`];
    assert.ok(binary, `Missing ${name} for ${parent}`);
    assert.equal(binary.version, version, `Incorrect ${name} version for ${parent}`);
    assert.ok(binary.optional, `${name} must be optional`);
  }
}
console.log('Native optional dependency lock entries are complete.');
