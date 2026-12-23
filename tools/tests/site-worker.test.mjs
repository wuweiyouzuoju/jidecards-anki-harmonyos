import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import worker from '../site-worker.mjs';

test('legacy and www domains permanently redirect matching paths and query strings', async () => {
  const env = { ASSETS: { fetch() { assert.fail('redirects must run before assets'); } } };
  for (const host of ['jideyanggeqi.cn', 'www.jideyanggeqi.cn', 'www.jidecards.com']) {
    for (const protocol of ['http:', 'https:']) {
      for (const pathname of ['/', '/works/jidecards/', '/assets/jidecards-logo.png', '/announcement.json', '/googlef6dc96ac7f0bd137.html', '/missing/']) {
        const response = await worker.fetch(new Request(`${protocol}//${host}${pathname}?source=old&tag=%E9%B8%BF%E8%92%99`), env);
        assert.equal(response.status, 301);
        assert.equal(response.headers.get('Location'), `https://jidecards.com${pathname}?source=old&tag=%E9%B8%BF%E8%92%99`);
      }
    }
  }
});

test('Google verification files serve the asset directly while preserving request metadata and failures', async () => {
  for (const method of ['GET', 'HEAD']) {
    for (const status of [200, 404]) {
      const request = new Request('https://jidecards.com/googlef6dc96ac7f0bd137.html?check=1', { method, headers: { 'Accept': 'text/html' } });
      const response = new Response(method === 'HEAD' ? null : 'verification', { status });
      const env = { ASSETS: { fetch(actualRequest) {
        assert.equal(actualRequest.url, 'https://jidecards.com/googlef6dc96ac7f0bd137?check=1');
        assert.equal(actualRequest.method, method);
        assert.equal(actualRequest.headers.get('Accept'), 'text/html');
        return response;
      } } };
      assert.equal(await worker.fetch(request, env), response);
    }
  }
  for (const pathname of ['/google-not-verification.html', '/nested/google123.html', '/index.html']) {
    const request = new Request(`https://jidecards.com${pathname}`);
    await worker.fetch(request, { ASSETS: { fetch(actualRequest) { assert.equal(actualRequest, request); return new Response('asset'); } } });
  }
});

test('canonical HTTPS requests pass through assets including 404 and JSON responses', async () => {
  for (const [pathname, status] of [['/', 200], ['/cloud-decks.json', 200], ['/missing/', 404]]) {
    const request = new Request(`https://jidecards.com${pathname}`, { method: 'HEAD' });
    const assetResponse = new Response(null, { status });
    const env = { ASSETS: { fetch(actualRequest) { assert.equal(actualRequest, request); return assetResponse; } } };
    assert.equal(await worker.fetch(request, env), assetResponse);
  }
});

test('canonical HTTP upgrades directly and local preview hosts remain usable', async () => {
  const upgraded = await worker.fetch(new Request('http://jidecards.com/works/jidecards/?from=old'), {});
  assert.equal(upgraded.status, 301);
  assert.equal(upgraded.headers.get('Location'), 'https://jidecards.com/works/jidecards/?from=old');
  const preview = new Request('http://localhost:8787/');
  const result = new Response('preview');
  assert.equal(await worker.fetch(preview, { ASSETS: { fetch: () => result } }), result);
});

test('deployed asset routing runs domain redirects before any static file', async () => {
  const config = JSON.parse(await readFile(new URL('../../hosting/wrangler.jsonc', import.meta.url), 'utf8'));
  assert.equal(config.assets.run_worker_first, true);
  assert.equal(config.assets.binding, 'ASSETS');
  assert.equal(config.assets.not_found_handling, '404-page');
  assert.equal(config.main, '../tools/site-worker.mjs');
  assert.deepEqual(config.routes.map(route => route.pattern).sort(), ['jidecards.com', 'jideyanggeqi.cn', 'www.jidecards.com', 'www.jideyanggeqi.cn']);
  assert.ok(config.routes.every(route => route.custom_domain === true));
});

test('root redirects browser Accept-Language to matching locale and honors explicit cookie/query overrides', async () => {
  const env = { ASSETS: { fetch: () => new Response('zh-home') } };
  const en = await worker.fetch(new Request('https://jidecards.com/', {
    headers: { 'Accept-Language': 'en-GB,en;q=0.9', 'User-Agent': 'Mozilla/5.0' }
  }), env);
  assert.equal(en.status, 302);
  assert.equal(en.headers.get('Location'), '/en-GB/');
  assert.equal(en.headers.get('Vary'), 'Accept-Language');

  const ja = await worker.fetch(new Request('https://jidecards.com/', {
    headers: { 'Accept-Language': 'fr;q=0.5,ja-JP;q=0.9', 'User-Agent': 'Mozilla/5.0' }
  }), env);
  assert.equal(ja.status, 302);
  assert.equal(ja.headers.get('Location'), '/ja-JP/');

  const forced = await worker.fetch(new Request('https://jidecards.com/?lang=ko-KR'), env);
  assert.equal(forced.status, 302);
  assert.equal(forced.headers.get('Location'), '/ko-KR/');
  assert.match(forced.headers.get('Set-Cookie'), /jide_lang=ko-KR/);

  const zhCookie = await worker.fetch(new Request('https://jidecards.com/', {
    headers: { 'Accept-Language': 'en-US', Cookie: 'jide_lang=zh-Hans', 'User-Agent': 'Mozilla/5.0' }
  }), env);
  assert.equal(zhCookie.status, 200);
  assert.equal(await zhCookie.text(), 'zh-home');

  const bot = await worker.fetch(new Request('https://jidecards.com/', {
    headers: { 'Accept-Language': 'en-US', 'User-Agent': 'GPTBot/1.0' }
  }), env);
  assert.equal(bot.status, 200);
  assert.equal(await bot.text(), 'zh-home');
});
