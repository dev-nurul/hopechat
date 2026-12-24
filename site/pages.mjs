import { UPDATED } from './config.mjs';
import { hope, mail, page, path, stores } from './layout.mjs';

/* Each page: [title, description, intro, short summary list, sections as [heading, html]] per language. */
const ul = (...x) => `<ul>${x.map(i => `<li>${i}</li>`).join('')}</ul>`;
const P = (...x) => x.map(i => `<p>${i}</p>`).join('');
const to = (l, p, t) => `<a href="${path(l, p)}">${t}</a>`;

const PRIVACY = {
  en: ['Privacy policy', 'What HopeChat collects, why, who can see it, and how to delete it.',
    'This is what HopeChat knows about you, why, and what you can do about it.',
    ['We don’t sell your personal data.', 'When everyone in a chat has the latest HopeChat, only the people in it can open its messages, files and calls.', 'We don’t ask for your contacts.', `You can ask us to ${to('en', 'request-delete-account', 'delete your account')} at any time.`],
    [
      ['Who we are', P(`HopeChat is made by the Hopenity team in Bangladesh. HopeChat and Hopenity share one account, so your name, photo and sign-in details are the same in both. Hoppi, our shop at hoppi.live, uses that account too. This policy covers the HopeChat app and hopechat.chat. Questions: ${mail('privacy')}.`)],
      ['One account: Hopenity, HopeChat and Hoppi', P('You make one Hopenity account and use it to sign in to all three. If you’re signed in to one of our apps on your phone, the others can offer to sign you in without typing your password again.') + ul('<b>What is shared to sign you in:</b> your account ID, name, username, photo, verified badge, country, the email or phone number on the account, and a secure sign-in key. Your password is never passed between the apps.', '<b>How it is protected:</b> the sign-in details are encrypted on your phone and offered only to our own apps. Between the apps and our servers they travel over an encrypted connection.', '<b>What HopeChat gets from Hopenity:</b> your profile, friends, pages and blocked people, so you can message the right people. If you pay for a booking from your Hopenity wallet, HopeChat asks Hopenity for the balance and makes that payment.', '<b>What Hopenity gets from HopeChat:</b> changes to your shared profile, your stories, and safety decisions such as a report or a removed account. Not the content of your end-to-end encrypted chats.', '<b>What Hoppi gets:</b> your account details to sign you in. Your orders, delivery addresses and shop messages belong to Hoppi and follow its own policy. Hoppi can’t read your HopeChat chats.', '<b>Your control:</b> you can sign out of one app and stay in the others. Deleting your account closes all three.') + P('Read also the <a href="https://hopenity.com/privacy-policy/">Hopenity privacy policy</a>.')],
      ['What we collect', ul('<b>Your account:</b> name, username, email or phone number, password (stored scrambled, never as plain text), profile photo, and details you add to your Hopenity profile, such as country.', '<b>What you send:</b> messages, photos, videos, voice messages and files, so we can deliver them and show them on your devices.', '<b>What you publish:</b> stories, Chithi letters, group names and photos, booking details and reviews.', '<b>Calls:</b> who called whom, when, and for how long. We don’t record the sound or picture of your calls.', '<b>Location:</b> only when you choose to send it or share it live in a chat. Live sharing ends when the time runs out or you stop it.', '<b>Your device:</b> model, system and app version, language, IP address, approximate country, and a code that lets us send notifications.', '<b>Payments:</b> what you bought, the amount and the status, when you book a call or send a gift.', '<b>Delivery address:</b> only if you accept a gift that came with a Chithi, so it can reach you.', '<b>Reports and requests:</b> what you send us when you report something or ask for help.')],
      ['Encryption, and its limits', P('In the latest HopeChat, messages, files and calls are end-to-end encrypted when every person in the chat has it too. They are locked on your phone and opened on theirs, and we don’t hold the key.', 'If anyone in a chat still uses an older version, that chat is not end-to-end encrypted yet. It is still protected on its way to and from our servers. The chat’s settings always say which one applies.', 'These are not end-to-end encrypted: stories, Chithi, profile details, group names and photos, bookings, and messages you report to us. We can also see information about messages, such as who sent one to whom and when.', 'Message backup is protected by a password or code only you have. If you lose it, we can’t open the backup for you.')],
      ['Chithi and anonymity', P('The person who gets your Chithi doesn’t see who sent it, unless you add your name. We keep a private record of the sender’s account, or a scrambled form of their internet address if they weren’t signed in, so we can stop abuse. We don’t show it to the person who received the letter.')],
      ['Why we use it', ul('To deliver messages, connect calls and send notifications.', 'To sign you in and keep your account safe.', 'To run bookings, gifts and payments you ask for.', 'To find and stop spam, fraud and abuse.', 'To fix problems and make calls and the app work better.', 'To follow the law.') + P('Depending on where you live, the law asks us to name our grounds: to provide the service you asked for, your permission (for example location and notifications), our legitimate need to keep HopeChat safe and working, and legal duties.')],
      ['Ads', P('HopeChat may show ads, always marked as ads. We don’t use the content of your private messages or calls to choose them. Ads may be chosen using details in your account, such as country, language, age range and interests.')],
      ['Safety checks', P('We may check public or reported content, such as stories, profile photos and reported messages, with automatic tools and trained people. We can’t check the content of end-to-end encrypted messages unless someone in the chat reports them to us.')],
      ['Who else sees it', ul('<b>People you choose:</b> those you chat with, and those allowed to see your stories and profile.', '<b>Companies that help us run HopeChat:</b> hosting and file storage, Google and Apple for notifications, payment companies for bookings and gifts, and OpenStreetMap, which receives your internet address and the map area when you open a map.', '<b>Hopenity and Hoppi:</b> as described under “One account” above.', '<b>A gift seller or courier:</b> your name, address and phone number, only for a gift you accept.', '<b>Authorities:</b> only when the law requires it, or to prevent serious harm.')],
      ['Permissions on your phone', ul('<b>Camera and microphone:</b> for calls, photos, videos and voice messages.', '<b>Photos:</b> to send pictures you pick and save ones you receive.', '<b>Notifications:</b> to tell you about messages and calls.', '<b>Location:</b> to send your place when you ask for it.', '<b>Face or fingerprint:</b> to open chats you lock. Your phone does the check; we never receive your face or fingerprint.') + P('You can refuse any of them, or change your mind in your phone’s settings.')],
      ['How long we keep it', ul('Messages stay on our servers so your chats appear on your devices, until they are deleted or the account is. Disappearing messages go when their timer ends.', 'A message deleted only for you may still be kept by the other person.', 'Stories are removed from view after 24 hours.', 'Payment and safety records may be kept longer where the law or safety needs it.')],
      ['Your choices', ul('See and change your details in the app.', 'Turn off read receipts and message previews.', `Ask for a copy of your data, a correction or deletion at ${mail('privacy')}. We may need to check that the account is yours.`, `${to('en', 'request-delete-account', 'Delete your account')}, which also closes Hopenity and Hoppi for that account.`) + P('Where the law gives you more rights, such as objecting, limiting use, moving your data, taking back permission or complaining to a data protection authority, you have those too. We answer requests within 30 days.')],
      ['Children', P(`HopeChat is not for anyone under 13, or under the minimum age in your country if it is higher. If you think a child is using it, write to ${mail('child')}. See ${to('en', 'child-safety', 'Child safety')}.`)],
      ['Where data is kept', P('Our servers and the companies we use may be outside your country. We protect information in transit and limit who on our team can reach it. No system is perfectly safe; if a breach puts you at risk, we will tell you as the law requires.')],
      ['This website', P('hopechat.chat has no ads and no tracking cookies. If you send a form, we get what you typed and the page you sent it from.')],
      ['Changes', P('If we change this policy in a way that matters, we’ll tell you in the app before it applies. The date at the top shows the latest version.')],
    ]],
  bn: ['গোপনীয়তা নীতি', 'HopeChat কী তথ্য নেয়, কেন নেয়, কে দেখতে পারে আর কীভাবে মুছবেন।',
    'HopeChat আপনার সম্পর্কে কী জানে, কেন জানে, আর আপনি কী করতে পারেন।',
    ['আমরা আপনার ব্যক্তিগত তথ্য বিক্রি করি না।', 'চ্যাটের সবার কাছে সর্বশেষ HopeChat থাকলে মেসেজ, ফাইল ও কল শুধু চ্যাটের মানুষেরাই খুলতে পারেন।', 'আমরা আপনার ফোনের কনট্যাক্ট চাই না।', `যেকোনো সময় ${to('bn', 'request-delete-account', 'অ্যাকাউন্ট মুছতে')} বলতে পারেন।`],
    [
      ['আমরা কারা', P(`HopeChat বানায় বাংলাদেশের Hopenity টিম। HopeChat ও Hopenity-তে একই অ্যাকাউন্ট চলে, তাই নাম, ছবি আর লগইন তথ্য দুটোতেই এক। আমাদের দোকান Hoppi (hoppi.live)-ও এই অ্যাকাউন্টেই চলে। এই নীতি HopeChat অ্যাপ ও hopechat.chat-এর জন্য। প্রশ্ন থাকলে: ${mail('privacy')}।`)],
      ['এক অ্যাকাউন্ট: Hopenity, HopeChat ও Hoppi', P('একটি Hopenity অ্যাকাউন্ট দিয়েই তিনটিতে লগইন করা যায়। ফোনে আমাদের একটি অ্যাপে লগইন করা থাকলে অন্যগুলো আবার পাসওয়ার্ড না লিখিয়েই লগইন করতে দিতে পারে।') + ul('<b>লগইনের জন্য যা শেয়ার হয়:</b> অ্যাকাউন্ট আইডি, নাম, ইউজারনেম, ছবি, ভেরিফায়েড চিহ্ন, দেশ, অ্যাকাউন্টের ইমেইল বা ফোন নম্বর, আর একটি নিরাপদ লগইন কী। পাসওয়ার্ড কখনো এক অ্যাপ থেকে আরেকটিতে যায় না।', '<b>কীভাবে সুরক্ষিত:</b> লগইনের তথ্য ফোনে এনক্রিপ্ট করা থাকে, আর শুধু আমাদের নিজের অ্যাপকেই দেওয়া হয়। অ্যাপ ও সার্ভারের মধ্যে যায় এনক্রিপ্টেড সংযোগে।', '<b>HopeChat যা পায় Hopenity থেকে:</b> আপনার প্রোফাইল, বন্ধু, পেজ ও ব্লক করা মানুষের তালিকা, যাতে ঠিক মানুষকে মেসেজ দিতে পারেন। Hopenity ওয়ালেট থেকে বুকিংয়ের টাকা দিলে HopeChat ব্যালেন্স দেখে ও পেমেন্টটি করে।', '<b>Hopenity যা পায় HopeChat থেকে:</b> প্রোফাইলের পরিবর্তন, আপনার স্টোরি, আর রিপোর্ট বা অ্যাকাউন্ট বন্ধের মতো নিরাপত্তার সিদ্ধান্ত। এন্ড-টু-এন্ড এনক্রিপ্টেড চ্যাটের লেখা নয়।', '<b>Hoppi যা পায়:</b> লগইনের জন্য অ্যাকাউন্টের তথ্য। অর্ডার, ঠিকানা ও দোকানের মেসেজ Hoppi-র, তাদের নিজের নীতিতে চলে। Hoppi আপনার HopeChat-এর চ্যাট পড়তে পারে না।', '<b>আপনার হাতে:</b> একটি অ্যাপ থেকে লগআউট করে অন্যগুলোতে থাকতে পারেন। অ্যাকাউন্ট মুছলে তিনটিই বন্ধ হয়।') + P('আরও পড়ুন: <a href="https://hopenity.com/privacy-policy/">Hopenity-র গোপনীয়তা নীতি</a>।')],
      ['কী কী তথ্য নিই', ul('<b>অ্যাকাউন্ট:</b> নাম, ইউজারনেম, ইমেইল বা ফোন নম্বর, পাসওয়ার্ড (এমনভাবে রাখা হয় যাতে পড়া না যায়), প্রোফাইল ছবি আর Hopenity প্রোফাইলে দেওয়া তথ্য, যেমন দেশ।', '<b>যা পাঠান:</b> মেসেজ, ছবি, ভিডিও, ভয়েস মেসেজ ও ফাইল, যাতে পৌঁছে দিতে ও আপনার ফোনে দেখাতে পারি।', '<b>যা প্রকাশ করেন:</b> স্টোরি, চিঠি, গ্রুপের নাম ও ছবি, বুকিংয়ের তথ্য ও রিভিউ।', '<b>কল:</b> কে কাকে, কখন, কতক্ষণ কল করেছেন। কলের কথা বা ছবি আমরা রেকর্ড করি না।', '<b>লোকেশন:</b> শুধু যখন আপনি চ্যাটে পাঠান বা লাইভ শেয়ার করেন। সময় শেষ হলে বা আপনি বন্ধ করলে থেমে যায়।', '<b>ফোন:</b> মডেল, সিস্টেম ও অ্যাপের সংস্করণ, ভাষা, আইপি ঠিকানা, আনুমানিক দেশ, আর নোটিফিকেশন পাঠানোর একটি কোড।', '<b>পেমেন্ট:</b> কল বুক করলে বা উপহার পাঠালে কী কিনলেন, কত টাকা আর কী অবস্থা।', '<b>ডেলিভারির ঠিকানা:</b> শুধু চিঠির সঙ্গে আসা উপহার গ্রহণ করলে, যাতে আপনার কাছে পৌঁছায়।', '<b>রিপোর্ট ও অনুরোধ:</b> রিপোর্ট বা সাহায্য চাওয়ার সময় যা পাঠান।')],
      ['এনক্রিপশন, আর তার সীমা', P('সর্বশেষ HopeChat-এ, চ্যাটের সবার কাছে সেটি থাকলে, মেসেজ, ফাইল ও কল এন্ড-টু-এন্ড এনক্রিপ্টেড। আপনার ফোনে তালা লাগে, খোলে অন্যজনের ফোনে; চাবি আমাদের কাছে থাকে না।', 'কেউ পুরোনো সংস্করণ চালালে সেই চ্যাট এখনো এন্ড-টু-এন্ড এনক্রিপ্টেড নয়। তবু আমাদের সার্ভারে আসা-যাওয়ার পথে সুরক্ষিত থাকে। কোনটা কেমন, চ্যাটের সেটিংসে লেখা থাকে।', 'এগুলো এন্ড-টু-এন্ড এনক্রিপ্টেড নয়: স্টোরি, চিঠি, প্রোফাইল, গ্রুপের নাম ও ছবি, বুকিং, আর আপনি যে মেসেজ রিপোর্ট করেন। কে কাকে কখন মেসেজ পাঠিয়েছে, সেটাও আমরা দেখতে পারি।', 'মেসেজ ব্যাকআপ এমন পাসওয়ার্ড বা কোড দিয়ে সুরক্ষিত, যা শুধু আপনার কাছে। হারিয়ে গেলে আমরা খুলে দিতে পারব না।')],
      ['চিঠি ও নাম গোপন রাখা', P('আপনি নাম না লিখলে যিনি চিঠি পান, তিনি দেখেন না কে পাঠিয়েছে। হয়রানি ঠেকাতে আমরা প্রেরকের অ্যাকাউন্ট, বা লগইন করা না থাকলে তার ইন্টারনেট ঠিকানার একটি অপাঠ্য রূপ, গোপনে রেখে দিই। চিঠির প্রাপককে তা দেখাই না।')],
      ['কেন ব্যবহার করি', ul('মেসেজ পৌঁছাতে, কল মেলাতে ও নোটিফিকেশন পাঠাতে।', 'আপনাকে লগইন করাতে ও অ্যাকাউন্ট নিরাপদ রাখতে।', 'আপনার চাওয়া বুকিং, উপহার ও পেমেন্ট চালাতে।', 'স্প্যাম, প্রতারণা ও হয়রানি ধরতে ও থামাতে।', 'সমস্যা ঠিক করতে, কল ও অ্যাপ ভালো করতে।', 'আইন মানতে।') + P('কোনো কোনো দেশের আইনে ভিত্তি জানাতে হয়: আপনার চাওয়া সেবা দেওয়া, আপনার অনুমতি (যেমন লোকেশন ও নোটিফিকেশন), HopeChat নিরাপদ ও সচল রাখার ন্যায্য প্রয়োজন, আর আইনি দায়িত্ব।')],
      ['বিজ্ঞাপন', P('HopeChat-এ বিজ্ঞাপন থাকতে পারে, সব সময় “বিজ্ঞাপন” লেখা থাকবে। বিজ্ঞাপন বাছতে আপনার ব্যক্তিগত মেসেজ বা কলের কথা ব্যবহার করি না। দেশ, ভাষা, বয়সসীমা ও আগ্রহের মতো অ্যাকাউন্টের তথ্য ব্যবহার হতে পারে।')],
      ['নিরাপত্তা যাচাই', P('স্টোরি, প্রোফাইল ছবি ও রিপোর্ট করা মেসেজের মতো প্রকাশ্য বা রিপোর্ট করা জিনিস আমরা স্বয়ংক্রিয় টুল ও প্রশিক্ষিত মানুষ দিয়ে দেখতে পারি। এন্ড-টু-এন্ড এনক্রিপ্টেড মেসেজ চ্যাটের কেউ রিপোর্ট না করলে আমরা দেখতে পারি না।')],
      ['আর কে দেখতে পারে', ul('<b>আপনার বাছাই করা মানুষ:</b> যাদের সঙ্গে চ্যাট করেন, আর যাদের স্টোরি ও প্রোফাইল দেখার অনুমতি আছে।', '<b>যেসব প্রতিষ্ঠান আমাদের সাহায্য করে:</b> হোস্টিং ও ফাইল রাখার সেবা, নোটিফিকেশনের জন্য Google ও Apple, বুকিং ও উপহারের পেমেন্ট প্রতিষ্ঠান, আর OpenStreetMap, যারা ম্যাপ খুললে আপনার ইন্টারনেট ঠিকানা ও ম্যাপের এলাকা পায়।', '<b>Hopenity ও Hoppi:</b> ওপরে “এক অ্যাকাউন্ট” অংশে যেমন বলা আছে।', '<b>উপহারের বিক্রেতা বা কুরিয়ার:</b> শুধু আপনার গ্রহণ করা উপহারের জন্য নাম, ঠিকানা ও ফোন নম্বর।', '<b>কর্তৃপক্ষ:</b> শুধু আইন বাধ্য করলে, বা বড় ক্ষতি ঠেকাতে।')],
      ['ফোনের অনুমতি', ul('<b>ক্যামেরা ও মাইক্রোফোন:</b> কল, ছবি, ভিডিও ও ভয়েস মেসেজের জন্য।', '<b>ছবি:</b> আপনার বাছাই করা ছবি পাঠাতে ও পাওয়া ছবি রাখতে।', '<b>নোটিফিকেশন:</b> মেসেজ ও কলের খবর দিতে।', '<b>লোকেশন:</b> আপনি চাইলে জায়গা পাঠাতে।', '<b>মুখ বা আঙুলের ছাপ:</b> লক করা চ্যাট খুলতে। যাচাই করে আপনার ফোন; মুখ বা আঙুলের ছাপ আমরা পাই না।') + P('যেকোনোটি না দিতে পারেন, বা পরে ফোনের সেটিংসে বদলাতে পারেন।')],
      ['কতদিন রাখি', ul('চ্যাট যাতে আপনার সব ফোনে দেখা যায়, তাই মেসেজ বা অ্যাকাউন্ট না মোছা পর্যন্ত মেসেজ আমাদের সার্ভারে থাকে। মিলিয়ে যাওয়া মেসেজ সময় শেষে মুছে যায়।', 'শুধু নিজের জন্য মুছলে অন্যজনের কাছে মেসেজ থাকতে পারে।', 'স্টোরি ২৪ ঘণ্টা পর আর দেখা যায় না।', 'আইন বা নিরাপত্তার দরকারে পেমেন্ট ও নিরাপত্তার তথ্য বেশি দিন থাকতে পারে।')],
      ['আপনার হাতে যা আছে', ul('অ্যাপে নিজের তথ্য দেখা ও বদলানো।', 'মেসেজ পড়ার চিহ্ন ও প্রিভিউ বন্ধ করা।', `তথ্যের কপি, সংশোধন বা মোছার অনুরোধ: ${mail('privacy')}। অ্যাকাউন্টটি আপনার কি না, যাচাই করতে হতে পারে।`, `${to('bn', 'request-delete-account', 'অ্যাকাউন্ট মুছে ফেলা')}। এতে সেই অ্যাকাউন্টের Hopenity ও Hoppi-ও বন্ধ হয়।`) + P('আইনে আরও অধিকার থাকলে, যেমন আপত্তি জানানো, ব্যবহার সীমিত করা, তথ্য অন্য কোথাও নেওয়া, অনুমতি ফিরিয়ে নেওয়া বা কর্তৃপক্ষের কাছে অভিযোগ, সেগুলোও আপনার আছে। আমরা ৩০ দিনের মধ্যে উত্তর দিই।')],
      ['শিশু', P(`১৩ বছরের কম বয়সীদের জন্য HopeChat নয়; আপনার দেশে সর্বনিম্ন বয়স বেশি হলে সেটাই নিয়ম। কোনো শিশু ব্যবহার করছে মনে হলে লিখুন: ${mail('child')}। দেখুন: ${to('bn', 'child-safety', 'শিশু সুরক্ষা')}।`)],
      ['তথ্য কোথায় থাকে', P('আমাদের সার্ভার ও সাহায্যকারী প্রতিষ্ঠান আপনার দেশের বাইরে হতে পারে। আসা-যাওয়ার পথে তথ্য সুরক্ষিত রাখি, আর টিমের কারা দেখতে পারবে তা সীমিত রাখি। কোনো ব্যবস্থাই শতভাগ নিরাপদ নয়; তথ্য ফাঁসে আপনার ঝুঁকি হলে আইন অনুযায়ী জানাব।')],
      ['এই ওয়েবসাইট', P('hopechat.chat-এ বিজ্ঞাপন বা ট্র্যাকিং কুকি নেই। ফর্ম পাঠালে আপনার লেখা আর কোন পেজ থেকে পাঠিয়েছেন, তা পাই।')],
      ['পরিবর্তন', P('গুরুত্বপূর্ণ কিছু বদলালে কার্যকর হওয়ার আগেই অ্যাপে জানাব। ওপরের তারিখটি সর্বশেষ সংস্করণের।')],
    ]],
};

const TERMS = {
  en: ['Terms of use', 'The rules for using HopeChat, in plain words.', 'By using HopeChat you agree to these terms. They work together with the <a href="https://hopenity.com/termsandconditions/">Hopenity terms</a>, because it is the same account.',
    ['Be kind. There is zero tolerance for abuse.', 'What you send is yours, and you are responsible for it.', 'Bookings and gifts cost money. You see the price first.', 'HopeChat can’t replace emergency services.'],
    [
      ['Who can use HopeChat', P('You must be at least 13, or older if your country asks for it. Give true details, keep your password to yourself, and tell us if someone else gets into your account.')],
      ['One account for three apps', P('HopeChat, Hopenity and Hoppi use the same Hopenity account. You are responsible for what happens under it in all three. If the account is closed for abuse or deleted, access to all three ends. Buying and selling on Hoppi follows Hoppi’s own terms. How account details move between the apps is in the ' + to('en', 'privacy-policy', 'privacy policy') + '.')],
      ['Zero tolerance', P('Harassment, bullying, threats, hate speech, nudity, sexual content involving minors, violence, scams and spam are not allowed, in messages, calls, stories, groups or Chithi. We remove the content and the account responsible. The full rules are in the ' + to('en', 'community-guidelines', 'community guidelines') + '.')],
      ['Your content', P('You keep what you write, record and share. You allow us to store, copy and deliver it only as needed to run HopeChat, and to show stories and Chithi to the people they are for. Don’t share things you have no right to share.', `If someone used your work without permission, write to ${mail('legal')} with a link or description, and proof that it is yours.`)],
      ['Our name and app', P('The HopeChat name, logo, Hope character, wallpapers and Chithi designs belong to us. You may use them inside the app as offered, but not to make another product look like ours.')],
      ['Chithi', P('A Chithi can be anonymous to the person who receives it. It is not anonymous to us when we investigate abuse. Never use it to threaten, shame or trick someone.')],
      ['Bookings and gifts', P('Creators and experts on HopeChat are independent. They decide what they offer and what it costs. The price, time and cancellation rules are shown before you pay. A call with a doctor or other expert through HopeChat doesn’t replace a proper examination or emergency care.', `If a paid call didn’t happen, write to ${mail('support')} with the booking date.`)],
      ['What you may not do', ul('Pretend to be someone else.', 'Break into, overload, copy or resell HopeChat.', 'Collect other people’s information, or send bulk or automatic messages.', 'Use HopeChat for anything illegal.')],
      ['Emergencies', P('Calls on HopeChat need the internet and can fail. Don’t use HopeChat to call the police, an ambulance or the fire service. In Bangladesh, dial 999.')],
      ['Ending your account', P(`You can stop any time and ${to('en', 'request-delete-account', 'delete your account')}. We may limit or close an account that breaks these terms. If you think we made a mistake, write to ${mail('support')}.`)],
      ['What we promise, and what we can’t', P('We work to keep HopeChat running and safe, but we can’t promise it will always be available or free of mistakes. As far as the law allows, we are not responsible for losses we could not reasonably prevent, or for what other people send. Nothing here takes away rights the law gives you.')],
      ['Law and changes', P(`These terms follow the laws of Bangladesh, without removing protection you have where you live. If we make an important change, we’ll tell you in the app first. Legal questions: ${mail('legal')}.`)],
      ['If you use an iPhone', P('These terms are between you and us, not Apple. Apple is not responsible for HopeChat or for support, and may enforce these terms as a third party.')],
    ]],
  bn: ['ব্যবহারের শর্ত', 'HopeChat ব্যবহারের নিয়ম, সহজ কথায়।', 'HopeChat ব্যবহার করলে এই শর্তগুলো মেনে নিচ্ছেন। অ্যাকাউন্ট একই বলে <a href="https://hopenity.com/termsandconditions/">Hopenity-র শর্তও</a> প্রযোজ্য।',
    ['ভালো ব্যবহার করুন। হয়রানি একদম চলবে না।', 'যা পাঠান তা আপনার, দায়িত্বও আপনার।', 'বুকিং ও উপহারে টাকা লাগে। দাম আগে দেখবেন।', 'জরুরি সেবার বিকল্প HopeChat নয়।'],
    [
      ['কে ব্যবহার করতে পারবেন', P('বয়স কমপক্ষে ১৩, কিংবা আপনার দেশের নিয়মে বেশি হলে সেটাই। সঠিক তথ্য দিন, পাসওয়ার্ড নিজের কাছে রাখুন, আর অন্য কেউ অ্যাকাউন্টে ঢুকলে আমাদের জানান।')],
      ['তিন অ্যাপে এক অ্যাকাউন্ট', P('HopeChat, Hopenity ও Hoppi একই Hopenity অ্যাকাউন্টে চলে। তিনটিতেই এই অ্যাকাউন্টে যা হয়, তার দায়িত্ব আপনার। হয়রানির জন্য বন্ধ হলে বা মুছে ফেললে তিনটিরই ব্যবহার শেষ হয়। Hoppi-তে কেনাবেচা চলে Hoppi-র শর্তে। অ্যাপগুলোর মধ্যে তথ্য কীভাবে যায়, তা আছে ' + to('bn', 'privacy-policy', 'গোপনীয়তা নীতিতে') + '।')],
      ['একদম চলবে না', P('হয়রানি, বুলিং, হুমকি, ঘৃণা, নগ্নতা, শিশুদের নিয়ে যৌন কনটেন্ট, সহিংসতা, প্রতারণা ও স্প্যাম মেসেজ, কল, স্টোরি, গ্রুপ বা চিঠি, কোথাও চলবে না। আমরা সেই কনটেন্ট ও দায়ী অ্যাকাউন্ট সরিয়ে দিই। পুরো নিয়ম: ' + to('bn', 'community-guidelines', 'কমিউনিটি গাইডলাইন') + '।')],
      ['আপনার কনটেন্ট', P('যা লেখেন, রেকর্ড করেন ও শেয়ার করেন, তা আপনারই থাকে। HopeChat চালাতে যতটুকু দরকার, শুধু ততটুকু রাখা, কপি করা ও পৌঁছে দেওয়ার অনুমতি আমাদের দেন। যা শেয়ার করার অধিকার নেই, তা শেয়ার করবেন না।', `অনুমতি ছাড়া কেউ আপনার কাজ ব্যবহার করলে লিংক বা বিবরণ ও প্রমাণসহ লিখুন: ${mail('legal')}।`)],
      ['আমাদের নাম ও অ্যাপ', P('HopeChat নাম, লোগো, হোপ চরিত্র, ওয়ালপেপার ও চিঠির নকশা আমাদের। অ্যাপের ভেতরে ব্যবহার করুন, কিন্তু অন্য কিছুকে আমাদের মতো দেখাতে নয়।')],
      ['চিঠি', P('প্রাপকের কাছে চিঠির লেখক বেনামি থাকতে পারেন। কিন্তু হয়রানির তদন্তে আমাদের কাছে নয়। কাউকে ভয় দেখাতে, অপমান করতে বা ঠকাতে চিঠি ব্যবহার করবেন না।')],
      ['বুকিং ও উপহার', P('HopeChat-এর ক্রিয়েটর ও বিশেষজ্ঞরা স্বাধীন। কী দেবেন আর কত নেবেন, তারাই ঠিক করেন। টাকা দেওয়ার আগে দাম, সময় ও বাতিলের নিয়ম দেখানো হয়। HopeChat-এ ডাক্তার বা বিশেষজ্ঞের কল সরাসরি পরীক্ষা বা জরুরি চিকিৎসার বিকল্প নয়।', `টাকা দিয়েও কল না হলে বুকিংয়ের তারিখসহ লিখুন: ${mail('support')}।`)],
      ['যা করা যাবে না', ul('অন্য কেউ সাজা।', 'HopeChat-এ অনুপ্রবেশ, অচল করা, নকল বা বিক্রি করা।', 'অন্যের তথ্য সংগ্রহ, বা একসঙ্গে অনেককে কিংবা স্বয়ংক্রিয় মেসেজ পাঠানো।', 'বেআইনি কোনো কাজে ব্যবহার।')],
      ['জরুরি অবস্থা', P('HopeChat-এর কলে ইন্টারনেট লাগে, কল ব্যর্থও হতে পারে। পুলিশ, অ্যাম্বুলেন্স বা ফায়ার সার্ভিসের জন্য HopeChat ব্যবহার করবেন না। বাংলাদেশে ৯৯৯ নম্বরে ফোন করুন।')],
      ['অ্যাকাউন্ট বন্ধ', P(`যেকোনো সময় ব্যবহার বন্ধ করে ${to('bn', 'request-delete-account', 'অ্যাকাউন্ট মুছতে')} পারেন। শর্ত ভাঙলে আমরা অ্যাকাউন্ট সীমিত বা বন্ধ করতে পারি। ভুল হয়েছে মনে হলে লিখুন: ${mail('support')}।`)],
      ['আমরা যা পারি, যা পারি না', P('HopeChat সচল ও নিরাপদ রাখতে আমরা কাজ করি, তবে সব সময় চালু বা নির্ভুল থাকবে, এমন নিশ্চয়তা দিতে পারি না। আইন যতটুকু অনুমতি দেয়, যে ক্ষতি আমরা যুক্তিসংগতভাবে ঠেকাতে পারতাম না, বা অন্যরা যা পাঠায়, তার দায় আমাদের নয়। আইন আপনাকে যে অধিকার দেয়, তা এতে কমে না।')],
      ['আইন ও পরিবর্তন', P(`এই শর্ত বাংলাদেশের আইন অনুযায়ী চলে, তবে আপনার দেশের আইনি সুরক্ষা বহাল থাকে। গুরুত্বপূর্ণ পরিবর্তন আগে অ্যাপে জানাব। আইনি প্রশ্ন: ${mail('legal')}।`)],
      ['iPhone ব্যবহার করলে', P('এই শর্ত আপনার ও আমাদের মধ্যে, Apple-এর সঙ্গে নয়। HopeChat বা এর সহায়তার দায় Apple-এর নয়; তবে তৃতীয় পক্ষ হিসেবে Apple এই শর্ত প্রয়োগ করতে পারে।')],
    ]],
};

const RULES = {
  en: ['Community guidelines', 'How we treat each other on HopeChat, and what happens when someone doesn’t.', 'HopeChat is for talking with people you care about. These rules keep it that way.', null,
    [
      ['Not allowed', ul('Harassment, bullying, stalking or threats.', 'Hate against people for their religion, ethnicity, gender, disability or who they are.', 'Nudity and sexual content, or sharing someone’s private pictures.', 'Anything sexual involving a child. We report it. See ' + to('en', 'child-safety', 'Child safety') + '.', 'Violence, terrorism, or encouraging self-harm.', 'Scams, fake accounts, gambling and spam.', 'Sharing someone’s address, documents or other private details without permission.')],
      ['In groups', P('Admins can remove people and messages. If you run a group, don’t let these rules be broken in it. You can leave any group at any time.')],
      ['In Chithi', P('Being anonymous is for saying kind things more easily. It is not a mask for cruelty.')],
      ['How to report', '<ol><li>Press and hold the message, then tap Report. Or open the chat’s options to report the person.</li><li>Choose a reason. The reported message is sent to our team.</li><li>Block the person if you want. They can’t message or call you again.</li></ol>'],
      ['What we do', P('We review every report within 24 hours. We may remove content, limit an account or remove it completely. People removed for abuse lose both HopeChat and Hopenity.', `Think we got it wrong? Write to ${mail('support')} from the email on the account.`)],
      ['In danger now?', P('Contact the police first. In Bangladesh, dial 999.')],
    ]],
  bn: ['কমিউনিটি গাইডলাইন', 'HopeChat-এ আমরা একে অন্যের সঙ্গে কেমন ব্যবহার করি, আর না করলে কী হয়।', 'HopeChat আপন মানুষের সঙ্গে কথা বলার জায়গা। এই নিয়মগুলো সেটা ঠিক রাখে।', null,
    [
      ['যা চলবে না', ul('হয়রানি, বুলিং, পিছু নেওয়া বা হুমকি।', 'ধর্ম, জাতি, লিঙ্গ, প্রতিবন্ধিতা বা পরিচয়ের কারণে ঘৃণা।', 'নগ্নতা ও যৌন কনটেন্ট, বা কারও ব্যক্তিগত ছবি ছড়ানো।', 'শিশুকে জড়িয়ে যৌন যেকোনো কিছু। আমরা কর্তৃপক্ষকে জানাই। দেখুন: ' + to('bn', 'child-safety', 'শিশু সুরক্ষা') + '।', 'সহিংসতা, সন্ত্রাস, বা আত্মক্ষতিতে উৎসাহ।', 'প্রতারণা, ভুয়া অ্যাকাউন্ট, জুয়া ও স্প্যাম।', 'অনুমতি ছাড়া কারও ঠিকানা, কাগজপত্র বা ব্যক্তিগত তথ্য শেয়ার।')],
      ['গ্রুপে', P('অ্যাডমিন সদস্য ও মেসেজ সরাতে পারেন। গ্রুপ চালালে সেখানে নিয়ম ভাঙতে দেবেন না। যেকোনো গ্রুপ যেকোনো সময় ছাড়তে পারেন।')],
      ['চিঠিতে', P('নাম গোপন রাখা ভালো কথা সহজে বলার জন্য। নিষ্ঠুরতার মুখোশ নয়।')],
      ['কীভাবে রিপোর্ট করবেন', '<ol><li>মেসেজ চেপে ধরে “রিপোর্ট” চাপুন। অথবা চ্যাটের অপশন থেকে মানুষটিকে রিপোর্ট করুন।</li><li>কারণ বেছে নিন। রিপোর্ট করা মেসেজটি আমাদের টিমের কাছে যায়।</li><li>চাইলে ব্লক করুন। তিনি আর মেসেজ বা কল করতে পারবেন না।</li></ol>'],
      ['আমরা যা করি', P('প্রতিটি রিপোর্ট ২৪ ঘণ্টার মধ্যে দেখি। কনটেন্ট সরাতে, অ্যাকাউন্ট সীমিত করতে বা একদম বাদ দিতে পারি। হয়রানির জন্য বাদ পড়লে HopeChat ও Hopenity দুটোই হারাবেন।', `ভুল হয়েছে মনে হলে অ্যাকাউন্টের ইমেইল থেকে লিখুন: ${mail('support')}।`)],
      ['এখনই বিপদে?', P('আগে পুলিশকে জানান। বাংলাদেশে ৯৯৯ নম্বরে ফোন করুন।')],
    ]],
};

const CHILD = {
  en: ['Child safety', 'HopeChat’s standards against child sexual abuse and exploitation, and how to report it.', 'We have zero tolerance for child sexual abuse and exploitation, in any form.', null,
    [
      ['If a child is in danger now', P(`Call the police first. In Bangladesh, dial 999, or the child helpline 1098. Then write to ${mail('child')}.`)],
      ['What is forbidden', ul('Child sexual abuse material of any kind: photos, video, text, drawings or images made by AI.', 'Grooming: gaining a child’s trust to abuse them.', 'Asking a child for sexual content, contact or a meeting.', 'Blackmailing a child with images, or trafficking a child.', 'Sharing or linking to any of this, or making it sound acceptable.')],
      ['How to report', '<ol><li>In a chat, press and hold the message and tap Report. Or open the chat’s options and report the person.</li><li>Pick the reason that fits, then block the person.</li><li>' + `Or write to ${mail('child')} with the username and what happened.</li></ol>` + P('Please don’t send or forward the images themselves, even as proof.')],
      ['What we do', ul('We put these reports first.', 'We remove the content and permanently close the account.', 'We report confirmed cases to the police and to the National Center for Missing & Exploited Children (NCMEC), as the law requires.', 'We may use automatic tools to find abuse in stories, profile photos and other public content. We can’t look inside end-to-end encrypted chats, so your reports matter.')],
      ['For parents', P(`HopeChat is for people aged 13 and over. If a younger child has an account, write to ${mail('child')} and we’ll remove it. In the app, Message requests keep strangers out of a teenager’s chats; show them how to block and report.`)],
      ['Our child safety contact', P(`Authorities, app stores and child protection groups can reach the person responsible at ${mail('child')}.`)],
    ]],
  bn: ['শিশু সুরক্ষা', 'শিশুর যৌন নির্যাতন ও শোষণের বিরুদ্ধে HopeChat-এর নিয়ম, আর কীভাবে জানাবেন।', 'শিশুর ওপর যৌন নির্যাতন ও শোষণ কোনোভাবেই সহ্য করা হয় না।', null,
    [
      ['কোনো শিশু এখনই বিপদে থাকলে', P(`আগে পুলিশকে জানান। বাংলাদেশে ৯৯৯, অথবা শিশু সহায়তা ১০৯৮ নম্বরে ফোন করুন। তারপর লিখুন: ${mail('child')}।`)],
      ['যা নিষিদ্ধ', ul('শিশুর যৌন নির্যাতনের যেকোনো কনটেন্ট: ছবি, ভিডিও, লেখা, আঁকা বা এআই দিয়ে বানানো।', 'গ্রুমিং: নির্যাতনের উদ্দেশ্যে শিশুর বিশ্বাস অর্জন।', 'শিশুর কাছে যৌন কনটেন্ট, যোগাযোগ বা দেখা চাওয়া।', 'ছবি দিয়ে শিশুকে ব্ল্যাকমেইল, বা পাচার।', 'এসব শেয়ার করা, লিংক দেওয়া বা স্বাভাবিক বলে দেখানো।')],
      ['কীভাবে জানাবেন', '<ol><li>চ্যাটে মেসেজ চেপে ধরে “রিপোর্ট” চাপুন। অথবা চ্যাটের অপশন থেকে মানুষটিকে রিপোর্ট করুন।</li><li>সঠিক কারণ বেছে নিন, তারপর ব্লক করুন।</li><li>' + `কিংবা ইউজারনেম ও ঘটনা জানিয়ে লিখুন: ${mail('child')}।</li></ol>` + P('প্রমাণ হিসেবেও ছবিগুলো পাঠাবেন বা ফরোয়ার্ড করবেন না।')],
      ['আমরা যা করি', ul('এই রিপোর্টগুলো সবার আগে দেখি।', 'কনটেন্ট সরিয়ে অ্যাকাউন্ট চিরতরে বন্ধ করি।', 'নিশ্চিত ঘটনা আইন অনুযায়ী পুলিশ ও NCMEC-কে জানাই।', 'স্টোরি, প্রোফাইল ছবি ও প্রকাশ্য কনটেন্টে নির্যাতন খুঁজতে স্বয়ংক্রিয় টুল ব্যবহার করতে পারি। এন্ড-টু-এন্ড এনক্রিপ্টেড চ্যাটের ভেতর আমরা দেখতে পারি না, তাই আপনার রিপোর্ট খুব জরুরি।')],
      ['অভিভাবকদের জন্য', P(`HopeChat ১৩ বছর ও তার বেশি বয়সীদের জন্য। এর কম বয়সী কারও অ্যাকাউন্ট থাকলে লিখুন: ${mail('child')}, আমরা সরিয়ে দেব। অ্যাপের “মেসেজ রিকোয়েস্ট” অচেনা মানুষকে দূরে রাখে; ব্লক ও রিপোর্ট করা শিখিয়ে দিন।`)],
      ['যোগাযোগের ঠিকানা', P(`কর্তৃপক্ষ, অ্যাপ স্টোর ও শিশু সুরক্ষা সংগঠন দায়িত্বপ্রাপ্ত ব্যক্তির সঙ্গে যোগাযোগ করতে পারেন: ${mail('child')}।`)],
    ]],
};

const FORM = {
  en: { wait: 'Sending…', done: 'Sent. We’ll reply by email.', fail: k => `That didn’t go through, and we haven’t received it. Please email ${mail(k)} instead.`, name: 'Your name', email: 'Your email', topic: 'What is it about?', topics: ['Sign-in problem', 'Messages or calls', 'Booking or payment', 'Privacy or my data', 'Report a person', 'Something else'], message: 'Tell us what happened', send: 'Send',
    id: 'Email or phone number on your account', reason: 'Why are you leaving?', opt: 'Optional', check: 'I understand that this deletes the account I use for HopeChat, Hopenity and Hoppi.', del: 'Request deletion', delDone: 'Request sent. We’ll contact you on your account’s email or phone to confirm it’s you.', bad: 'Enter the full email address or phone number on your account.' },
  bn: { wait: 'পাঠানো হচ্ছে…', done: 'পাঠানো হয়েছে। ইমেইলে উত্তর দেব।', fail: k => `পাঠানো যায়নি, আমরা কিছু পাইনি। অনুগ্রহ করে ইমেইল করুন: ${mail(k)}।`, name: 'আপনার নাম', email: 'আপনার ইমেইল', topic: 'কী বিষয়ে?', topics: ['লগইনে সমস্যা', 'মেসেজ বা কল', 'বুকিং বা পেমেন্ট', 'গোপনীয়তা বা আমার তথ্য', 'কাউকে রিপোর্ট', 'অন্য কিছু'], message: 'কী হয়েছে, লিখুন', send: 'পাঠান',
    id: 'অ্যাকাউন্টের ইমেইল বা ফোন নম্বর', reason: 'কেন চলে যাচ্ছেন?', opt: 'না লিখলেও চলবে', check: 'আমি বুঝেছি, এতে HopeChat, Hopenity ও Hoppi-র এই অ্যাকাউন্ট মুছে যাবে।', del: 'মোছার অনুরোধ পাঠান', delDone: 'অনুরোধ পাঠানো হয়েছে। আপনি নিজেই কি না, নিশ্চিত হতে অ্যাকাউন্টের ইমেইল বা ফোনে যোগাযোগ করব।', bad: 'অ্যাকাউন্টের পুরো ইমেইল বা ফোন নম্বর দিন।' },
};
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const formTag = (f, kind, k, done) => `<form class="ask" data-kind="${kind}" data-wait="${f.wait}" data-done="${done}" data-bad="${f.bad}" data-fail="${esc(f.fail(k))}">`;
const askForm = l => { const f = FORM[l]; return `${formTag(f, 'privacy-contact', 'support', f.done)}
<label>${f.name}<input name="name" autocomplete="name" maxlength="80" required></label>
<label>${f.email}<input name="email" type="email" autocomplete="email" maxlength="120" required></label>
<label>${f.topic}<select name="topic">${f.topics.map((t, i) => `<option value="${FORM.en.topics[i]}">${t}</option>`).join('')}</select></label>
<label>${f.message}<textarea name="message" minlength="10" maxlength="3000" required></textarea></label>
<p class="status" role="status"></p><button class="btn">${f.send}</button></form>`; };
const delForm = l => { const f = FORM[l]; return `${formTag(f, 'delete-account', 'privacy', f.delDone)}
<label>${f.id}<input name="identifier" autocomplete="username" maxlength="120" required></label>
<label>${f.reason} <small>${f.opt}</small><textarea name="reason" maxlength="1000"></textarea></label>
<label class="check"><input type="checkbox" required><span>${f.check}</span></label>
<p class="status" role="status"></p><button class="btn">${f.del}</button></form>`; };

const SUPPORT = {
  en: ['Help', 'Fix common HopeChat problems, or write to us.', 'Most problems have a quick answer. If yours isn’t here, write to us below.', null, [
    ['Signing in', '', [['How do I sign in?', 'Use your Hopenity account. If the Hopenity app is on your phone and you’re signed in there, HopeChat offers to continue as you. Otherwise, use your Hopenity email or phone and password.'], ['I forgot my password', 'HopeChat has no password of its own. In the Hopenity app, tap “Forgot password?” on the sign-in screen, make a new one, then sign in to HopeChat with it.']]],
    ['Chats', '', [['I got a new phone. Where are my messages?', 'If you set up Message backup on the old phone, sign in on the new one and enter your backup password or code. Without it, older encrypted messages can’t be opened, and we can’t open them for you.'], ['A message says it can’t be opened', 'Update HopeChat on both phones, then ask the person to send it again.'], ['I forgot a chat lock passcode', 'Tap “Forgot passcode?” and confirm with your Hopenity email or phone and password. The lock comes off and your messages stay.']]],
    ['Calls and notifications', '', [['My phone doesn’t ring', 'Allow notifications for HopeChat in your phone’s settings. On Xiaomi, Oppo, Vivo and Samsung phones, also turn off battery saving for HopeChat.'], ['The other person can’t hear me', 'Check that HopeChat may use the microphone in your phone’s settings, then hang up and call again.']]],
    ['Bookings', '', [['My paid call didn’t happen', 'Write to us below with the date of the booking and the person’s name. Never send card numbers or passwords.']]],
    ['Write to us', l => askForm(l)],
    ['Other addresses', ul(`Help: ${mail('support')}`, `Privacy and your data: ${mail('privacy')}`, `Child safety: ${mail('child')}`, `Legal: ${mail('legal')}`)],
  ]],
  bn: ['সাহায্য', 'HopeChat-এর সাধারণ সমস্যার সমাধান, বা আমাদের লিখুন।', 'বেশির ভাগ সমস্যার সহজ উত্তর আছে। এখানে না পেলে নিচে আমাদের লিখুন।', null, [
    ['লগইন', '', [['কীভাবে লগইন করব?', 'আপনার Hopenity অ্যাকাউন্ট দিয়ে। ফোনে Hopenity অ্যাপে লগইন করা থাকলে HopeChat সেই নামেই চালিয়ে যেতে বলবে। না থাকলে Hopenity-র ইমেইল বা ফোন নম্বর আর পাসওয়ার্ড দিন।'], ['পাসওয়ার্ড ভুলে গেছি', 'HopeChat-এর আলাদা পাসওয়ার্ড নেই। Hopenity অ্যাপের লগইন স্ক্রিনে “Forgot password?” চেপে নতুন পাসওয়ার্ড দিন, তারপর সেটি দিয়ে HopeChat-এ ঢুকুন।']]],
    ['চ্যাট', '', [['নতুন ফোন নিয়েছি। মেসেজ কোথায়?', 'পুরোনো ফোনে “মেসেজ ব্যাকআপ” চালু করে থাকলে নতুন ফোনে লগইন করে ব্যাকআপ পাসওয়ার্ড বা কোড দিন। সেটি ছাড়া পুরোনো এনক্রিপ্টেড মেসেজ খোলা যায় না, আমরাও খুলে দিতে পারি না।'], ['মেসেজ খোলা যাচ্ছে না দেখাচ্ছে', 'দুই ফোনেই HopeChat আপডেট করুন, তারপর আবার পাঠাতে বলুন।'], ['চ্যাট লকের পাসকোড ভুলে গেছি', '“Forgot passcode?” চেপে Hopenity ইমেইল বা ফোন আর পাসওয়ার্ড দিন। লক খুলে যাবে, মেসেজ থাকবে।']]],
    ['কল ও নোটিফিকেশন', '', [['ফোন বাজে না', 'ফোনের সেটিংসে HopeChat-এর নোটিফিকেশন চালু করুন। Xiaomi, Oppo, Vivo ও Samsung ফোনে HopeChat-এর ব্যাটারি সেভিংও বন্ধ করুন।'], ['ওপাশ থেকে শুনতে পায় না', 'ফোনের সেটিংসে HopeChat-এর মাইক্রোফোনের অনুমতি আছে কি না দেখুন, তারপর কেটে আবার কল করুন।']]],
    ['বুকিং', '', [['টাকা দিয়েছি, কল হয়নি', 'বুকিংয়ের তারিখ আর মানুষটির নাম জানিয়ে নিচে লিখুন। কার্ড নম্বর বা পাসওয়ার্ড কখনো পাঠাবেন না।']]],
    ['আমাদের লিখুন', l => askForm(l)],
    ['অন্য ঠিকানা', ul(`সাহায্য: ${mail('support')}`, `গোপনীয়তা ও আপনার তথ্য: ${mail('privacy')}`, `শিশু সুরক্ষা: ${mail('child')}`, `আইনি: ${mail('legal')}`)],
  ]],
};

const DELETE = {
  en: ['Delete your account', 'Ask us to delete your HopeChat and Hopenity account and your data.', 'HopeChat, Hopenity and Hoppi use one account. Deleting it closes all three.', null, [
    ['What gets deleted', ul('Your profile, name and photo.', 'Your stories, Chithi and bookings.', 'Your chats on our servers. People you wrote to may still have the messages you sent them.', 'Your sign-in details.')],
    ['What we may keep', P('Payment and Hoppi order records, and records of serious abuse, for as long as the law or safety requires.')],
    ['How long it takes', P('First we confirm the account is yours. Then your profile is hidden and the account is scheduled for deletion after 45 days. Sign in during that time if you change your mind.')],
    ['Before you go', P('Save photos or files you want to keep. Only want a break? Sign out in HopeChat’s settings instead, and your account stays.')],
    ['Send the request', l => delForm(l) + P(`Prefer email? Write to ${mail('privacy')} from the address on your account.`)],
  ]],
  bn: ['অ্যাকাউন্ট মুছুন', 'HopeChat ও Hopenity অ্যাকাউন্ট এবং আপনার তথ্য মোছার অনুরোধ করুন।', 'HopeChat, Hopenity ও Hoppi একই অ্যাকাউন্টে চলে। মুছলে তিনটিই বন্ধ হয়।', null, [
    ['যা মুছে যাবে', ul('আপনার প্রোফাইল, নাম ও ছবি।', 'আপনার স্টোরি, চিঠি ও বুকিং।', 'আমাদের সার্ভারে থাকা চ্যাট। যাদের লিখেছেন, তাদের কাছে আপনার মেসেজ থাকতে পারে।', 'আপনার লগইন তথ্য।')],
    ['যা রাখতে হতে পারে', P('আইন বা নিরাপত্তার দরকারে পেমেন্ট ও Hoppi অর্ডারের তথ্য এবং গুরুতর হয়রানির রেকর্ড, যতদিন প্রয়োজন।')],
    ['কতদিন লাগে', P('আগে নিশ্চিত হই অ্যাকাউন্টটি আপনার। তারপর প্রোফাইল আড়ালে যায়, আর ৪৫ দিন পর মোছার জন্য নির্ধারিত হয়। মন বদলালে এর মধ্যে লগইন করুন।')],
    ['যাওয়ার আগে', P('যে ছবি বা ফাইল রাখতে চান, সেভ করে নিন। শুধু বিরতি চাইলে HopeChat-এর সেটিংস থেকে লগআউট করুন, অ্যাকাউন্ট থেকে যাবে।')],
    ['অনুরোধ পাঠান', l => delForm(l) + P(`ইমেইল করতে চাইলে অ্যাকাউন্টের ঠিকানা থেকে লিখুন: ${mail('privacy')}।`)],
  ]],
};

const GET = { en: ['Get HopeChat', 'Download HopeChat for your phone.', 'Get HopeChat on your phone.'], bn: ['HopeChat নিন', 'আপনার ফোনে HopeChat ডাউনলোড করুন।', 'আপনার ফোনে HopeChat নিন।'] };
const DATED = new Set(['privacy-policy', 'terms', 'community-guidelines', 'child-safety']);
const ALL = { 'privacy-policy': PRIVACY, terms: TERMS, 'community-guidelines': RULES, 'child-safety': CHILD, support: SUPPORT, 'request-delete-account': DELETE };
export const DOC_PATHS = [...Object.keys(ALL), 'download'];

export function docs(lang) {
  const out = Object.entries(ALL).map(([p, src]) => {
    const [title, desc, intro, short, sections] = src[lang];
    const body = `<article><h1>${title}</h1><p class="intro">${intro}</p>
${DATED.has(p) ? `<p class="date">${lang === 'bn' ? 'হালনাগাদ' : 'Updated'} ${UPDATED[lang]}</p>` : ''}
${short ? `<div class="short">${ul(...short)}</div>` : ''}
${p === 'privacy-policy' ? `<ul class="toc">${sections.map(([h], i) => `<li><a href="#s${i + 1}">${h}</a></li>`).join('')}</ul>` : ''}
${sections.map(([h, b, qs], i) => `<section><h2 id="s${i + 1}">${h}</h2>${typeof b === 'function' ? b(lang) : b}${(qs || []).map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`).join('\n')}</article>`;
    return [p, page({ lang, p, title: `${title} · HopeChat`, desc, cls: 'doc', body })];
  });
  const [t, d, h] = GET[lang];
  out.push(['download', page({ lang, p: 'download', title: `${t} · HopeChat`, desc: d, cls: 'doc', body: `<article class="pass">${hope}<h1>${h}</h1>${stores(lang)}</article>` }).replace('<body ', '<body data-go="1" ')]);
  return out;
}

/** Pages that exist once, in both languages. */
export function solo() {
  const invite = page({ lang: 'en', p: 'group/join', title: 'You’re invited to a group on HopeChat', desc: 'Open this invitation in HopeChat to join the group.', cls: 'doc', noindex: true, solo: true, body: `<article class="pass">${hope}
<h1>You’re invited to a group</h1><p lang="bn">আপনাকে একটি গ্রুপে ডাকা হয়েছে</p>
<p hidden data-broken>This link isn’t complete. Ask for the invitation again.</p><p hidden data-broken lang="bn">লিংকটি পুরো নয়। আবার পাঠাতে বলুন।</p>
<a class="btn" data-join href="/download/">Open in HopeChat</a>
<div><p>Don’t have HopeChat yet? Install it, then open this link again.</p><p lang="bn">HopeChat নেই? ইনস্টল করে লিংকটি আবার খুলুন।</p></div>${stores('en').replace('class="btn"', 'class="btn small"')}</article>` });
  const lost = page({ lang: 'en', title: 'Page not found · HopeChat', desc: 'This page doesn’t exist.', cls: 'doc', noindex: true, solo: true, body: `<article class="pass">${hope}<h1>This page doesn’t exist</h1><p lang="bn">এই পেজটি নেই</p><a class="btn" href="/">Go to the home page</a></article>` });
  return [['group/join/index.html', invite], ['404.html', lost]];
}
