const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

function load(
  file,
  env,
  fetch = async () => {
    throw new Error('offline');
  }
) {
  const source = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const context = {
    exports: {},
    require,
    process: { env },
    fetch,
    URLSearchParams,
    AbortSignal,
    console,
  };
  vm.runInNewContext(outputText, context);
  return context.exports;
}

test('missing configuration cannot produce successful delivery or verification', async () => {
  const { sendContactEmail } = load('src/lib/email.ts', {});
  const delivery = await sendContactEmail({
    fullName: 'Test',
    email: 'test@example.com',
    message: 'Test message',
    interestType: 'general',
  });
  assert.equal(delivery.success, false);
  const { verifyTurnstileToken } = load('src/lib/turnstile.ts', {});
  assert.equal((await verifyTurnstileToken('arbitrary-token')).success, false);
});

test('verification fails on outage, HTTP failure, rejection and production test keys', async () => {
  const env = {
    TURNSTILE_SECRET_KEY: 'configured-key',
    NODE_ENV: 'production',
  };
  for (const fetch of [
    async () => {
      throw new Error('offline');
    },
    async () => ({ ok: false }),
    async () => ({ ok: true, json: async () => ({ success: false }) }),
  ]) {
    const { verifyTurnstileToken } = load('src/lib/turnstile.ts', env, fetch);
    assert.equal((await verifyTurnstileToken('token')).success, false);
  }
  const { verifyTurnstileToken } = load('src/lib/turnstile.ts', {
    ...env,
    TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA',
  });
  assert.equal((await verifyTurnstileToken('token')).success, false);
});

test('only an affirmative verification response succeeds', async () => {
  const { verifyTurnstileToken } = load(
    'src/lib/turnstile.ts',
    { TURNSTILE_SECRET_KEY: 'configured-key' },
    async () => ({ ok: true, json: async () => ({ success: true }) })
  );
  assert.equal((await verifyTurnstileToken('token')).success, true);
  assert.equal((await verifyTurnstileToken('')).success, false);
});
