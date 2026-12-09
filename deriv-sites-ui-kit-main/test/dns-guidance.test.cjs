const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const path = require('node:path');
const esbuild = require('esbuild');
const entry = path.resolve(__dirname, '../src/lib/dns-guidance.ts');
const compiled = esbuild.buildSync({ entryPoints: [entry], bundle: true, platform: 'node', format: 'cjs', write: false });
const loaded = new Module(entry, module); loaded.filename = entry; loaded.paths = module.paths;
loaded._compile(compiled.outputFiles[0].text, entry);
const { normalizeDomainInput, netlifySubdomain, getNetlifyDnsGuidance } = loaded.exports;
const integration = { status: 'connected', netlify_site_name: 'my-project', netlify_site_url: 'https://my-project.netlify.app' };

test('accepts a hostname or bare site origin without hiding extra input', () => {
  assert.equal(normalizeDomainInput(' HTTPS://WWW.Example.CO.KE/ '), 'www.example.co.ke');
  assert.equal(normalizeDomainInput('example.com.'), 'example.com');
  for (const value of ['https://example.com/path', 'https://example.com/?x=1', 'https://user:pass@example.com', 'ftp://example.com', 'localhost', 'example.com:8080']) assert.equal(normalizeDomainInput(value), null);
});

test('apex records are alternatives, not simultaneous requirements', () => {
  const result = getNetlifyDnsGuidance('example.co.ke', 'example.co.ke', integration);
  assert.equal(result.status, 'ready'); assert.equal(result.kind, 'apex');
  assert.deepEqual(result.records.map(r => [r.host, r.value]), [['@', 'apex-loadbalancer.netlify.com'], ['@', '75.2.60.5']]);
});

test('subdomain host uses the user supplied zone and real Netlify project', () => {
  const result = getNetlifyDnsGuidance('trade.eu.example.co.ke', 'example.co.ke', integration);
  assert.equal(result.status, 'ready'); assert.equal(result.kind, 'subdomain');
  assert.deepEqual(result.records, [{ type: 'CNAME', host: 'trade.eu', value: 'my-project.netlify.app' }]);
  assert.equal(netlifySubdomain(null, 'https://my-project.netlify.app'), 'my-project.netlify.app');
  assert.equal(netlifySubdomain(null, 'https://attacker.example'), null);
});

test('does not invent hosting or infer DNS zones', () => {
  assert.equal(getNetlifyDnsGuidance('www.example.com', 'other.com', integration).status, 'zone_mismatch');
  assert.equal(getNetlifyDnsGuidance('www.example.com', 'example.com', null).status, 'not_provisioned');
  assert.equal(getNetlifyDnsGuidance('www.example.com', 'example.com', { status: 'connected' }).status, 'target_unavailable');
  assert.equal(getNetlifyDnsGuidance('', 'example.com', integration).status, 'invalid_domain');
});
