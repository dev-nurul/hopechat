import { APP_STORE, MAIL, PLAY, SITE } from './config.mjs';

export const mail = k => `<a href="mailto:${MAIL[k]}">${MAIL[k]}</a>`;
export const path = (lang, p = '') => `${lang === 'bn' ? '/bn' : ''}/${p ? `${p}/` : ''}`;

const UI = {
  en: { privacy: 'Privacy', help: 'Help', get: 'Get HopeChat', other: 'বাংলা', otherLabel: 'এই পেজ বাংলায় দেখুন', skip: 'Skip to content', terms: 'Terms', rules: 'Community guidelines', child: 'Child safety', del: 'Delete account', policy: 'Privacy policy', android: 'Get it for Android', ios: 'Get it for iPhone', soon: 'iPhone version coming soon', made: 'Made in Bangladesh by the Hopenity team.', home: 'HopeChat home', nav: 'Main', foot: 'More' },
  bn: { privacy: 'গোপনীয়তা', help: 'সাহায্য', get: 'HopeChat নিন', other: 'English', otherLabel: 'View this page in English', skip: 'মূল অংশে যান', terms: 'ব্যবহারের শর্ত', rules: 'কমিউনিটি গাইডলাইন', child: 'শিশু সুরক্ষা', del: 'অ্যাকাউন্ট মুছুন', policy: 'গোপনীয়তা নীতি', android: 'Android-এ নিন', ios: 'iPhone-এ নিন', soon: 'iPhone সংস্করণ শিগগিরই আসছে', made: 'বাংলাদেশে তৈরি, Hopenity টিমের হাতে।', home: 'HopeChat হোম', nav: 'প্রধান', foot: 'আরও' },
};

export const stores = lang => `<div class="stores">
  <a class="btn" href="${PLAY}">${UI[lang].android}</a>
  ${APP_STORE ? `<a class="btn" href="${APP_STORE}">${UI[lang].ios}</a>` : `<span class="soon">${UI[lang].soon}</span>`}
</div>`;

/** Hope, drawn as in the app. The pupils follow the pointer (site.js). */
export const hope = `<svg class="hope" viewBox="-8 -26 116 128" aria-hidden="true">
<defs><radialGradient id="hb" cx="34%" cy="26%" r="80%"><stop offset="0" stop-color="#FFC2D8"/><stop offset=".24" stop-color="#FF7FAA"/><stop offset=".58" stop-color="#FF4E8C"/><stop offset="1" stop-color="#D9286A"/></radialGradient></defs>
<g class="hope-sprout"><path d="M50 2V-9" stroke="#E0336F" stroke-width="3" stroke-linecap="round"/><path d="M49.500-7C43-6.500 38-9 37-14.500 44-15 49-13 49.500-7ZM50.500-7C57-6.500 62-9 63-14.500 56-15 51-13 50.500-7Z" fill="#FF7FAA" stroke="#FF7FAA"/></g>
<path d="M19 78H33L13 96Z" fill="#D9286A" stroke="#D9286A" stroke-width="3" stroke-linejoin="round"/>
<path d="M50 0C80 0 100 22 100 50 100 76 80 90 50 90 20 90 0 76 0 50 0 22 20 0 50 0Z" fill="url(#hb)"/>
<ellipse cx="32" cy="16" rx="12" ry="5.500" fill="#fff" fill-opacity=".42" transform="rotate(-24 32 16)"/>
<ellipse cx="19.500" cy="54.500" rx="6.500" ry="3.500" fill="#C21857" fill-opacity=".3"/><ellipse cx="80.500" cy="54.500" rx="6.500" ry="3.500" fill="#C21857" fill-opacity=".3"/>
<g class="hope-eyes"><rect x="27" y="30" width="17" height="22" rx="8.500" fill="#fff"/><rect x="56" y="30" width="17" height="22" rx="8.500" fill="#fff"/><g class="hope-pupils"><ellipse cx="35.500" cy="42" rx="5" ry="6" fill="#3A0D22"/><ellipse cx="64.500" cy="42" rx="5" ry="6" fill="#3A0D22"/><circle cx="37" cy="39.500" r="1.800" fill="#fff"/><circle cx="66" cy="39.500" r="1.800" fill="#fff"/></g></g>
<path d="M45 56Q50 62 55 56" stroke="#3A0D22" stroke-width="2.800" stroke-linecap="round" fill="none"/></svg>`;

/** One full page. `p` is its folder; `solo` pages (404, group invite) exist once and carry both languages. */
export function page({ lang, p = '', title, desc, body, cls = '', noindex = false, solo = false }) {
  const t = UI[lang]; const other = lang === 'en' ? 'bn' : 'en'; const url = SITE + path(lang, p);
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="${cls.includes('home') ? '#FF4E8C' : '#FFFFFF'}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE + path('en', p)}">
<link rel="alternate" hreflang="bn" href="${SITE + path('bn', p)}">
<link rel="alternate" hreflang="x-default" href="${SITE + path('en', p)}">`}
<meta property="og:site_name" content="HopeChat"><meta property="og:type" content="website">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/img/og.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/icon-256.png"><link rel="apple-touch-icon" href="/img/icon-256.png"><link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/atma-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css">
<script src="/site.js" defer></script>
</head>
<body class="${cls}">
<a class="skip" href="#main">${t.skip}</a>
<header class="top"><div class="wrap">
  <a class="logo" href="${path(lang)}" aria-label="${t.home}"><img src="/img/wordmark.webp" width="142" height="40" alt="HopeChat"></a>
  <nav aria-label="${t.nav}">
    <a class="wide" href="${path(lang, 'privacy-policy')}">${t.privacy}</a>
    <a class="wide" href="${path(lang, 'support')}">${t.help}</a>
    ${solo ? '' : `<a href="${path(other, p)}" hreflang="${other}" lang="${other}" aria-label="${t.otherLabel}">${t.other}</a>`}
    <a class="btn small" href="${path(lang, 'download')}">${t.get}</a>
  </nav>
</div></header>
<main id="main">${body}</main>
<footer class="foot"><div class="wrap">
  <p>© 2026 HopeChat. ${t.made}</p>
  <nav aria-label="${t.foot}">${[['privacy-policy', t.policy], ['terms', t.terms], ['community-guidelines', t.rules], ['child-safety', t.child], ['support', t.help], ['request-delete-account', t.del]].map(([h, n]) => `<a href="${path(lang, h)}">${n}</a>`).join('')}</nav>
</div></footer>
</body></html>`;
}
