import { hope, page, path, stores } from './layout.mjs';

const T = {
  en: {
    title: 'HopeChat: messages, calls and anonymous letters', desc: 'A warm messenger from Bangladesh. Chat, call up to 10 people, send anonymous Chithi letters and book time with experts, in Bangla and English.',
    h1: 'For the people you tell first.', lead: 'Messages, calls, stories and anonymous letters. HopeChat is a messenger from Bangladesh, in Bangla and English.',
    peer: 'Ma', active: 'Active now', chat: ['Did you eat?', 'Not yet, just left work', 'I made khichuri. Come home.', 'On my way ❤️'], voice: 'Voice message, 14 seconds',
    ph: 'Write to Ma', send: 'Send', hint: 'It works. Try sending', word: 'Congratulations', replies: ['Tell me more when you’re home.', 'Your Baba is smiling.', 'Don’t forget your umbrella.', 'Call me tonight.'],
    wallsH: 'Every chat, its own weather.', wallsP: 'Pick a wallpaper for each conversation. Many are drawn from home: Padma, Eid night, rickshaw paint, the first day of rain.', pick: 'Choose a wallpaper',
    walls: [['padma', 'Padma', 'i', 'Look at the river today', 'Save me a seat on the boat'], ['eid', 'Eid night', 'w', 'Eid Mubarak!', 'And where is my salami?'], ['rickshaw', 'Rickshaw', 'w', 'Rickshaw or walk?', 'Rickshaw. Hood down.'], ['monsoon', 'Monsoon', 'w', 'It’s pouring here', 'Then it’s a khichuri day'], ['shapla', 'Shapla', 'i', 'Found this at the pond', 'Don’t fall in'], ['city', 'Dhaka at night', 'w', 'Still awake?', 'The whole city is'], ['sunset', 'Sunset', 'i', 'Are you on the roof?', 'Come up, quick']],
    chH: 'Chithi: a letter, not a message.', chP: 'Share your Chithi link and people can write to you without giving their name. Each letter arrives sealed, in an envelope they chose. You open it when you’re ready.', chSafe: 'Reply, save it as a picture, or report and block in one tap.', open: 'Open the letter', envs: ['Airmail letter', 'Rickshaw art letter', 'Eid letter'],
    letters: ['You carried my bag at Kamalapur station last winter and left before I could ask your name. I still tell people about it.', 'You laugh with your whole face. Please don’t ever learn not to.', 'I kept the note you passed me in class nine. It’s in my wallet right now.'], sign: 'Someone who remembers',
    callH: 'Ten people. One call.', callP: 'Voice and video, one to one or with up to 10 people. Add someone halfway through, and turn the volume down before Nani starts.', callT: 'Friday night, 9 people talking', people: ['Ma', 'Baba', 'Nani', 'Tuhin', 'Rafi', 'Mitu', 'Shila', 'Apu', 'Zara', 'You'],
    moreH: 'And the rest', more: [['Stories', 'Photos, videos and text for the people you chat with. Gone after a day.'], ['Bookings', 'Reserve a paid call with a doctor, a creator or someone you admire, at a time that suits you both.'], ['Word effects', 'Say “Congratulations” and the whole chat celebrates.'], ['Location', 'Send where you are, or share it live for a while. You can stop any time.'], ['Hope, coming soon', 'An assistant that will answer comments and messages, take orders and fill bookings. Not live yet.']],
    qH: 'Fair questions', q: [
      ['Who can read my messages?', 'When everyone in a chat has the latest HopeChat, messages, files and calls are end-to-end encrypted: only the people in the chat can open them. If someone still has an older version, that chat isn’t end-to-end encrypted yet. Its settings always tell you which one it is.'],
      ['Can strangers message me?', 'They land in Message requests, away from your chats. Nothing happens until you accept, and you can delete or block instead.'],
      ['What if someone picks up my phone?', 'Lock a chat with a passcode, your face or your fingerprint, or hide it from the list completely. This is a screen lock on your phone; it is separate from encryption.'],
      ['What if someone is unkind?', 'Press and hold a message to report it, or block the person. We review every report within 24 hours and remove accounts that abuse people.'],
      ['Do I need a Hopenity account?', 'Yes, HopeChat uses your Hopenity account. If the Hopenity app is on your phone, you’re one tap from signing in.'],
      ['Does it cost anything?', 'The app, chats and calls are free. Your mobile data may cost money. Bookings and gifts are paid, and you see the price before you pay.']],
    endH: 'Someone is waiting to hear from you.', qr: 'Point your phone’s camera here',
  },
  bn: {
    title: 'HopeChat: মেসেজ, কল আর বেনামি চিঠি', desc: 'বাংলাদেশের নিজের মেসেঞ্জার। চ্যাট, ১০ জন পর্যন্ত কল, বেনামি চিঠি আর বিশেষজ্ঞের সঙ্গে সময় বুকিং, বাংলা ও ইংরেজিতে।',
    h1: 'যাকে সবার আগে বলেন, তার জন্য।', lead: 'মেসেজ, কল, স্টোরি আর চিঠি। HopeChat বাংলাদেশের মেসেঞ্জার, বাংলা ও ইংরেজিতে।',
    peer: 'মা', active: 'এখন সক্রিয়', chat: ['খেয়েছিস?', 'না মা, মাত্র বের হলাম', 'খিচুড়ি রেঁধেছি। বাসায় আয়।', 'আসছি ❤️'], voice: 'ভয়েস মেসেজ, ১৪ সেকেন্ড',
    ph: 'মাকে লিখুন', send: 'পাঠান', hint: 'সত্যিই কাজ করে। পাঠিয়ে দেখুন', word: 'অভিনন্দন', replies: ['বাসায় এসে সব বলিস।', 'তোর বাবা হাসছে।', 'ছাতাটা নিতে ভুলিস না।', 'রাতে ফোন দিস।'],
    wallsH: 'প্রতিটি চ্যাটের নিজের আবহাওয়া।', wallsP: 'প্রতিটি আলাপের জন্য আলাদা ওয়ালপেপার। অনেকগুলোই আমাদের নিজের: পদ্মা, ঈদের রাত, রিকশার রং, প্রথম বৃষ্টি।', pick: 'ওয়ালপেপার বেছে নিন',
    walls: [['padma', 'পদ্মা', 'i', 'আজ নদীটা দেখ', 'নৌকায় আমার জায়গা রাখিস'], ['eid', 'ঈদের রাত', 'w', 'ঈদ মোবারক!', 'আমার সালামি কই?'], ['rickshaw', 'রিকশা', 'w', 'রিকশা না হেঁটে?', 'রিকশা। হুড নামিয়ে।'], ['monsoon', 'বর্ষা', 'w', 'এখানে ঝুম বৃষ্টি', 'তাহলে আজ খিচুড়ি'], ['shapla', 'শাপলা', 'i', 'পুকুরে এটা পেলাম', 'পড়ে যাস না'], ['city', 'রাতের ঢাকা', 'w', 'জেগে আছিস?', 'পুরো শহরই জেগে'], ['sunset', 'সূর্যাস্ত', 'i', 'ছাদে আছিস?', 'তাড়াতাড়ি উঠে আয়']],
    chH: 'চিঠি। মেসেজ নয়, সত্যিকারের চিঠি।', chP: 'আপনার চিঠির লিংক শেয়ার করুন, মানুষ নাম না জানিয়েই লিখতে পারবে। প্রতিটি চিঠি আসে খামে ভরা, খামটা তাদেরই বাছাই করা। খুলবেন আপনার যখন ইচ্ছা।', chSafe: 'উত্তর দিন, ছবি হিসেবে রেখে দিন, কিংবা এক চাপে রিপোর্ট ও ব্লক করুন।', open: 'চিঠিটা খুলুন', envs: ['এয়ারমেইল চিঠি', 'রিকশা আর্ট চিঠি', 'ঈদের চিঠি'],
    letters: ['গত শীতে কমলাপুরে আমার ব্যাগটা তুলে দিয়েছিলে। নাম জিজ্ঞেস করার আগেই চলে গেলে। গল্পটা এখনো সবাইকে বলি।', 'তুমি পুরো মুখ দিয়ে হাসো। এই হাসিটা কখনো বদলিও না।', 'ক্লাস নাইনে যে চিরকুটটা দিয়েছিলে, সেটা এখনো আমার মানিব্যাগে।'], sign: 'মনে রেখেছে, এমন একজন',
    callH: 'দশজন। এক কল।', callP: 'ভয়েস বা ভিডিও, একজনের সঙ্গে কিংবা ১০ জন পর্যন্ত একসঙ্গে। মাঝপথে কাউকে যোগ করুন। আর নানি শুরু করার আগে সাউন্ডটা কমিয়ে নিন।', callT: 'শুক্রবার রাত, আড্ডা চলছে', people: ['মা', 'বাবা', 'নানি', 'তুহিন', 'রাফি', 'মিতু', 'শিলা', 'অপু', 'জারা', 'আপনি'],
    moreH: 'আরও যা আছে', more: [['স্টোরি', 'যাদের সঙ্গে কথা বলেন তাদের জন্য ছবি, ভিডিও আর লেখা। এক দিন পর মিলিয়ে যায়।'], ['বুকিং', 'ডাক্তার, ক্রিয়েটর বা পছন্দের মানুষের সঙ্গে দুজনের সুবিধামতো সময়ে পেইড কল বুক করুন।'], ['শব্দের জাদু', '“অভিনন্দন” লিখলেই পুরো চ্যাট উৎসবে মাতে।'], ['লোকেশন', 'কোথায় আছেন পাঠান, বা কিছুক্ষণ লাইভ শেয়ার করুন। যখন খুশি বন্ধ করা যায়।'], ['হোপ, শিগগিরই', 'কমেন্ট ও মেসেজের উত্তর, অর্ডার আর বুকিং সামলানোর সহকারী। এখনো চালু হয়নি।']],
    qH: 'যা জানতে চাইবেন', q: [
      ['আমার মেসেজ কে পড়তে পারে?', 'চ্যাটের সবার ফোনে সর্বশেষ HopeChat থাকলে মেসেজ, ফাইল ও কল এন্ড-টু-এন্ড এনক্রিপ্টেড: শুধু চ্যাটের মানুষেরাই খুলতে পারেন। কারও পুরোনো সংস্করণ থাকলে সেই চ্যাট এখনো এন্ড-টু-এন্ড এনক্রিপ্টেড নয়। কোনটা কেমন, চ্যাটের সেটিংসে সব সময় লেখা থাকে।'],
      ['অচেনা কেউ কি মেসেজ দিতে পারে?', 'সেগুলো আলাদা করে “মেসেজ রিকোয়েস্ট”-এ জমা হয়। আপনি গ্রহণ না করলে কিছুই হয় না। চাইলে মুছে ফেলুন বা ব্লক করুন।'],
      ['আমার ফোন অন্য কেউ হাতে নিলে?', 'পাসকোড, মুখ বা আঙুলের ছাপ দিয়ে চ্যাট লক করুন, অথবা তালিকা থেকে একদম লুকিয়ে ফেলুন। এটি ফোনের স্ক্রিন লক, এনক্রিপশন আলাদা বিষয়।'],
      ['কেউ খারাপ ব্যবহার করলে?', 'মেসেজ চেপে ধরে রিপোর্ট করুন, বা তাকে ব্লক করুন। প্রতিটি রিপোর্ট আমরা ২৪ ঘণ্টার মধ্যে দেখি, আর যারা হয়রানি করে তাদের অ্যাকাউন্ট সরিয়ে দিই।'],
      ['Hopenity অ্যাকাউন্ট কি লাগবে?', 'হ্যাঁ, HopeChat আপনার Hopenity অ্যাকাউন্টেই চলে। ফোনে Hopenity থাকলে এক চাপেই সাইন ইন।'],
      ['টাকা লাগে?', 'অ্যাপ, চ্যাট আর কল ফ্রি। মোবাইল ডেটার খরচ আপনার। বুকিং ও উপহারে টাকা লাগে, দাম আগে দেখেই দেবেন।']],
    endH: 'কেউ একজন আপনার অপেক্ষায় আছে।', qr: 'ফোনের ক্যামেরা এখানে ধরুন',
  },
};

const wave = [7, 12, 18, 10, 22, 15, 9, 19, 24, 13, 8, 16, 21, 11, 17, 9, 14, 6].map((h, i) => `<rect x="${i * 5}" y="${(26 - h) / 2}" width="3" height="${h}" rx="1.500"/>`).join('');
const TILE = ['#D9466F', '#2F6F9F', '#8A5A2B', '#3E8E6B', '#7A4FB5', '#C2553A', '#2B7F8C', '#B0417E', '#596B2F', '#FF4E8C'];

export function landing(lang) {
  const t = T[lang];
  const data = JSON.stringify({ replies: t.replies, words: ['congratulations', 'অভিনন্দন'] }).replace(/</g, '\\u003c');
  return page({ lang, title: t.title, desc: t.desc, cls: 'home', body: `
<section class="hero"><div class="wrap">
  <div class="hero-text">
    <h1>${t.h1}</h1>
    <p class="lead">${t.lead}</p>
    ${stores(lang)}
  </div>
  <div class="phone" data-chat='${data.replace(/'/g, '&#39;')}'>
    <div class="phone-top"><span class="face" aria-hidden="true">${t.peer[0]}</span><div><b>${t.peer}</b><small>${t.active}</small></div></div>
    <div class="thread" role="log" aria-label="${t.peer}" tabindex="0">
      <p class="in">${t.chat[0]}</p><p class="out">${t.chat[1]}</p>
      <p class="in voice" role="img" aria-label="${t.voice}"><svg viewBox="0 0 90 26" width="112" height="32">${wave}</svg><span>0:14</span></p>
      <p class="in">${t.chat[2]}</p><p class="out">${t.chat[3]}</p>
    </div>
    <form class="composer"><label class="sr" for="say">${t.ph}</label><input id="say" placeholder="${t.ph}" maxlength="80" autocomplete="off" enterkeyhint="send"><button aria-label="${t.send}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3.400 20.400 21 12 3.400 3.600 3.400 10.200 15 12 3.400 13.800Z" fill="currentColor"/></svg></button></form>
    <canvas class="confetti" aria-hidden="true"></canvas>
  </div>
  <p class="hint">${t.hint} <button type="button" data-say="${t.word}">${t.word}</button></p>
</div></section>

<section class="walls" data-tone="i" aria-labelledby="walls-h">
  <div class="wall-bg" aria-hidden="true"><i class="on" style="background-image:url(/img/walls/padma.webp)"></i><i></i></div>
  <div class="wrap">
    <div class="walls-text"><h2 id="walls-h">${t.wallsH}</h2><p>${t.wallsP}</p></div>
    <div class="walls-chat" aria-live="polite"><p class="in">${t.walls[0][3]}</p><p class="out">${t.walls[0][4]}</p></div>
    <div class="swatches" role="group" aria-label="${t.pick}">${t.walls.map((w, i) => `<button type="button" aria-pressed="${i === 0}" data-wall="${w[0]}" data-tone="${w[2]}" data-a="${w[3]}" data-b="${w[4]}"><img src="/img/walls/${w[0]}-s.webp" width="64" height="86" alt="" loading="lazy">${w[1]}</button>`).join('')}</div>
  </div>
</section>

<section class="chithi"><div class="wrap">
  <div class="chithi-text"><h2>${t.chH}</h2><p>${t.chP}</p><p>${t.chSafe}</p></div>
  <div class="desk">
    <div class="letter" aria-live="polite"><p>${t.letters[0]}</p><p class="sign">${t.sign}</p></div>
    <div class="envs">${['airmail', 'rickshaw', 'eid'].map((e, i) => `<button type="button" class="env e${i}" aria-pressed="${i === 0}" aria-label="${t.open}: ${t.envs[i]}" data-letter="${t.letters[i]}" data-paper="${['cream', 'blush', 'sky'][i]}"><img src="/img/chithi/env-${e}.webp" width="800" height="520" alt="" loading="lazy"></button>`).join('')}</div>
  </div>
</div></section>

<section class="calls"><div class="wrap">
  <div class="tiles" role="img" aria-label="${t.callT}">${t.people.map((n, i) => `<div style="--c:${TILE[i]}"${i === 2 ? ' class="talk"' : ''}><b>${Array.from(n)[0]}</b><span>${n}</span></div>`).join('')}</div>
  <div><h2>${t.callH}</h2><p>${t.callP}</p></div>
</div></section>

<section class="more"><div class="wrap"><h2>${t.moreH}</h2><dl>${t.more.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>

<section class="qa"><div class="wrap"><h2>${t.qH}</h2><div>${t.q.map(([a, b], i) => `<details${i === 0 ? ' open' : ''}><summary>${a}</summary><p>${b}${i === 0 ? ` <a href="${path(lang, 'privacy-policy')}">${lang === 'bn' ? 'গোপনীয়তা নীতি পড়ুন' : 'Read the privacy policy'}</a>` : ''}</p></details>`).join('')}</div></div></section>

<section class="end"><div class="wrap">
  ${hope}
  <div><h2>${t.endH}</h2>${stores(lang)}</div>
  <figure class="qr"><img src="/img/qr.svg" width="132" height="132" alt="QR: hopechat.chat/download"><figcaption>${t.qr}</figcaption></figure>
</div></section>` });
}
