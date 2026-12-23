// SPDX-License-Identifier: AGPL-3.0-or-later
import { SITE_LOCALE_CODES, matchAcceptLanguage } from './site/i18n.mjs';

const legacyHosts = new Set(['jideyanggeqi.cn', 'www.jideyanggeqi.cn', 'www.jidecards.com']);
const crawlerPattern = /bot|crawler|spider|slurp|chatgpt|gptbot|claudebot|anthropic|perplexity|bingpreview|facebookexternalhit|twitterbot|telegrambot|whatsapp/i;
const LANG_COOKIE = 'jide_lang';

function readCookie(header, name) {
  if (!header) return '';
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('=').trim());
  }
  return '';
}

function localeHomePath(locale) {
  return locale === 'zh-Hans' ? '/' : `/${locale}/`;
}

function redirectWithLang(location, locale, remember) {
  const headers = new Headers({
    Location: location,
    Vary: 'Accept-Language'
  });
  if (remember) {
    headers.set('Set-Cookie', `${LANG_COOKIE}=${encodeURIComponent(locale)}; Path=/; Max-Age=31536000; SameSite=Lax`);
  }
  return new Response(null, { status: 302, headers });
}

export default {
  // 域名迁移先于静态资源匹配；保留路径和查询参数，让旧链接直接到对应页面。
  fetch(request, env) {
    const url = new URL(request.url);
    if (legacyHosts.has(url.hostname) || (url.hostname === 'jidecards.com' && url.protocol !== 'https:')) {
      url.protocol = 'https:';
      url.host = 'jidecards.com';
      return Response.redirect(url.href, 301);
    }
    // Google 验证文件必须保留公开的 .html 地址；内部使用静态服务的无扩展名路径。
    if (/^\/google[a-f0-9]+\.html$/.test(url.pathname)) {
      url.pathname = url.pathname.slice(0, -5);
      return env.ASSETS.fetch(new Request(url, request));
    }
    // 显式 ?lang= 切换：写入 Cookie 并跳转到对应语言首页。
    if (request.method === 'GET' && url.searchParams.has('lang')) {
      const requested = url.searchParams.get('lang') || '';
      if (SITE_LOCALE_CODES.has(requested)) {
        const target = new URL(url.href);
        target.searchParams.delete('lang');
        target.pathname = localeHomePath(requested);
        return redirectWithLang(target.pathname + target.search, requested, true);
      }
    }
    // 访问根路径的真实浏览器请求：优先 Cookie，其次 Accept-Language 自动对齐。
    if (request.method === 'GET' && url.pathname === '/' && !crawlerPattern.test(request.headers.get('User-Agent') || '')) {
      const saved = readCookie(request.headers.get('Cookie'), LANG_COOKIE);
      if (SITE_LOCALE_CODES.has(saved)) {
        if (saved !== 'zh-Hans') return redirectWithLang(localeHomePath(saved) + url.search, saved, false);
        return env.ASSETS.fetch(request);
      }
      const matched = matchAcceptLanguage(request.headers.get('Accept-Language') || '');
      if (matched && matched !== 'zh-Hans') {
        return redirectWithLang(localeHomePath(matched) + url.search, matched, false);
      }
    }
    return env.ASSETS.fetch(request);
  }
};
