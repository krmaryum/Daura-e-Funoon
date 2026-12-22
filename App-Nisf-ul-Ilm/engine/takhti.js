/*!
 * Nisf-ul-Ilm (نصف العلم) — Meeraas Aasan
 * © 2026 Muhammad Khalid Khan (محمد خالد خان). All rights reserved.
 * Asatiza-e-kiram (ijazat ke saath): Maulana Muhammad Zuhair Rohani Bazi · Maulana Dr. Abid Jamshed (hafizahumallah ta’ala)
 * Is code ki naqal, tabdeeli, ya kisi aur naam se chalana bagair likhit ijazat mana hai. Dekhein: App-Nisf-ul-Ilm/LICENSE.md
 * Copying, modifying or republishing this code without written permission is not allowed. See App-Nisf-ul-Ilm/LICENSE.md
 */
/* Nisf-ul-Ilm — Takhti (ustad sahib ke andaaz ka rough work) + aasaan qadam
 * build(r, heirs, lang, tarka) → { ok, svg, steps[], F, rows } ;  r = MeeraasEngine.solve(heirs)
 * Zer-e-nigrani: Maulana Muhammad Zuhair Rohani Bazi (hafizahullah ta’ala) · Tayyar karda: Muhammad Khalid Khan
 */
(function (root) {
  const E = (typeof module !== 'undefined' && module.exports) ? require('./engine.js') : root.MeeraasEngine;
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const lcm = (a, b) => a / gcd(a, b) * b;
  const RTL = l => l === 'ur' || l === 'ar';
  const isZ = f => !f || f.n === 0;
  const val = f => f.n / f.d;

  // Takhti / qadam mein aasaan naam (qausain wala hissa)
  // Ustad sahib (18 Dec): «3 × اخیافی بہن» nahi — «3 اخیافی بہنیں» (sirf faasla, jama ka lafz)
  const PLURAL = {
    zauja: { ur: 'بیویاں', ro: 'biwiyan', ar: 'زوجات', en: "wives" },
    ibn: { ur: 'بیٹے', ro: 'bete', ar: 'أبناء', en: "sons" },
    bint: { ur: 'بیٹیاں', ro: 'betiyan', ar: 'بنات', en: "daughters" },
    ibn_ibn: { ur: 'پوتے', ro: 'pote', ar: 'أبناء الابن', en: "son's sons" },
    bint_ibn: { ur: 'پوتیاں', ro: 'potiyan', ar: 'بنات الابن', en: "son's daughters" },
    ibn_ibn_ibn: { ur: 'پڑپوتے', ro: 'parpote', ar: 'أبناء ابن الابن', en: "son's son's sons" },
    akh: { ur: 'حقیقی بھائی', ro: 'haqiqi bhai', ar: 'إخوة أشقاء', en: "full brothers" },
    ukht: { ur: 'حقیقی بہنیں', ro: 'haqiqi behnein', ar: 'أخوات شقيقات', en: "full sisters" },
    akh_ab: { ur: 'علاتی بھائی', ro: 'allati bhai', ar: 'إخوة لأب', en: "paternal half-brothers" },
    ukht_ab: { ur: 'علاتی بہنیں', ro: 'allati behnein', ar: 'أخوات لأب', en: "paternal half-sisters" },
    ibn_akh: { ur: 'حقیقی بھتیجے', ro: 'haqiqi bhateeje', ar: 'أبناء الأخ الشقيق', en: "full brother's sons" },
    ibn_akh_ab: { ur: 'علاتی بھتیجے', ro: 'allati bhateeje', ar: 'أبناء الأخ لأب', en: "half-brother's sons" },
    ibn_ibn_akh: { ur: 'حقیقی بھائی کے پوتے', ro: 'haqiqi bhai ke pote', ar: 'أبناء ابن الأخ الشقيق', en: "full brother's grandsons" },
    ibn_ibn_akh_ab: { ur: 'علاتی بھائی کے پوتے', ro: 'allati bhai ke pote', ar: 'أبناء ابن الأخ لأب', en: "half-brother's grandsons" },
    amm: { ur: 'حقیقی چچا', ro: 'haqiqi chacha', ar: 'أعمام أشقاء', en: "full paternal uncles" },
    amm_ab: { ur: 'علاتی چچا', ro: 'allati chacha', ar: 'أعمام لأب', en: "paternal half-uncles" },
    ibn_amm: { ur: 'حقیقی چچا زاد بھائی', ro: 'haqiqi chacha zad bhai', ar: 'أبناء العم الشقيق', en: "full uncle's sons" },
    ibn_amm_ab: { ur: 'علاتی چچا زاد بھائی', ro: 'allati chacha zad bhai', ar: 'أبناء العم لأب', en: "half-uncle's sons" },
    ibn_ibn_amm: { ur: 'حقیقی چچا کے پوتے', ro: 'haqiqi chacha ke pote', ar: 'أبناء ابن العم الشقيق', en: "full uncle's grandsons" },
    ibn_ibn_amm_ab: { ur: 'علاتی چچا کے پوتے', ro: 'allati chacha ke pote', ar: 'أبناء ابن العم لأب', en: "half-uncle's grandsons" },
    bint_akh: { ur: 'بھتیجیاں', ro: 'bhateejiyan', ar: 'بنات الأخ', en: "brother's daughters" },
    amma: { ur: 'پھوپھیاں', ro: 'phuphiyan', ar: 'عمات', en: "paternal aunts" },
    bint_ukht: { ur: 'بھانجیاں', ro: 'bhanjiyan', ar: 'بنات الأخت', en: "sister's daughters" },
    akh_umm: { ur: 'اخیافی بھائی', ro: 'akhyafi bhai', ar: 'إخوة لأم', en: "maternal brothers" },
    ukht_umm: { ur: 'اخیافی بہنیں', ro: 'akhyafi behnein', ar: 'أخوات لأم', en: "maternal sisters" }
  };
  // Urdu jawab: «کو / میں» se pehle jama ki muhavaraati shakal (2 حقیقی بھائیوں کو)
  const OBL_UR = { zauja: 'بیویوں', ibn: 'بیٹوں', bint: 'بیٹیوں', ibn_ibn: 'پوتوں', bint_ibn: 'پوتیوں', ibn_ibn_ibn: 'پڑپوتوں', akh: 'حقیقی بھائیوں', ukht: 'حقیقی بہنوں', akh_ab: 'علاتی بھائیوں', ukht_ab: 'علاتی بہنوں', ibn_akh: 'حقیقی بھتیجوں', ibn_akh_ab: 'علاتی بھتیجوں', ibn_ibn_akh: 'حقیقی بھائی کے پوتوں', ibn_ibn_akh_ab: 'علاتی بھائی کے پوتوں', amm: 'حقیقی چچاؤں', amm_ab: 'علاتی چچاؤں', ibn_amm: 'حقیقی چچا زاد بھائیوں', ibn_amm_ab: 'علاتی چچا زاد بھائیوں', ibn_ibn_amm: 'حقیقی چچا کے پوتوں', ibn_ibn_amm_ab: 'علاتی چچا کے پوتوں', bint_ukht: 'بھانجیوں', bint_akh: 'بھتیجیوں', amma: 'پھوپھیوں', akh_umm: 'اخیافی بھائیوں', ukht_umm: 'اخیافی بہنوں', jadda_ab: 'دادیوں' };
  function shortName(k, lang) {
    const s = E.HEIRS[k][lang];
    if (lang === 'ar' || lang === 'en') return s;
    const m = s.match(/\(([^)]+)\)/);
    if (!m) return s;
    return lang === 'ro' ? m[1].charAt(0).toUpperCase() + m[1].slice(1) : m[1];
  }

  const FN = {
    '1/2': { ro: 'Nisf', ur: 'نصف', en: 'half', ar: 'النصف' },
    '1/4': { ro: "Rub'", ur: 'ربع', en: 'quarter', ar: 'الربع' },
    '1/8': { ro: 'Sumun', ur: 'ثمن', en: 'eighth', ar: 'الثمن' },
    '2/3': { ro: 'Sulusan', ur: 'ثلثان', en: 'two-thirds', ar: 'الثلثان' },
    '1/3': { ro: 'Sulus', ur: 'ثلث', en: 'third', ar: 'الثلث' },
    '1/6': { ro: 'Suddus', ur: 'سدس', en: 'sixth', ar: 'السدس' }
  };
  // «میــت» ka lamba khat — Sirajee Tamaam Sawalaat (kitab) se, 536 × 20
  const MAYYIT_D = 'M 509.79 7.27 C 509.73 7.61 509.66 7.93 509.57 8.25 C 509.59 8.32 509.59 8.40 509.57 8.49 C 509.55 8.63 509.47 8.77 509.37 8.91 C 509.06 9.81 508.63 10.65 508.09 11.40 C 509.49 11.43 511.26 11.57 512.64 11.27 C 514.28 10.92 515.73 10.30 517.07 9.47 C 517.62 9.10 518.13 8.67 518.56 8.14 C 519.00 7.61 519.45 7.22 520.03 6.91 C 521.04 6.39 521.94 6.61 522.79 7.63 C 523.24 8.24 523.68 8.42 524.06 8.16 C 524.46 7.85 524.80 7.54 525.11 7.17 C 525.89 6.33 526.71 5.49 527.49 4.64 C 528.27 3.80 529.26 3.13 530.39 2.69 C 530.75 2.28 531.11 1.88 531.43 1.47 C 531.75 1.05 532.11 0.65 532.52 0.25 C 532.70 0.05 532.95 -0.04 533.18 0.00 C 533.41 0.04 533.67 0.19 533.94 0.48 C 534.38 0.94 534.81 1.41 535.19 1.91 C 535.52 2.40 535.79 2.97 535.90 3.61 C 535.98 3.96 535.95 4.33 535.89 4.65 C 535.84 4.93 535.74 5.19 535.60 5.45 C 535.25 6.00 534.92 6.50 534.54 7.00 C 534.10 7.53 533.65 7.92 533.20 8.26 C 532.76 8.60 532.29 8.56 531.75 8.17 C 531.02 7.75 530.37 7.48 529.69 7.30 C 529.01 7.12 528.18 7.24 527.30 7.60 C 526.62 7.94 525.90 8.47 525.16 9.13 C 524.41 9.79 523.70 10.32 523.00 10.71 C 521.85 11.29 520.88 11.15 520.11 10.20 C 519.75 9.84 519.43 9.78 519.05 10.04 C 518.68 10.25 518.40 10.48 518.12 10.67 C 517.23 11.35 516.33 12.08 515.38 12.84 C 514.42 13.61 513.39 14.03 512.34 14.11 L 512.34 14.11 C 511.47 14.18 510.58 14.10 509.73 13.84 C 508.96 13.57 507.74 13.01 506.89 12.76 C 506.43 13.18 505.93 13.58 505.37 13.94 C 502.90 15.52 500.38 16.64 497.87 17.29 C 492.32 18.74 486.54 19.62 480.53 19.95 C 474.52 20.23 27.82 20.32 22.36 20.27 C 18.96 20.27 15.66 20.13 12.44 19.85 C 9.23 19.57 6.29 19.11 3.68 18.41 C 1.02 17.71 -0.23 16.03 0.00 13.33 C 0.19 12.07 0.51 11.47 1.02 11.61 C 1.49 11.70 2.38 11.89 3.63 12.17 C 8.39 13.33 13.23 14.03 18.12 14.36 C 23.02 14.68 468.93 14.82 473.78 14.87 C 478.72 14.92 483.70 14.73 488.78 14.31 C 493.86 13.89 498.70 12.91 503.32 11.47 C 504.57 11.09 505.69 10.58 506.72 9.98 C 507.74 9.32 508.58 8.39 509.23 7.18 C 509.42 6.81 509.56 6.67 509.70 6.76 C 509.84 6.81 509.84 6.99 509.79 7.27 Z';
  const W = {
    mhKal:    { ro: 'Mahroom (kaladum)', ur: 'محروم (کالعدم)', en: 'excluded (as if absent)', ar: 'محروم (كالمعدوم)' },
    mhM:      { ro: 'Mahroom', ur: 'محروم', en: 'excluded', ar: 'محروم' },
    sMhK:     { ro: ' {x}: mahroom (kafir ya mooris ka qatil) — kaladum shumar huay.', ur: ' {x}: محروم (کافر یا مورث کا قاتل) — کالعدم شمار ہوئے۔', en: ' {x}: excluded (non-Muslim or killer) — treated as absent.', ar: ' {x}: محروم (كافر أو قاتل المورث) — عُدّ كالمعدوم.' },
    sMhM:     { ro: ' {x}: mahroom — hissa nahi mila, magar Ibn Mas\'ud (RA) ke nazdeek doosron ka hissa kam kiya.', ur: ' {x}: محروم — حصہ نہیں ملا، مگر ابن مسعودؓ کے نزدیک دوسروں کا حصہ کم کیا۔', en: ' {x}: excluded — no share, but per Ibn Mas\'ud it reduces others\' shares.', ar: ' {x}: محروم — لا نصيب له، لكنه عند ابن مسعود يحجب غيره حجب نقصان.' },
    blocked:  { ro: 'Mahjoob', ur: 'محجوب', en: 'excluded', ar: 'محجوب' },
    arham:    { ro: 'Zawil arham', ur: 'ذوی الارحام', en: 'distant kindred', ar: 'ذوو الأرحام' },
    asaba:    { ro: 'Asaba', ur: 'عصبہ', en: 'residuary', ar: 'عصبة' },
    bilghair: { ro: 'Asaba bil-ghair', ur: 'عصبہ بالغیر', en: 'residuary (with brother)', ar: 'عصبة بالغير' },
    maalghair:{ ro: "Asaba ma'al-ghair", ur: 'عصبہ مع الغیر', en: 'residuary (with daughter)', ar: 'عصبة مع الغير' },
    plusAsaba:{ ro: ' + Asaba', ur: ' + عصبہ', en: ' + residue', ar: ' + عصبة' },
    farzTaseeb: { ro: "Farz ma'a ta'seeb", ur: 'فرض مع تعصیب', en: 'Share with residue', ar: 'فرض مع تعصيب' },
    fsAsaba:  { ro: '(suddus + asaba)', ur: '(سدس اور عصبہ)', en: '(1/6 + residue)', ar: '(السدس والتعصيب)' },
    mayyit:   { ro: 'Mayyit', ur: 'میت', en: 'Deceased', ar: 'الميت' },
    zarbNote: { ro: 'Asl masla {a} · kasr se bachne ke liye {k} se zarb → {F} (tafseel «aasaan qadam» mein)', ur: 'اصل مسئلہ {a} · کسر سے بچنے کے لیے {k} سے ضرب ← {F} (تفصیل «آسان قدم» میں)', en: 'Base {a} · multiplied by {k} to avoid fractions → {F} (details in the easy steps)', ar: 'أصل المسألة {a} · تُضرب في {k} لتجنب الكسر ← {F}' },
    plusRadd: { ro: ' + Radd', ur: ' + رد', en: ' + radd', ar: ' + رد' },
    plusBaqi: { ro: ' + Baqi', ur: ' + باقی', en: ' + rest', ar: ' + الباقي' },
    radd:     { ro: 'radd', ur: 'رد', en: 'radd', ar: 'رد' },
    // Ustad sahib (18 Dec): takhti ke andar neeche ek satar ka khulasa
    sAwl:     { ro: 'Asl masla {a} se bana, magar hisson ka majmoo\'a {b} ho gaya, is liye awl hua aur masla {b} se hal kiya gaya.', ur: 'اصل مسئلہ {a} سے بنا، مگر حصوں کا مجموعہ {b} ہو گیا، اس لیے عول ہوا اور مسئلہ {b} سے حل کیا گیا۔', en: 'The base was {a}, but the shares added up to {b}, so ʿawl applied and the problem was solved from {b}.', ar: 'أصل المسألة {a}، ومجموع السهام {b}، فعالت المسألة إلى {b}.' },
    sRadd:    { ro: 'Masla {a} se bana; ashab-ul-furooz ke hisson ka majmoo\'a {s} raha aur koi asaba nahi, is liye baqi maal unhi par un ke hisson ke tanasub se radd kiya gaya aur masla {s} se hal hua.', ur: 'مسئلہ {a} سے بنا؛ اصحابِ فروض کے حصوں کا مجموعہ {s} رہا اور کوئی عصبہ نہیں، اس لیے باقی مال انہی پر ان کے حصوں کے تناسب سے رد کیا گیا اور مسئلہ {s} سے حل ہوا۔', en: 'The base was {a}; the sharers\' shares came to {s} and there is no residuary, so the rest was returned (radd) to them in proportion and the problem was solved from {s}.', ar: 'أصل المسألة {a}، ومجموع السهام {s} ولا عصبة، فرُدّ الباقي على أصحاب الفروض بنسبة سهامهم، وصحّت من {s}.' },
    sRaddSp:  { ro: 'Miyan/biwi par radd nahi hota; un ka hissa dene ke baad baqi maal doosre ashab-ul-furooz par radd kiya gaya aur masla {F} se hal hua.', ur: 'میاں/بیوی پر رد نہیں ہوتا؛ ان کا حصہ دینے کے بعد باقی مال دوسرے اصحابِ فروض پر رد کیا گیا اور مسئلہ {F} سے حل ہوا۔', en: 'There is no radd to a spouse; after the spouse\'s share, the rest was returned to the other sharers and the problem was solved from {F}.', ar: 'لا يُرد على أحد الزوجين؛ فبعد نصيبه رُدّ الباقي على بقية أصحاب الفروض، وصحّت من {F}.' },
    sRadd1:   { ro: 'Sirf ek hi qism ke waris ({h}) hain aur koi asaba nahi, is liye radd mein masla un ki tadaad {n} se hal hua aur sara maal un mein barabar taqseem hua.', ur: 'صرف ایک ہی قسم کے وارث ({h}) ہیں اور کوئی عصبہ نہیں، اس لیے رد میں مسئلہ ان کی تعداد {n} سے حل ہوا اور سارا مال ان میں برابر تقسیم ہوا۔', en: 'There is only one class of heirs ({h}) and no residuary, so with radd the problem is solved from their number, {n}, and the whole estate is shared equally.', ar: 'الورثة صنف واحد ({h}) ولا عصبة، فبالرد تصح المسألة من عدد رؤوسهم {n}، ويُقسم المال بينهم بالسوية.' },
    sZarb2:   { ro: 'Phir kasr se bachne ke liye {a} ko {k} se zarb di gayi aur masla {F} se hal hua.', ur: 'پھر کسر سے بچنے کے لیے {a} کو {k} سے ضرب دی گئی اور مسئلہ {F} سے حل ہوا۔', en: 'Then {a} was multiplied by {k} to avoid fractions, and the problem was solved from {F}.', ar: 'ثم ضُربت {a} في {k} لتصحيح الكسر، فصحّت من {F}.' },
    sZarb:    { ro: 'Asl masla {a} se bana; kasr se bachne ke liye {k} se zarb di gayi aur masla {F} se hal hua.', ur: 'اصل مسئلہ {a} سے بنا؛ کسر سے بچنے کے لیے {k} سے ضرب دی گئی اور مسئلہ {F} سے حل ہوا۔', en: 'The base was {a}; it was multiplied by {k} to avoid fractions, and the problem was solved from {F}.', ar: 'أصل المسألة {a}، وضُربت في {k} لتصحيح الكسر، فصحّت من {F}.' },
    sTas:     { ro: 'Asl masla {a} se bana aur tasheeh ke baad {F} se hal hua.', ur: 'اصل مسئلہ {a} سے بنا اور تصحیح کے بعد {F} سے حل ہوا۔', en: 'The base was {a}; after correction the problem was solved from {F}.', ar: 'أصل المسألة {a}، وصحّت من {F}.' },
    sAll1:    { ro: 'Mazkoora warison ki maujoodgi mein saara maal {h} ko milega.', ur: 'مذکورہ وارثوں کی موجودگی میں سارا مال {h} کو ملے گا۔', en: 'With these heirs, the whole estate goes to the {h}.', ar: 'في هذه الصورة يأخذ {h} المال كله.' },
    sAll1B:   { ro: 'Mazkoora warison ki maujoodgi mein saara maal {h} ko milega aur baqi tamam waris mahroom honge.', ur: 'مذکورہ وارثوں کی موجودگی میں سارا مال {h} کو ملے گا اور باقی تمام وارث محروم ہوں گے۔', en: 'With these heirs, the whole estate goes to the {h}, and all the other heirs are excluded.', ar: 'في هذه الصورة يأخذ {h} المال كله، ويُحجب بقية الورثة.' },
    sAllNB:   { ro: 'Saara maal {n} {h} mein barabar taqseem hoga aur baqi tamam waris mahroom honge.', ur: 'سارا مال {n} {h} میں برابر تقسیم ہوگا اور باقی تمام وارث محروم ہوں گے۔', en: 'The whole estate is divided equally among the {n} {h}, and all the other heirs are excluded.', ar: 'المال كله بين {n} {h} بالسوية، ويُحجب بقية الورثة.' },
    sAllN:    { ro: 'Saara maal {n} {h} mein barabar taqseem hoga.', ur: 'سارا مال {n} {h} میں برابر تقسیم ہوگا۔', en: 'The whole estate is divided equally among the {n} {h}.', ar: 'المال كله بين {n} {h} بالسوية.' },
    sAllMF:   { ro: 'Saara maal asabat ({h}) mein «lidh-dhakari mithlu hazzil unthayayn» ke mutabiq taqseem hoga — larke ko larki ka dugna.', ur: 'سارا مال عصبات ({h}) میں «لِلذَّكَرِ مِثْلُ حَظِّ الْأُنْثَيَيْنِ» کے مطابق تقسیم ہوگا — لڑکے کو لڑکی کا دُگنا۔', en: 'The whole estate goes to the residuaries ({h}), a male getting twice a female.', ar: 'المال كله للعصبة ({h}) للذكر مثل حظ الأنثيين.' },
    sRest:    { ro: 'Ashab-ul-furooz ko un ke hisse dene ke baad baqi {r} {hs} asaba ({h}) ko {mil}.', ur: 'اصحابِ فروض کو ان کے حصے دینے کے بعد باقی {r} {hs} عصبہ ({h}) کو {mil}۔', en: 'After the sharers get their shares, the remaining {r} parts go to the residuary ({h}).', ar: 'بعد أصحاب الفروض، الباقي {r} أسهم للعصبة ({h}).' },
    sBoth:    { ro: 'Mazkoora surat mein {h} ko muqarrara hissa bhi milega aur woh asaba bhi hai. Lihaza pehle {h} ko ba-taur-e-zawil furooz suddus yani {a} mila, aur phir zawil furooz se baqi bachne wala hissa {b} bhi {h} ko asaba hone ki wajah se mil gaya, to {h} ka kul hissa {t} ho gaya.', ur: 'مذکورہ صورت میں {h} کو مقررہ حصہ بھی ملے گا اور وہ عصبہ بھی ہے۔ لہٰذا پہلے {h} کو بطورِ ذوی الفروض سدس یعنی {a} ملا، اور پھر ذوی الفروض سے باقی بچنے والا حصہ {b} بھی {h} کو مل گیا عصبہ ہونے کی وجہ سے، تو {h} کا کُل حصہ {t} ہو گیا۔', en: 'Here {h} gets a fixed share and is also a residuary. So first {h} took one-sixth as a sharer, i.e. {a}; then the {b} left over by the sharers also went to {h} as residuary — so {h}’s total share became {t}.', ar: 'في هذه الصورة يأخذ {h} فرضًا مقدّرًا وهو عصبة أيضًا؛ فأخذ أولًا السدس فرضًا وهو {a}، ثم أخذ الباقي بعد أصحاب الفروض وهو {b} تعصيبًا، فصار مجموع نصيبه {t}.' },
    sExact:   { ro: 'Tamam hisse ashab-ul-furooz mein poore poore taqseem ho gaye, kuch baqi nahi bacha.', ur: 'تمام حصے اصحابِ فروض میں پورے پورے تقسیم ہو گئے، کچھ باقی نہیں بچا۔', en: 'All the parts were taken by the sharers exactly; nothing is left over.', ar: 'استغرقت الفروض التركة، فلم يبق شيء.' },
    sBlk:     { ro: ' {x} mahjoob hain.', ur: ' {x} محجوب ہیں۔', en: ' {x} excluded.', ar: ' {x} محجوب.' },
    sArh:     { ro: ' {x} zawil arham mein se hain, is liye hissa nahi.', ur: ' {x} ذوی الارحام میں سے ہیں، اس لیے حصہ نہیں۔', en: ' {x}: distant kindred, no share.', ar: ' {x} من ذوي الأرحام فلا شيء له.' },
    sBlkAll:  { ro: ' Baqi tamam waris mahroom honge.', ur: ' باقی تمام وارث محروم ہوں گے۔', en: ' All the other heirs are excluded.', ar: ' وبقية الورثة محجوبون.' },
    awl:      { ro: 'awl', ur: 'عول', en: 'ʿawl', ar: 'عول' },
    takhti:   { ro: "Soorat-e-mas'ala", ur: 'صورتِ مسئلہ', en: 'The problem (board)', ar: 'صورة المسألة' },
    easy:     { ro: 'Masla kaise hal kiya gaya — mukammal tafseel dekhiye', ur: 'مسئلہ کیسے حل کیا گیا — مکمل تفصیل دیکھیے', en: 'How the problem was solved — see the full details', ar: 'كيف حُلّت المسألة — التفصيل الكامل' },
    png:      { ro: '🖼️ Surat-e-masla ki JPG tasveer banaiye', ur: '🖼️ صورت مسئلہ کی jpg تصویر بنائیے', en: '🖼️ Make a JPG image of the case', ar: '🖼️ إنشاء صورة JPG للمسألة' },
    thKul:    { ro: 'Sulus-ul-kul', ur: 'ثلث الکل', en: 'third of the whole', ar: 'ثلث الكل' },
    thBaqi:   { ro: 'Sulus-e-baqi', ur: 'ثلثِ باقی', en: 'third of the rest', ar: 'ثلث الباقي' },
    together: { ro: '', ur: '', en: '', ar: '' },   // Ustad sahib (19 Dec): «(مل کر)» ki zaroorat nahi
    tas:      { ro: 'Tasheeh', ur: 'تصحیح', en: 'Corrected', ar: 'تصحيح' },
    akOne:    { ro: 'Ek hi {n} in sab mein taqseem kiya jayega', ur: 'ایک ہی {n} ان سب میں تقسیم کیا جائے گا', en: 'One {n} is shared among them all', ar: 'يُقسم {n} واحد بينهم جميعاً' },
    akOneEq:  { ro: 'Ek hi {n} in sab mein barabar taqseem kiya jayega', ur: 'ایک ہی {n} ان سب میں برابر تقسیم کیا جائے گا', en: 'One {n} is shared equally among them all', ar: 'يُقسم {n} واحد بينهم بالسوية' },
    jawab:    { ro: 'Jawab — fatwa ke andaaz mein masle ki mukammal tafseelat (mufti hazraat ke liye)', ur: 'جواب — فتویٰ کے انداز میں مسئلے کی مکمل تفصیلات (مفتی حضرات کے لیے)', en: 'Answer — full details in fatwa style (for muftis)', ar: 'الجواب — تفاصيل المسألة كاملة على طريقة الفتوى (للسادة المفتين)' },
    copyJ:    { ro: '📋 Jawab copy karein', ur: '📋 جواب کاپی کریں', en: '📋 Copy answer', ar: '📋 نسخ الجواب' },
    copied:   { ro: '✓ Copy ho gaya', ur: '✓ کاپی ہو گیا', en: '✓ Copied', ar: '✓ تم النسخ' },
    pctOn:    { ro: '٪ Warison ke hisse feesad mein dekhiye', ur: '٪ وارثوں کے حصے فیصد میں دیکھئے', en: '% Show the heirs’ shares in percent', ar: '٪ عرض أنصبة الورثة بالنسبة المئوية' },
    pctOff:   { ro: '٪ Feesad chhupaiye', ur: '٪ فیصد چھپائیے', en: '% Hide percentages', ar: '٪ إخفاء النسب' },
    prJ:      { ro: '🖨️ Jawab ki PDF banaiye', ur: '🖨️ جواب کی پی ڈی ایف بنائیے', en: '🖨️ Make a PDF of the answer', ar: '🖨️ إنشاء PDF للجواب' },
    prJA:     { ro: '🖨️ Jawab aur ahwal ki PDF banaiye', ur: '🖨️ جواب اور احوال کی پی ڈی ایف بنائیے', en: '🖨️ Make a PDF of the answer and the cases', ar: '🖨️ إنشاء PDF للجواب والأحوال' },
    prR:      { ro: '🖨️ Natije ki PDF banaiye', ur: '🖨️ نتیجے کی پی ڈی ایف بنائیے', en: '🖨️ Make a PDF of the result', ar: '🖨️ إنشاء PDF للنتيجة' },
    prJR:     { ro: '🖨️ Jawab aur natije ki PDF banaiye', ur: '🖨️ جواب اور نتیجے کی پی ڈی ایف بنائیے', en: '🖨️ Make a PDF of the answer and the result', ar: '🖨️ إنشاء PDF للجواب والنتيجة' },
    printT:   { ro: '🖨️ Surat-e-masla ki PDF banaiye', ur: '🖨️ صورت مسئلہ کی پی ڈی ایف بنائیے', en: '🖨️ Make a PDF of the case', ar: '🖨️ إنشاء PDF للمسألة' }
  };
  const S = {
    heirs:   { ro: 'Waris: {x}', ur: 'وارث: {x}', en: 'Heirs: {x}', ar: 'الورثة: {x}' },
    blockedA: { ro: '{h} ko kuch nahi milega (zawil arham) — {why}', ur: '{h} کو کچھ نہیں ملے گا (ذوی الارحام) — {why}', en: '{h} gets nothing (distant kindred) — {why}', ar: '{h} لا يرث (من ذوي الأرحام) — {why}' },
    mhStepK: { ro: '{h}: mahroom (kafir ya mooris ka qatil) — Ahnaf ke nazdeek kaladum, yani goya maujood hi nahi; na hissa mila, na kisi ka hissa kam kiya.', ur: '{h}: محروم (کافر یا مورث کا قاتل) — احناف کے نزدیک کالعدم، یعنی گویا موجود ہی نہیں؛ نہ حصہ ملا، نہ کسی کا حصہ کم کیا۔', en: '{h}: excluded (non-Muslim or killer) — for the Hanafis treated as absent: no share, and no effect on others.', ar: '{h}: محروم (كافر أو قاتل المورث) — عند الأحناف كالمعدوم: لا يرث ولا يحجب.' },
    mhStepM: { ro: '{h}: mahroom — use hissa nahi mila, lekin Hazrat Abdullah ibn Mas\'ud (RA) ke nazdeek is ne doosre warison ka hissa kam kiya (hajb-e-nuqsan).', ur: '{h}: محروم — اسے حصہ نہیں ملا، لیکن حضرت عبد اللہ بن مسعودؓ کے نزدیک اس نے دوسرے وارثوں کا حصہ کم کیا (حجبِ نقصان)۔', en: '{h}: excluded — no share, but per Ibn Mas\'ud (RA) it reduces the other heirs\' shares.', ar: '{h}: محروم — لا نصيب له، لكنه عند ابن مسعود رضي الله عنه يحجب غيره حجب نقصان.' },
    blocked: { ro: '{h} ko kuch nahi milega (mahjoob) — {why}', ur: '{h} کو کچھ نہیں ملے گا (محجوب) — {why}', en: '{h} gets nothing (excluded) — {why}', ar: '{h} لا يرث (محجوب) — {why}' },
    furz:    { ro: '{h} ka hissa: {n} ({f})', ur: '{h} کا حصہ: {n} ({f})', en: "{h}'s share: {n} ({f})", ar: 'نصيب {h}: {n} ({f})' },
    akh:     { ro: '{h}: {n} ({f}) — ek hi {n} in sab mein barabar taqseem hoga', ur: '{h}: {n} ({f}) — ایک ہی {n} ان سب میں برابر تقسیم ہوگا', en: '{h}: {n} ({f}) together — all equally', ar: '{h}: {n} ({f}) بالتساوي — الذكر كالأنثى' },
    both:    { ro: '{h}: Suddus (1/6) — aur jo bache woh bhi (asaba)', ur: '{h}: سدس (1/6) — اور جو بچے وہ بھی (عصبہ)', en: '{h}: one-sixth (1/6) — plus whatever is left (residue)', ar: '{h}: السدس فرضاً والباقي تعصيباً' },
    asaba:   { ro: '{h}: koi muqarrar hissa nahi — jo bache woh lega (asaba)', ur: '{h}: کوئی مقررہ حصہ نہیں — جو بچے وہ لے گا (عصبہ)', en: '{h}: no fixed share — takes what is left (residuary)', ar: '{h}: لا فرض له — يأخذ الباقي (عصبة)' },
    bilghair:{ ro: '{h}: larke (bhai ya neeche wale ladke) ke saath asaba bil-ghair — larke ko 2 hisse, larki ko 1 hissa', ur: '{h}: لڑکے (بھائی یا نیچے والے لڑکے) کے ساتھ عصبہ بالغیر — لڑکے کو 2 حصے، لڑکی کو 1 حصہ', en: '{h}: residuary through a male (her brother or a lower boy) — a male gets 2 parts, a female 1 part', ar: '{h}: عصبة بالغير — للذكر مثل حظ الأنثيين' },
    maalghair:{ ro: "{h}: beti/poti ke saath asaba (ma'al-ghair) — jo bache woh legi", ur: '{h}: بیٹی/پوتی کے ساتھ عصبہ (مع الغیر) — جو بچے وہ لے گی', en: '{h}: residuary alongside daughters — takes what is left', ar: '{h}: عصبة مع الغير مع البنات — تأخذ الباقي' },
    base1:   { ro: 'Sirf ek hissa {f} — is ka neeche wala adad {b} → masla {b} se', ur: 'صرف ایک حصہ {f} — اس کا نیچے والا عدد {b} → مسئلہ {b} سے', en: 'Only one share, {f} — its bottom number is {b} → base {b}', ar: 'فرض واحد {f} — مقامه {b} → أصل المسألة {b}' },
    baseN:   { ro: 'Hisse {fs} — woh sab se chhota adad jis mein yeh sab poore aayen: {b} → masla {b} se', ur: 'حصے {fs} — وہ سب سے چھوٹا عدد جس میں یہ سب پورے آئیں: {b} → مسئلہ {b} سے', en: 'Shares {fs} — the smallest number they all fit into: {b} → base {b}', ar: 'الفروض {fs} — أصغر عدد تخرج منه كلها: {b} → أصل المسألة {b}' },
    baseAs:  { ro: 'Koi muqarrar hissa nahi, sab asaba — {w} → masla {b} se', ur: 'کوئی مقررہ حصہ نہیں، سب عصبہ — {w} → مسئلہ {b} سے', en: 'No fixed shares, all residuaries — {w} → base {b}', ar: 'لا فروض، الكل عصبة — {w} → أصل المسألة {b}' },
    inBase:  { ro: 'Masla {b} mein: {x}', ur: 'مسئلہ {b} میں: {x}', en: 'Out of {b}: {x}', ar: 'من {b}: {x}' },
    residue: { ro: 'Baqi {r} → {h}', ur: 'باقی {r} → {h}', en: 'Left over {r} → {h}', ar: 'الباقي {r} → {h}' },
    awl:     { ro: 'Hisse jama karein: {s} — yeh masla {b} se zyada hai! → awl: ab masla {s} se (har ek ka hissa thoda kam ho gaya)', ur: 'حصے جمع کریں: {s} — یہ مسئلہ {b} سے زیادہ ہے! → عول: اب مسئلہ {s} سے (ہر ایک کا حصہ تھوڑا کم ہو گیا)', en: 'Add the shares: {s} — more than {b}! → ʿawl: the base becomes {s} (everyone gets a little less)', ar: 'مجموع السهام {s} أكثر من {b} → عول: تعول المسألة إلى {s}' },
    radd:    { ro: 'Hisse jama: {s}, masla {b} — {l} baqi bache aur koi asaba nahi → radd: masla wapas {s} par (radd mein jitne hisse, masla wohi)', ur: 'حصے جمع: {s}، مسئلہ {b} — {l} باقی بچے اور کوئی عصبہ نہیں → رد: مسئلہ واپس {s} پر (رد میں جتنے حصے، مسئلہ وہی)', en: 'Shares total {s} of {b} — {l} left and no residuary → radd: the base returns to {s} (the total of the shares)', ar: 'مجموع السهام {s} من {b} — بقي {l} ولا عصبة → الرد: ترد المسألة إلى {s}' },
    raddSp:  { ro: 'Miyan/biwi par radd nahi hota. Is soorat (radd + miyan/biwi) ka poora tareeqa aage aayega — yahan sirf aakhri natija diya hai.', ur: 'میاں/بیوی پر رد نہیں ہوتا۔ اس صورت (رد + میاں/بیوی) کا پورا طریقہ آگے آئے گا — یہاں صرف آخری نتیجہ دیا ہے۔', en: 'There is no radd to a spouse. The full method for radd with a spouse comes later in the course — only the final result is shown here.', ar: 'لا يرد على الزوجين. طريقة الرد مع أحد الزوجين تأتي لاحقاً — هنا النتيجة فقط.' },
    spOnly:  { ro: 'Aur koi waris nahi — baqi bhi {h} ko (aaj kal ka fatwa, bait-ul-mal ki jagah)', ur: 'اور کوئی وارث نہیں — باقی بھی {h} کو (آج کل کا فتویٰ، بیت المال کی جگہ)', en: 'No other heir — the rest also goes to {h} (today\'s fatwa, instead of the treasury)', ar: 'لا وارث غيره — يرد الباقي على {h} (على الفتوى اليوم)' },
    zarb:    { ro: '{who} ko {v} mila, lekin {w} chahiye — poora nahi bat\'ta → poore masle ko {k} se zarb: {eq}', ur: '{who} کو {v} ملا، لیکن {w} چاہییں — پورا نہیں بٹتا → پورے مسئلے کو {k} سے ضرب: {eq}', en: '{who} got {v}, but {w} are needed — it does not divide → multiply the whole problem by {k}: {eq}', ar: '{who} لهم {v} ورؤوسهم {w} — لا ينقسم → نضرب المسألة كلها في {k}: {eq}' },
    final:   { ro: 'Aakhri masla {F}: {x}', ur: 'آخری مسئلہ {F}: {x}', en: 'Final base {F}: {x}', ar: 'التصحيح من {F}: {x}' },
    each:    { ro: 'Har ek ko: {x}', ur: 'ہر ایک کو: {x}', en: 'Each person: {x}', ar: 'لكل واحد: {x}' },
    check:   { ro: 'Jama check: {eq}', ur: 'جمع چیک: {eq}', en: 'Check the total: {eq}', ar: 'التحقق: {eq}' },
    money:   { ro: 'Raqam: {x}', ur: 'رقم: {x}', en: 'Amounts: {x}', ar: 'المبالغ: {x}' },
    eachOf:  { ro: '{F} mein se {n}', ur: '{F} میں سے {n}', en: '{n} out of {F}', ar: '{n} من {F}' },
    jIntro:  { ro: 'Soorat-e-mas\'oola mein mayyit ke tarke mein se sab se pehle tajheez-o-takfeen (kafan dafan) ke ikhrajaat, phir tamam qarz ada kiya jaye; phir agar mayyit ne koi jaiz wasiyyat ki ho to use baqi maal ke ek tihai (1/3) tak poora kiya jaye. Is ke baad baqi kul tarka (manqoola aur ghair-manqoola) {F} barabar hisson mein taqseem kiya jaye:', ur: 'صورتِ مسئولہ میں میت کے ترکہ میں سے سب سے پہلے تجہیز و تکفین کے اخراجات، پھر تمام قرض ادا کیا جائے؛ پھر اگر میت نے کوئی جائز وصیت کی ہو تو اسے باقی مال کے ایک تہائی (1/3) تک پورا کیا جائے۔ اس کے بعد باقی کل ترکہ (منقولہ و غیر منقولہ) کو {F} برابر حصوں میں تقسیم کیا جائے:', en: 'In the case asked about, the funeral and burial expenses are paid first from the estate, then any debts; then any valid bequest is carried out from up to one-third of what remains. After that, the whole remaining estate (movable and immovable) is divided into {F} equal shares:', ar: 'في الصورة المسؤول عنها: تُقدَّم من تركة الميت مؤنة التجهيز والتكفين، ثم تُقضى ديونه، ثم تُنفَّذ وصيته الجائزة من ثلث ما بقي؛ ثم تُقسم بقية التركة (المنقولة وغير المنقولة) على {F} سهمًا متساوية:' },
    jLead:   { ro: 'Soorat-e-mas\'oola mein mayyit ke tarke mein se is tarteeb se:', ur: 'صورتِ مسئولہ میں میت کے ترکہ میں سے اس ترتیب سے:', en: 'In the case asked about, from the estate, in this order:', ar: 'في الصورة المسؤول عنها، من تركة الميت بهذا الترتيب:' },
    jHuq:    { ro: ['Pehle: tajheez-o-takfeen (kafan dafan) ke ikhrajaat ada kiye jayein', 'Phir: mayyit ka tamam qarz ada kiya jaye', 'Phir: agar koi jaiz wasiyyat ho to baqi maal ke ek tihai (1/3) tak poori ki jaye', 'Aakhir mein: baqi kul tarka (manqoola aur ghair-manqoola) {F} barabar hisson mein taqseem kiya jaye:'],
               ur: ['پہلے: تجہیز و تکفین (کفن دفن) کے اخراجات ادا کیے جائیں', 'پھر: میت کا تمام قرض ادا کیا جائے', 'پھر: اگر کوئی جائز وصیت ہو تو باقی مال کے ایک تہائی (1/3) تک پوری کی جائے', 'آخر میں: باقی کل ترکہ (منقولہ و غیر منقولہ) {F} برابر حصوں میں تقسیم کیا جائے:'],
               en: ['First: funeral and burial expenses are paid', 'Then: all of the deceased\'s debts are paid', 'Then: any valid bequest is carried out from up to one-third (1/3) of what remains', 'Finally: the whole remaining estate (movable and immovable) is divided into {F} equal shares:'],
               ar: ['أولاً: مؤنة التجهيز والتكفين', 'ثم: تُقضى ديونه كلها', 'ثم: تُنفَّذ وصيته الجائزة من ثلث ما بقي (1/3)', 'وأخيرًا: تُقسم بقية التركة (المنقولة وغير المنقولة) على {F} سهمًا متساوية:'] },
    jOne:    { ro: '{h} ko {n} {v}{of} — yaani kul tarke ka {f}.', ur: '{h} کو{of} {n} {v} — یعنی کل ترکہ کا {f}۔', en: '{h} receives {n}{of} — that is {f} of the whole estate.', ar: 'لـ{h} {n}{of} — أي {f} من التركة.' },
    jOf:     { ro: ' kul {F} hisson mein se', ur: ' کل {F} حصوں میں سے', en: ' out of {F} shares', ar: ' من {F} أسهم' },
    jMany:   { ro: '{h} ko {n} {v}{of} — har ek ko {e}, yaani kul tarke ka {f}.', ur: '{h} کو{of} {n} {v} — ہر ایک کو {e}، یعنی کل ترکہ کا {f}۔', en: '{h} receive {n} together{of} — {e} each, that is {f} of the whole estate each.', ar: 'لـ{h} {n} مجتمعين{of} — لكلٍّ {e}، أي {f} من التركة.' },
    // Ustad sahib (18 Dec): jab ek hi waris (asaba) sara maal le — alag, bamuhavara jumle
    jHuqAll1:{ ro: 'Aakhir mein: baqi tamam tarka (manqoola aur ghair-manqoola) {h} ko milega.', ur: 'آخر میں: باقی تمام ترکہ (منقولہ و غیر منقولہ) {h} کو ملے گا۔', en: 'Finally: the whole remaining estate (movable and immovable) goes to the {h}.', ar: 'وأخيرًا: تكون بقية التركة كلها (المنقولة وغير المنقولة) لـ{h}.' },
    jHuqAllN:{ ro: 'Aakhir mein: baqi tamam tarka (manqoola aur ghair-manqoola) {h} mein barabar barabar taqseem kiya jaye.', ur: 'آخر میں: باقی تمام ترکہ (منقولہ و غیر منقولہ) {h} میں برابر برابر تقسیم کیا جائے۔', en: 'Finally: the whole remaining estate (movable and immovable) is divided equally among the {h}.', ar: 'وأخيرًا: تُقسم بقية التركة كلها بين {h} بالسوية.' },
    jAll1:   { ro: 'Mazkoora warison mein se sirf {h} waris hai, is liye saara maal usi ko milega.', ur: 'مذکورہ وارثوں میں سے صرف {h} وارث ہے، اس لیے سارا مال اسی کو ملے گا۔', en: 'Of the heirs listed, only the {h} inherits, so the whole estate goes to them.', ar: 'الوارث من المذكورين هو {h} وحده، فله المال كله.' },
    jAllN:   { ro: 'Mazkoora warison mein se sirf {h} waris hain, is liye saara maal unhi mein barabar taqseem hoga — har ek ko {f}.', ur: 'مذکورہ وارثوں میں سے صرف {h} وارث ہیں، اس لیے سارا مال انہی میں برابر تقسیم ہوگا — ہر ایک کو {f}۔', en: 'Of the heirs listed, only the {h} inherit, so the whole estate is divided equally among them — {f} each.', ar: 'الوارثون من المذكورين هم {h} وحدهم، فالمال كله بينهم بالسوية — لكلٍّ {f}.' },
    jArham:  { ro: '{h} ko kuch nahi milega (zawil arham).', ur: '{h} کو کچھ نہیں ملے گا (ذوی الارحام)۔', en: '{h} receives nothing (distant kindred).', ar: 'لا شيء لـ{h} (من ذوي الأرحام).' },
    jMhK:    { ro: '{h} mahroom hai (kafir ya mooris ka qatil) aur kaladum shumar hoga — use kuch nahi milega.', ur: '{h} محروم ہے (کافر یا مورث کا قاتل) اور کالعدم شمار ہوگا — اسے کچھ نہیں ملے گا۔', en: '{h} is excluded (non-Muslim or killer) and treated as absent — receives nothing.', ar: '{h} محروم (كافر أو قاتل المورث) ويُعدّ كالمعدوم — لا شيء له.' },
    jMhM:    { ro: '{h} mahroom hai — use kuch nahi milega (Ibn Mas\'ud ke mazhab mein doosron ka hissa kam karta hai).', ur: '{h} محروم ہے — اسے کچھ نہیں ملے گا (ابن مسعودؓ کے مذہب میں دوسروں کا حصہ کم کرتا ہے)۔', en: '{h} is excluded — receives nothing (per Ibn Mas\'ud it reduces others).', ar: '{h} محروم — لا شيء له (ويحجب غيره حجب نقصان عند ابن مسعود).' },
    jNone:   { ro: '{h} ko kuch nahi milega (mahjoob).', ur: '{h} کو کچھ نہیں ملے گا (محجوب)۔', en: '{h} receives nothing (excluded).', ar: 'لا شيء لـ{h} (محجوب).' },
    jPct1:   { ro: '(Feesad: {p})', ur: '(فیصد: {p})', en: '(Percent: {p})', ar: '(النسبة: {p})' },
    jPctN:   { ro: '(Feesad: kul {p}, har ek {e})', ur: '(فیصد: کل {p}، ہر ایک {e})', en: '(Percent: {p} together, {e} each)', ar: '(النسبة: {p} مجتمعين، لكلٍّ {e})' },
    jWhy:    { ro: 'Wajah: {w}.', ur: 'وجہ: {w}۔', en: 'Reason: {w}.', ar: 'السبب: {w}.' },
    jAmt:    { ro: 'Raqam: {a}.', ur: 'رقم: {a}۔', en: 'Amount: {a}.', ar: 'المبلغ: {a}.' },
    jDet:    { ro: 'Tafseel', ur: 'تفصیل', en: 'Details', ar: 'التفصيل' },
    jTot:    { ro: 'Kul', ur: 'کل', en: 'Total', ar: 'المجموع' },
    jClose:  { ro: 'Wallahu a\'lam bis-sawab. (Yeh taleemi jawab hai, fatwa nahi — lihaza mufti hazraat se tasdeeq ke baad is par amal karein.)', ur: 'واللہ اعلم بالصواب۔ (یہ تعلیمی جواب ہے، فتویٰ نہیں — لہٰذا مفتی حضرات سے تصدیق کے بعد اس پر عمل کریں۔)', en: 'And Allah knows best. (This is an educational answer, not a fatwa — so act on it only after confirming with the muftis.)', ar: 'والله أعلم بالصواب. (جواب تعليمي وليس فتوى — فلا يُعمل به إلا بعد مراجعة أهل الفتوى.)' },
    people:  { ro: '{n} afraad', ur: '{n} افراد', en: '{n} people', ar: '{n}' }
  };

  const ltr = s => '<span class="ltr">' + s + '</span>';
  const UW = { ro: ['hissa', 'hisse'], ur: ['حصہ', 'حصے'], en: ['part', 'parts'], ar: ['سهم', 'أسهم'] };
  const uw = (n, lang) => UW[lang][Number(n) === 1 ? 0 : 1];
  const U = (n, lang) => ltr(n) + ' ' + uw(n, lang);                     // adad + «hissa/hisse»
  const fill = (t, p) => t.replace(/\{(\w+)\}/g, (_, k) => p[k] !== undefined ? p[k] : '');

  function build(r, heirs, lang, tarka, WHY, opts) {
    const PCT = !!(opts && opts.pct);   // Ustad sahib: feesad ka button
    const pf = x => (Math.round(x * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }) + '%';
    if (!r || r.status !== 'ok') return { ok: false };
    const sep = RTL(lang) ? '، ' : ', ';
    const nm = (g, withCount) => withCount && g.count > 1 ? g.count + '\u2002' + (PLURAL[g.key] ? (lang === 'ro' ? PLURAL[g.key].ro.replace(/^./, c => c.toUpperCase()) : PLURAL[g.key][lang]) : shortName(g.key, lang)) : shortName(g.key, lang);
    const spouseLive = r.groups.some(g => !g.blocked && (g.key === 'zauj' || g.key === 'zauja'));

    // 1. Har waris ki qism
    r.groups.forEach(g => {
      g.kind = g.blocked ? 'blocked'
        : g.extraKind === 'asaba' ? (isZ(g.furz) ? 'asaba' : 'both')
        : g.extraKind === 'radd' ? 'radd'
        : g.extraKind === 'baqi' ? 'fallback'
        : isZ(g.share) ? 'blocked' : 'furz';
    });
    const AS = r.groups.filter(g => g.kind === 'asaba');
    const hasM = AS.some(g => E.HEIRS[g.key].sex === 'm'), hasF = AS.some(g => E.HEIRS[g.key].sex === 'f');
    const wt = g => (hasM && hasF) ? (E.HEIRS[g.key].sex === 'm' ? 2 : 1) : 1;
    const Wsum = AS.reduce((s, g) => s + wt(g) * g.count, 0);
    // tarteeb: pehle hissedar, phir asaba (takhti ki tarah), mahjoob apni jagah
    // ek giroh jo ek hi hissa mil kar leta hai: akhyafi (1/6 ya 1/3) — warna jaddat (dadi + nani: ek 1/6)
    const shareKind = g => g.kind === 'furz' || g.kind === 'radd';
    const akhLive = r.groups.some(g => (g.key === 'akh_umm' || g.key === 'ukht_umm') && shareKind(g));
    // do giroh ho sakte hain: akhyafi (1/6 ya 1/3) aur jaddat (ek 1/6) — dono saath bhi
    const POOLS = [['akh_umm', 'ukht_umm'], ['jadda_ab', 'jadda_umm', 'jadda_jadd', 'jadda_umm_ab', 'jadda_umm_umm']];
    const poolOf = g => shareKind(g) ? POOLS.findIndex(P0 => P0.includes(g.key)) : -1;
    const isAK = g => poolOf(g) >= 0;
    const order = { furz: 0, radd: 0, fallback: 0, both: 1, blocked: 2, asaba: 3 };
    const rank = g => (g.mahroom ? 9 : 0) + order[g.kind] + (isAK(g) ? 0.5 + poolOf(g) * 0.01 : 0) + (g.kind === 'asaba' && E.HEIRS[g.key].sex === 'm' ? 0.1 : 0);   // asaba mein larki pehle (takhti ki tarah)
    const cols = r.groups.slice().sort((a, b) => rank(a) - rank(b));
    const GR = POOLS.map((P0, pi) => { const cs = cols.filter(g => poolOf(g) === pi), hd = cs.reduce((s, g) => s + g.count, 0); return { pi, cols: cs, heads: hd, frac: (pi === 1 || hd === 1) ? '1/6' : '1/3' }; }).filter(G => G.cols.length);
    const grpOf = g => GR.find(G => G.pi === poolOf(g));
    const AK = cols.filter(isAK);

    const furzCols = cols.filter(g => g.kind !== 'blocked' && g.kind !== 'asaba');
    const asabaOnly = furzCols.length === 0 && AS.length > 0;
    const B0 = asabaOnly ? Wsum : r.aslMasla;
    const fin = g => (isZ(g.furzInAsl) ? 0 : val(g.furzInAsl));
    const rnd = x => Math.round(x * 1e9) / 1e9;
    const sumF = rnd(furzCols.reduce((s, g) => s + fin(g), 0));
    GR.forEach(G => { G.v = rnd(G.cols.reduce((s, g) => s + fin(g), 0)); });
    const awl = !!r.awlBase;
    const raddPlain = r.flags.includes('radd') && !spouseLive;
    const raddSpouse = r.flags.includes('radd') && spouseLive;
    const remB = awl || asabaOnly ? 0 : B0 - sumF;
    let C = awl ? r.awlBase : raddPlain ? sumF : B0;

    // 2. Ikaiyan (units) — har ek ka hissa (v) aur us ke "sar" (heads)
    const units = [];
    cols.forEach(g => {
      if (isAK(g)) return;
      if (g.kind === 'furz' || g.kind === 'radd') units.push({ cols: [g], v: fin(g), heads: g.count });
      else if (g.kind === 'both') units.push({ cols: [g], v: fin(g) + remB, heads: g.count, a: fin(g), b: remB });
      else if (g.kind === 'fallback') units.push({ cols: [g], v: B0, heads: g.count, a: fin(g), b: B0 - sumF });
    });
    GR.forEach(G => units.push({ cols: G.cols, v: G.v, heads: G.heads, ak: true }));
    if (AS.length) units.push({ cols: cols.filter(g => g.kind === 'asaba'), v: asabaOnly ? Wsum : remB, heads: Wsum, asaba: true });
    let k = 1;
    const culprits = [];
    units.forEach(u => { if (u.v > 0 && Number.isInteger(u.v)) { const need = u.heads / gcd(u.v, u.heads); if (need > 1) culprits.push(u); k = lcm(k, need); } });
    let F = C * k;
    const finalOf = g => {
      if (g.kind === 'blocked') return 0;
      if (g.kind === 'asaba') { const u = units.find(x => x.asaba); return u.v * k * wt(g) * g.count / Wsum; }
      if (isAK(g)) { const G = grpOf(g); return G.v * k * g.count / G.heads; }
      const u = units.find(x => x.cols[0] === g); return u.v * k;
    };
    // 3. Tasdeeq — takhti engine ke jawab se milay; warna engine ka natija
    let mode = 'board';
    if (raddSpouse || !Number.isInteger(C) || !cols.every(g => Number.isInteger(rnd(finalOf(g)))) || !cols.every(g => Math.abs(finalOf(g) / F - (isZ(g.share) ? 0 : val(g.share))) < 1e-9)) mode = 'engine';
    // Siraji: rad mein sirf ek hi jins (kai afraad) — masla un ke adad-e-ru'oos se (kitab: 3 behnein → 3, 4 betiyan → 4)
    const liveG = cols.filter(g => g.kind !== 'blocked' && !isZ(g.share));
    const radd1 = raddPlain && liveG.length === 1 && liveG[0].count > 1;
    if (radd1) mode = 'engine';
    if (mode === 'engine') { C = B0; F = r.tasheeh; k = 0; }
    const finalVal = g => mode === 'engine' ? g.inTasheeh : finalOf(g);

    // 4. Haal ka label
    const num = f => ' (\u2066' + f + '\u2069)';                        // lafz ke saath adad: Sumun (1/8)
    const fracOf = g => { if (g.kind === 'blocked' || g.kind === 'asaba') return null; if (isAK(g)) return grpOf(g).frac; return E.str(g.furz); };
    const haal = (g, plain) => {
      const num = f => plain ? '' : ' (\u2066' + f + '\u2069)';
      if (g.mahroom) return W[g.mzhH ? 'mhKal' : 'mhM'][lang];
      if (g.kind === 'blocked') return g.why.some(w => w.endsWith('_zawil_arham')) ? W.arham[lang] : W.blocked[lang];
      if (isAK(g)) { const G = grpOf(g); return FN[G.frac][lang] + num(G.frac) + (g.kind === 'radd' ? W.plusRadd[lang] : ''); }
      if (g.why.includes('mother_third_of_rest')) return W.thBaqi[lang] + num(E.str(g.furz));
      const fn = ((FN[E.str(g.furz)] || {})[lang] || '') + num(E.str(g.furz));
      if (g.kind === 'both') return (g.key === 'ab' || g.key === 'jadd' || g.key === 'ab_ab_ab') ? W.farzTaseeb[lang] + (plain ? '' : ' ' + W.fsAsaba[lang]) : fn + W.plusAsaba[lang];
      if (g.kind === 'radd') return fn + W.plusRadd[lang];
      if (g.kind === 'fallback') return fn + W.plusBaqi[lang];
      if (g.kind === 'asaba') return (E.HEIRS[g.key].sex === 'f' ? (hasM ? W.bilghair[lang] : ((g.key === 'ukht' || g.key === 'ukht_ab') ? W.maalghair[lang] : W.asaba[lang])) : W.asaba[lang]) + (hasM && hasF ? num('2:1') : '');
      return fn;
    };

    // 5. Takhti (SVG) — safed board, neela marker
    const head1 = asabaOnly ? String(B0)
      : awl ? B0 + ' ⁨' + W.awl[lang] + '⁩ ' + r.awlBase
      : raddPlain ? B0 + ' ⁨' + W.radd[lang] + '⁩ ' + C : String(B0);
    const showZarb = mode === 'board' && k > 1;
    const multiStep = showZarb || radd1 || (mode === 'engine' && F !== B0);
    // Ustad sahib ki hidayat (17 Dec): zarb wali do qataarein nahi — board par sirf aakhri masla, zarb ka zikr chhoti line mein
    const heads = [multiStep ? String(F) : head1];
    const rtl = RTL(lang);
    // Ustad sahib (19 Dec): tasheeh ka marhala alag nazar aaye — «میت» ke oopar «6 تصحیح 12»، neeche asl hisse aur phir «تصحیح» wali alag satar (halka mukhtalif rang)
    const spG = raddSpouse ? cols.find(g => (g.key === 'zauj' || g.key === 'zauja') && g.kind !== 'blocked') : null;
    const spB = spG && spG.furz ? spG.furz.d : 0, spV = spB ? val(spG.furz) * spB : 0;
    const tasSp = !!(spB && Number.isInteger(spV) && F !== spB && F % spB === 0);
    const hasTas = (showZarb && !asabaOnly) || tasSp;
    const TC = '#7b3aa6';
    const labW = hasTas ? (rtl ? 70 : 96) : 0;
    const grpAK = GR.some(G => G.cols.length > 1);
    const inGrp = g => isAK(g) && grpOf(g).cols.length > 1;
    // Ustad sahib (18 Dec): «سدس (1/6)» ek satar mein; «+ رد» nahi — sirf hissa
    const haalTk = g => {
      const n = f => ' (\u2066' + f + '\u2069)';
      if (g.kind === 'blocked') return haal(g, true);
      if (isAK(g)) { const G = grpOf(g); return FN[G.frac][lang] + n(G.frac); }
      if (g.why.includes('mother_third_of_rest')) return W.thBaqi[lang] + n(E.str(g.furz));
      if (g.key === 'umm' && E.str(g.furz) === '1/3') return W.thKul[lang] + n('1/3');   // Ustad sahib: Siraji ki istilah
      const fn = ((FN[E.str(g.furz)] || {})[lang] || '') + n(E.str(g.furz));
      if (g.kind === 'both') return (g.key === 'ab' || g.key === 'jadd' || g.key === 'ab_ab_ab') ? W.farzTaseeb[lang] + n(E.str(g.furz)) : fn + W.plusAsaba[lang];
      if (g.kind === 'radd' || g.kind === 'fallback') return fn;
      if (g.kind === 'asaba') return haal(g, true);
      return haal(g, false);
    };
    const names = cols.map(g => nm(g, true)), haals = cols.map(haalTk), fracs = cols.map(() => null);
    // Ustad sahib (18 Dec): font chhota nahi — har khane ki chaurai us ke lafz ke mutabiq; zyada waris hon to takhti scroll ho
    const cw = cols.map((g, i) => Math.max(92, Math.max(names[i].length * (rtl ? 11 : 9.6), haals[i].length * (rtl ? 9.6 : 8.4)) + 22));
    const tot = cw.reduce((a, b) => a + b, 0), pad = 34;
    const HP = asabaOnly ? [{ t: String(B0) }] : radd1 ? [{ t: String(F) }]
      : tasSp ? [{ t: String(spB) }, { t: W.tas[lang], w: 1, c: TC }, { t: String(F), c: TC }]
      : hasTas ? [{ t: String(B0) }].concat(awl ? [{ t: W.awl[lang], w: 1 }, { t: String(r.awlBase) }] : raddPlain ? [{ t: W.radd[lang], w: 1 }, { t: String(C) }] : [], [{ t: W.tas[lang], w: 1, c: TC }, { t: String(F), c: TC }])
      : multiStep ? [{ t: String(F) }] : awl ? [{ t: String(B0) }, { t: W.awl[lang], w: 1 }, { t: String(r.awlBase) }] : raddPlain ? [{ t: String(B0) }, { t: W.radd[lang], w: 1 }, { t: String(C) }] : [{ t: String(B0) }];
    const hpW = HP.reduce((a, p) => a + (p.w ? p.t.length * 10 + 2 : p.t.length * 18) + 10, 0);
    const Wd = Math.max(rtl ? 400 : 420, tot + 2 * pad + labW, hpW + 90, grpAK ? 340 : 0), mx = (Wd - labW - tot) / 2;
    const cOff = cw.map((w, i) => cw.slice(0, i).reduce((a, b) => a + b, 0) + w / 2);
    const cx = i => rtl ? Wd - labW - mx - cOff[i] : labW + mx + cOff[i];
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    // 17 Dec ka faisla: Urdu = Jameel Noori Nastaleeq, Arabic = Al Qalam; adad saaf sans font mein
    const UR = lang === 'ur', AR = lang === 'ar';
    const font = UR ? "'Jameel Noori Nastaleeq','Noto Nastaliq Urdu','Noto Naskh Arabic',serif" : AR ? "'Al Qalam Quran Majeed Web','Noto Naskh Arabic','Amiri',serif" : "'Noto Naskh Arabic','Segoe UI','Segoe Print',system-ui,sans-serif";
    const NF = ` font-family="'Segoe UI','Noto Sans',system-ui,sans-serif"`, QF = ` font-family="'Al Qalam Quran Majeed Web','Noto Naskh Arabic','Amiri',serif"`;
    const zU = (n, u, a) => UR ? u : (AR && a) ? a : n;   // Urdu (Nastaleeq) ke liye thoda bara size
    // khari kasr: oopar chhota adad, beech mein lakeer, neeche chhota adad
    const frac = (x, y0, f, col) => { const [a, b] = String(f).split('/'); if (!b) return `<text x="${x}" y="${y0 + 14}" font-size="18" text-anchor="middle" fill="${col}" direction="ltr"${NF}>${esc(f)}</text>`;
      const w = Math.max(a.length, b.length) * 9 + 8;
      return `<text x="${x}" y="${y0}" font-size="17" font-weight="700" text-anchor="middle" fill="${col}" direction="ltr"${NF}>${esc(a)}</text>` +
        `<line x1="${x - w / 2}" y1="${y0 + 6}" x2="${x + w / 2}" y2="${y0 + 6}" stroke="${col}" stroke-width="1.8"/>` +
        `<text x="${x}" y="${y0 + 24}" font-size="17" font-weight="700" text-anchor="middle" fill="${col}" direction="ltr"${NF}>${esc(b)}</text>`; };
    let y = 20, o = '';
    const L0 = Math.max(18, Math.min(mx - 6, 40)), L1 = Wd - L0;
    if (rtl) {
      // Ustad sahib (18 Dec): kitab wala «میــت»; masle ka adad us ke shuru (dayen) hisse ke OOPAR; radd/awl: asl adad dayen, baad wala bayen
      y += 34; let xr = L1 - 22;
      HP.forEach(p => { const fs = p.w ? 22 : 30;
        o += `<text x="${xr}" y="${y}" font-size="${p.w ? zU(fs, 26) : fs}" font-weight="700" text-anchor="end" direction="ltr"${p.c ? ` fill="${p.c}"` : ''}${p.w ? '' : NF}>${esc(p.t)}</text>`;
        xr -= (p.w ? p.t.length * 10 + 2 : p.t.length * 18) + 10; });
      y += 8; const sc = 1.25, Wt = (L1 - L0) / sc, sx = Math.max(0.05, (Wt - 106) / 430);
      const top = y - 2;
      o += `<defs><path id="mtP" d="${MAYYIT_D}"/><clipPath id="mtA" clipPathUnits="userSpaceOnUse"><rect x="-5" y="-5" width="35" height="35"/></clipPath><clipPath id="mtB" clipPathUnits="userSpaceOnUse"><rect x="29.5" y="-5" width="431" height="35"/></clipPath><clipPath id="mtC" clipPathUnits="userSpaceOnUse"><rect x="460" y="-5" width="90" height="35"/></clipPath></defs>`;
      o += `<g transform="translate(${L0} ${top}) scale(${sc})" fill="#1f4fa8">` +
        `<use href="#mtP" clip-path="url(#mtA)"/>` +
        `<g transform="translate(${30 - 30 * sx} 0) scale(${sx} 1)"><use href="#mtP" clip-path="url(#mtB)"/></g>` +
        `<g transform="translate(${Wt - 536} 0)"><use href="#mtP" clip-path="url(#mtC)"/></g></g>`;
      y += 20 * sc;
    } else {
      y += 38; o += `<text x="${Wd / 2}" y="${y}" font-size="30" font-weight="700" text-anchor="middle" direction="ltr">` + HP.map(p => `<tspan${p.c ? ` fill="${p.c}"` : ''}${p.w ? ' font-size="22"' : NF}>${esc(p.t)} </tspan>`).join('') + `</text>`;
      y += 26; const lab = W.mayyit[lang], lw = lab.length * 11 + 14;
      o += `<path d="M ${L0 + lw} ${y - 8} Q ${(L0 + L1) / 2} ${y + 14} ${L1} ${y - 8}" fill="none" stroke="#1f4fa8" stroke-width="2.5" stroke-linecap="round"/>`;
      o += `<text x="${L0}" y="${y - 2}" font-size="20" font-weight="700" text-anchor="start" fill="#1f4fa8">${esc(lab)}</text>`;
    }
    y += rtl ? 26 : 34; cols.forEach((g, i) => o += `<text x="${cx(i)}" y="${y}" font-size="${zU(19, 26, 23)}" font-weight="700" text-anchor="middle">${esc(names[i])}</text>`);
    const yNames = y;
    y += zU(28, 34, 36); cols.forEach((g, i) => { if (inGrp(g)) return; o += `<text x="${cx(i)}" y="${y}" font-size="${zU(rtl ? 18 : 16, 22, 20)}" text-anchor="middle" fill="${g.kind === 'blocked' ? '#a8443a' : '#2e7d4f'}">${esc(haals[i])}</text>`; });
    // Ustad sahib (19 Dec): do ya zyada naniyan/dadiyan (ya akhyafi) — un ke neeche lakeer, phir «سدس (1/6)» aur «ایک ہی سدس ان سب میں تقسیم کیا جائے گا»
    const yHaal = y; let grpLine = 0;
    GR.filter(G => G.cols.length > 1).forEach(G => {
      const ii = cols.map((g, i) => G.cols.includes(g) ? i : -1).filter(i => i >= 0), akFrac = G.frac;
      const gL = Math.min(...ii.map(i => cx(i) - cw[i] / 2)) + 10, gR = Math.max(...ii.map(i => cx(i) + cw[i] / 2)) - 10, gC = (gL + gR) / 2;
      o += `<line x1="${gL}" y1="${yNames + 10}" x2="${gR}" y2="${yNames + 10}" stroke="#2e7d4f" stroke-width="2"/>`;
      o += `<text x="${gC}" y="${yHaal}" font-size="${zU(rtl ? 18 : 16, 22)}" text-anchor="middle" fill="#2e7d4f">${esc(FN[akFrac][lang] + ' (\u2066' + akFrac + '\u2069)')}</text>`;
      const sx = Math.min(Math.max(gC, 150), Wd - 150);
      o += `<text x="${sx}" y="${yHaal + zU(24, 30, 30) * (grpLine + 1)}" font-size="${zU(15, 19, 17)}" text-anchor="middle" fill="#2e7d4f">${esc(fill(W[G.pi === 0 ? 'akOneEq' : 'akOne'][lang], { n: FN[akFrac][lang] }))}</text>`;
      grpLine++;
    });
    y += zU(24, 30, 30) * grpLine;
    if (fracs.some(Boolean)) { y += 24; cols.forEach((g, i) => { if (fracs[i]) o += frac(cx(i), y, fracs[i], '#2e7d4f'); }); y += 26; }
    const sideX = rtl ? 40 : Wd - 40;
    function tasRow() {
      y += 42;
      o += `<text x="${rtl ? Wd - 30 : 26}" y="${y - 4}" font-size="${zU(rtl ? 19 : 16, 24)}" font-weight="700" text-anchor="${rtl ? 'end' : 'start'}" fill="${TC}" direction="ltr">${esc(W.tas[lang])}</text>`;
      o += `<line x1="${rtl ? 40 : labW}" y1="${y - 32}" x2="${rtl ? Wd - labW : Wd - 40}" y2="${y - 32}" stroke="#e6dcef" stroke-width="1.2" stroke-dasharray="4 4"/>`;
      cols.forEach((g, i) => o += `<text x="${cx(i)}" y="${y}" font-size="26" font-weight="700" text-anchor="middle" direction="ltr" fill="${TC}"${NF}>${esc(g.kind === 'blocked' ? '—' : String(finalVal(g)))}</text>`);
    }
    const numRow = (vals, base) => {
      y += 44;
      vals.forEach(v => { if (v.t !== null) o += `<text x="${v.x}" y="${y}" font-size="28" font-weight="700" text-anchor="middle" direction="ltr"${NF}>${esc(v.t)}</text>`; });
    };
    // Ustad sahib (18 Dec): asaba + asaba bil-ghair — neeche lakeer, oopar «لِلذَّكَرِ مِثْلُ حَظِّ الْأُنْثَيَيْنِ», neeche pehle ikattha hissa, phir har ek ka alag
    const mixIdx = hasM && hasF ? cols.map((g, i) => g.kind === 'asaba' ? i : -1).filter(i => i >= 0) : [];
    const mixXs = mixIdx.map(cx), mixL = mixIdx.length ? Math.min(...mixIdx.map(i => cx(i) - cw[i] / 2)) + 10 : 0, mixR = mixIdx.length ? Math.max(...mixIdx.map(i => cx(i) + cw[i] / 2)) - 10 : 0;
    if (mixIdx.length) {
      y += 30; o += `<text x="${(mixL + mixR) / 2}" y="${y}" font-size="${lang === 'en' || lang === 'ro' ? 16 : 20}" text-anchor="middle" fill="#2e7d4f" direction="${rtl ? 'rtl' : 'ltr'}"${lang === 'en' || lang === 'ro' ? '' : QF}>${lang === 'en' || lang === 'ro' ? (lang === 'ro' ? 'Larke ko larki ka dugna' : 'male = 2 × female') : 'لِلذَّكَرِ مِثْلُ حَظِّ الْأُنْثَيَيْنِ'}</text>`;
      y += 10; o += `<line x1="${mixL}" y1="${y}" x2="${mixR}" y2="${y}" stroke="#2e7d4f" stroke-width="2"/>`;
      y -= 8;
    }
    const indivRow = () => { if (!mixIdx.length || awl || hasTas) return; y += 40; mixIdx.forEach(i => o += `<text x="${cx(i)}" y="${y}" font-size="24" font-weight="700" text-anchor="middle" direction="ltr"${NF}>${esc(String(finalVal(cols[i])))}</text>`); };
    if (!asabaOnly && (!multiStep || hasTas) && !tasSp) {
      const row1 = [];
      cols.forEach((g, i) => {
        if (g.kind === 'asaba' || isAK(g)) return;
        let t = '—';
        if (g.kind === 'furz' || g.kind === 'radd') t = String(fin(g));
        if (g.kind === 'both' || g.kind === 'fallback') { const u = units.find(x => x.cols[0] === g); t = u.b ? u.a + '+' + u.b : String(u.a); }
        row1.push({ x: cx(i), t });
      });
      GR.forEach(G => { const xs = cols.map((g, i) => G.cols.includes(g) ? cx(i) : null).filter(x => x !== null); row1.push({ x: (Math.min(...xs) + Math.max(...xs)) / 2, t: String(G.v) }); });
      if (AS.length) { const idx = cols.map((g, i) => g.kind === 'asaba' ? i : -1).filter(i => i >= 0); const xs = idx.map(cx); row1.push({ x: (Math.min(...xs) + Math.max(...xs)) / 2, t: awl ? '—' : String(remB) }); }
      numRow(row1, awl ? r.awlBase : C);
      indivRow();
      if (hasTas) tasRow();
    } else if (tasSp) {
      // miyan/biwi ke saath radd: pehle un ka masla (4 ya 8) — miyan/biwi ka hissa, baqi sab ka ikattha; phir tasheeh
      const oth = cols.map((g, i) => (g === spG || g.kind === 'blocked') ? -1 : i).filter(i => i >= 0), oxs = oth.map(cx);
      const row = [{ x: cx(cols.indexOf(spG)), t: String(spV) }];
      if (oth.length) row.push({ x: (Math.min(...oxs) + Math.max(...oxs)) / 2, t: String(spB - spV) });
      cols.forEach((g, i) => { if (g.kind === 'blocked') row.push({ x: cx(i), t: '—' }); });
      numRow(row, spB); tasRow();
    } else if (mixIdx.length) {
      const row = cols.map((g, i) => mixIdx.includes(i) ? null : { x: cx(i), t: g.kind === 'blocked' ? '—' : String(finalVal(g)) }).filter(Boolean);
      row.push({ x: (Math.min(...mixXs) + Math.max(...mixXs)) / 2, t: String(mixIdx.reduce((a, i) => a + finalVal(cols[i]), 0)) });
      numRow(row, F); indivRow();
    } else {
      numRow(cols.map((g, i) => ({ x: cx(i), t: g.kind === 'blocked' ? '—' : String(finalVal(g)) })), F);
    }
    if (PCT) {   // har khane ke neeche us ka feesad (alag rang)
      y += 34;
      cols.forEach((g, i) => { if (g.kind === 'blocked') return;
        o += `<text x="${cx(i)}" y="${y}" font-size="18" font-weight="700" text-anchor="middle" fill="#b5541b" direction="ltr"${NF}>${esc(pf(finalVal(g) / F * 100))}</text>`; });
    }
    // Ustad sahib (18 Dec): takhti ke andar neeche ek mukammal satar — radd/awl/zarb ya ahem baat
    const liveT = cols.filter(g => g.kind !== 'blocked');
    const mhL = cols.filter(g => g.mahroom), mzhH = mhL.length && mhL[0].mzhH;
    const blk = cols.filter(g => g.kind === 'blocked' && !g.mahroom && !g.why.some(w => w.endsWith('_zawil_arham'))).map(g => shortName(g.key, lang));
    const arh = cols.filter(g => g.kind === 'blocked' && g.why.some(w => w.endsWith('_zawil_arham'))).map(g => shortName(g.key, lang));
    const jn = a => a.join(sep);
    let sum = '';
    if (awl) sum = fill(W.sAwl[lang], { a: B0, b: r.awlBase });
    else if (radd1) sum = fill(W.sRadd1[lang], { n: liveG[0].count, h: shortName(liveG[0].key, lang) });
    else if (raddPlain) sum = fill(W.sRadd[lang], { a: B0, s: sumF });
    else if (raddSpouse) sum = fill(W.sRaddSp[lang], { F });
    else if (liveT.length === 1 && (liveT[0].kind === 'asaba' || liveT[0].kind === 'both')) { const ob = blk.length + arh.length > 0, h = shortName(liveT[0].key, lang); sum = liveT[0].count === 1 ? fill(W[ob ? 'sAll1B' : 'sAll1'][lang], { h }) : fill(W[ob ? 'sAllNB' : 'sAllN'][lang], { n: liveT[0].count, h }); }
    else if (asabaOnly) sum = (hasM && hasF ? fill(W.sAllMF[lang], { h: jn(AS.map(g => nm(g, true))) }) : fill(W.sAllN[lang], { n: Wsum, h: jn(AS.map(g => shortName(g.key, lang))) }));
    else if (showZarb) sum = fill(W.sZarb[lang], { a: C, k, F });
    else if (multiStep) sum = fill(W.sTas[lang], { a: B0, F });
    else if (remB > 0) sum = fill(W.sRest[lang], { r: remB, hs: lang === 'ur' ? (remB === 1 ? 'حصہ' : 'حصے') : (remB === 1 ? 'hissa' : 'hisse'), mil: lang === 'ur' ? (remB === 1 ? 'ملا' : 'ملے') : (remB === 1 ? 'mila' : 'mile'), h: jn(cols.filter(g => g.kind === 'asaba' || g.kind === 'both').map(g => shortName(g.key, lang))) });
    else sum = W.sExact[lang];
    // Ustad sahib (20 Dec): farz ma'a ta'seeb (baap/dada) ki wazahat
    if (remB > 0 && !showZarb && !multiStep && !awl) units.filter(u => u.b && u.cols.length === 1 && ['ab', 'jadd', 'ab_ab_ab'].includes(u.cols[0].key)).forEach(u => { sum += ' ' + fill(W.sBoth[lang], { h: shortName(u.cols[0].key, lang), a: u.a, b: u.b, t: u.a + u.b }); });
    if (showZarb && (awl || raddPlain)) sum += ' ' + fill(W.sZarb2[lang], { a: C, k, F });
    if (!(liveT.length === 1 && (liveT[0].kind === 'asaba' || liveT[0].kind === 'both'))) { if (blk.length) sum += fill(W.sBlk[lang], { x: jn(blk) }); if (arh.length) sum += fill(W.sArh[lang], { x: jn(arh) }); }
    if (mhL.length) sum += fill(W[mzhH ? 'sMhK' : 'sMhM'][lang], { x: jn(mhL.map(g => nm(g, true))) });
    const maxC = Math.max(30, Math.floor((Wd - 70) / (UR ? 6.6 : rtl ? 8.2 : 7.6)));
    const lines = []; let cur = '';
    (sum.match(/«[^»]*»\S*|\S+/g) || []).forEach(w => { if ((cur + ' ' + w).trim().length > maxC && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
    if (cur) lines.push(cur);
    if (lines.length > 1 && lines[lines.length - 1].length < 12) { const last = lines.pop(); lines[lines.length - 1] += ' ' + last; }   // akela chhota tukra pichli line mein
    y += 18; o += `<line x1="40" y1="${y}" x2="${Wd - 40}" y2="${y}" stroke="#e3e8f1" stroke-width="1.5"/>`;
    const qt = t => esc(t).replace(/«([^»]*[\u064B-\u0652][^»]*)»/g, (m0, a) => `«<tspan${QF}>${a}</tspan>»`);   // ayat/Arabic ibarat Al Qalam mein
    // Ustad sahib (20 Dec): ibarat mein har adad khoob numayan, dono taraf faasla
    const nfs = Math.round(zU(16, 21, 19) * 1.35), numHL = t => t.replace(/\d+(?:[\/+]\d+)*/g, d => `<tspan${NF} font-size="${nfs}" font-weight="700" fill="#b5541b">\u00A0${d}\u00A0</tspan>`);
    lines.forEach(l => { y += zU(30, 36, 36); o += `<text x="${Wd / 2}" y="${y}" font-size="${zU(16, 21, 19)}" text-anchor="middle" fill="#3b4660"${/^[\x00-\x7F]*$/.test(l) && UR ? NF : ''}>${numHL(qt(l))}</text>`; });
    y += 22;
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Wd}" height="${y}" viewBox="0 0 ${Wd} ${y}" font-family="${font}" fill="#1f4fa8" direction="${rtl ? 'rtl' : 'ltr'}">` +
      `<rect x="2" y="2" width="${Wd - 4}" height="${y - 4}" rx="14" fill="#fff" stroke="#c9d3e3" stroke-width="2"/>` +
      `<line x1="${rtl ? Wd - 18 : 18}" y1="14" x2="${rtl ? Wd - 18 : 18}" y2="${y - 14}" stroke="#2e7d4f" stroke-width="3"/>` + o + `</svg>`;
    // Ustad sahib (20 Dec): Urdu/Arabi khat mein bold nahi — sirf adad (Segoe/Noto Sans) bold rahein
    if (rtl) svg = svg.replace(/<text([^>]*)>/g, m => /Segoe UI/.test(m) ? m : m.replace(' font-weight="700"', ''))
                      .replace(/<tspan([^>]*Segoe UI[^>]*)>/g, m => /font-weight/.test(m) ? m : m.replace('<tspan', '<tspan font-weight="700"'));

    // 6. Aasaan qadam
    const st = [], P = (key, p) => st.push(fill(S[key][lang], p));
    const whyTxt = g => g.why.map(w => ((WHY || {})[w] || {})[lang] || w).join(' · ');
    P('heirs', { x: r.groups.map(g => nm(g, true)).join(sep) });
    cols.filter(g => g.kind === 'blocked').forEach(g => g.mahroom ? P(g.mzhH ? 'mhStepK' : 'mhStepM', { h: nm(g, true) }) : P(g.why.some(w => w.endsWith('_zawil_arham')) ? 'blockedA' : 'blocked', { h: nm(g), why: whyTxt(g) }));
    cols.forEach(g => {
      const f = E.str(g.furz), fn = g.why.includes('mother_third_of_rest') ? W.thBaqi[lang] : ((FN[f] || {})[lang] || f);
      if (isAK(g)) { const G = grpOf(g); if (g === G.cols[0]) P('akh', { h: G.cols.map(x => nm(x, true)).join(' + '), n: FN[G.frac][lang], f: ltr(G.frac) }); return; }
      if (g.kind === 'furz' || g.kind === 'radd' || g.kind === 'fallback') P('furz', { h: (lang === 'ur' && g.count > 1 && OBL_UR[g.key]) ? g.count + '\u2002' + OBL_UR[g.key] : nm(g, true), n: fn, f: ltr(f) });
      else if (g.kind === 'both') P('both', { h: nm(g) });
      else if (g.kind === 'asaba') {
        const sx = E.HEIRS[g.key].sex;
        P(sx === 'f' && hasM ? 'bilghair' : (sx === 'f' && (g.key === 'ukht' || g.key === 'ukht_ab') && !hasM ? 'maalghair' : 'asaba'), { h: nm(g, true) });
      }
    });
    if (asabaOnly) {
      const wTxt = AS.map(g => nm(g, true) + ' ' + U(wt(g) * g.count, lang)).join(' + ') + ' = ' + U(Wsum, lang);
      P('baseAs', { w: wTxt, b: ltr(B0) });
    } else {
      const fr = [...new Set(furzCols.map(g => isAK(g) ? grpOf(g).frac : E.str(g.furz)))];
      if (fr.length === 1) P('base1', { f: ltr(fr[0]), b: ltr(B0) });
      else P('baseN', { fs: fr.map(ltr).join(sep), b: ltr(B0) });
      const ib = furzCols.filter(g => !isAK(g)).map(g => nm(g, true) + ': ' + U(fin(g), lang));
      GR.forEach(G => ib.push(G.cols.map(g => nm(g, true)).join(' + ') + ': ' + U(G.v, lang)));
      P('inBase', { b: ltr(B0), x: ib.join(sep) });
      if (awl) P('awl', { s: ltr(r.awlBase), b: ltr(B0) });
      else if (AS.length || cols.some(g => g.kind === 'both')) {
        const who = cols.filter(g => g.kind === 'asaba' || g.kind === 'both').map(g => nm(g)).join(' + ');
        P('residue', { r: ltr(B0 + ' − ' + sumF + ' = ' + remB) + ' ' + uw(remB, lang), h: who });
      } else if (raddPlain) P('radd', { s: ltr(sumF), b: ltr(B0), l: U(B0 - sumF, lang) });
      else if (raddSpouse) P('raddSp', {});
      else if (cols.some(g => g.kind === 'fallback')) P('spOnly', { h: nm(cols.find(g => g.kind === 'fallback')) });
    }
    if (showZarb) {
      const who = culprits.map(u => u.cols.map(g => nm(g)).join(' + ')).join(sep);
      const u0 = culprits[0];
      const wTxt = u0.asaba && hasM && hasF ? cols.filter(g => g.kind === 'asaba').map(g => nm(g, true) + ' ' + U(wt(g) * g.count, lang)).join(' + ') + ' = ' + U(Wsum, lang) : U(u0.heads, lang);
      P('zarb', { who, v: U(u0.v, lang), w: wTxt, k: ltr(k), eq: ltr(C + ' × ' + k + ' = ' + F) + ' ' + uw(F, lang) });
    }
    const live = cols.filter(g => g.kind !== 'blocked');
    P('final', { F: ltr(F), x: live.map(g => nm(g, true) + ': ' + U(finalVal(g), lang)).join(sep) });
    const multi = live.filter(g => g.count > 1);
    if (multi.length) P('each', { x: multi.map(g => shortName(g.key, lang) + ' ' + ltr(finalVal(g) / g.count + '/' + F) + ' (' + fill(S.eachOf[lang], { F: ltr(F), n: U(finalVal(g) / g.count, lang) }) + ')').join(sep) });
    P('check', { eq: ltr(live.map(g => finalVal(g)).join(' + ') + ' = ' + F) + ' ' + uw(F, lang) + ' ✓' });
    if (tarka) {
      const amt = g => mny(tarka, finalVal(g), F);
      P('money', { x: live.map(g => nm(g, true) + ' ' + ltr(amt(g)) + (g.count > 1 ? ' — ' + ltr(mny(tarka, finalVal(g), F * g.count) + ' × ' + g.count) : '')).join(sep) });
    }
    // 7. Jawab — mukammal jumlon mein (fatwa ke andaaz par), point ba point
    const full = k => E.HEIRS[k][lang];
    const verb = n => ({ ro: n === 1 ? 'milega' : 'milenge', ur: n === 1 ? 'ملے گا' : 'ملیں گے', en: '', ar: '' })[lang];
    const money2 = x => x.toLocaleString('en-US', { maximumFractionDigits: 2 });
    const jP = [], jT = [];
    const ofF = F > 1 ? fill(S.jOf[lang], { F: ltr(F) }) : '';
    const order2 = r.groups.slice().sort((a, b) => (a.blocked || isZ(a.share) ? 1 : 0) - (b.blocked || isZ(b.share) ? 1 : 0));
    order2.forEach(g => {
      const plN = PLURAL[g.key] ? (lang === 'ro' ? PLURAL[g.key].ro.replace(/^./, c => c.toUpperCase()) : PLURAL[g.key][lang]) : full(g.key);
      const hN = g.count > 1 ? g.count + '\u2002' + plN : full(g.key);
      const h = g.count > 1 ? g.count + '\u2002' + (lang === 'ur' && OBL_UR[g.key] ? OBL_UR[g.key] : plN) : full(g.key);
      const w = fill(S.jWhy[lang], { w: whyTxt(g) });
      if (g.mahroom) { jP.push(fill(S[g.mzhH ? 'jMhK' : 'jMhM'][lang], { h })); return; }
      if (g.kind === 'blocked' || isZ(g.share)) { jP.push(fill((g.why.some(w => w.endsWith('_zawil_arham')) ? S.jArham : S.jNone)[lang], { h }) + ' ' + w); return; }
      const tot = finalVal(g), each = tot / g.count;
      const solo = liveT.length === 1 && (g.kind === 'asaba' || g.kind === 'both');
      let line = solo ? fill((g.count > 1 ? S.jAllN : S.jAll1)[lang], { h: hN, f: ltr('1/' + g.count) })
        : g.count > 1
        ? fill(S.jMany[lang], { h, n: U(tot, lang), v: verb(tot), e: U(each, lang), f: ltr(each + '/' + F), of: ofF })
        : fill(S.jOne[lang], { h, n: U(tot, lang), v: verb(tot), f: ltr(tot + '/' + F), of: ofF });
      if (PCT) line += ' ' + (g.count > 1 ? fill(S.jPctN[lang], { p: ltr(pf(tot / F * 100)), e: ltr(pf(each / F * 100)) }) : fill(S.jPct1[lang], { p: ltr(pf(tot / F * 100)) }));
      line += ' ' + w;
      if (tarka) line += ' ' + fill(S.jAmt[lang], { a: ltr(mny(tarka, tot, F) + (g.count > 1 ? ' — ' + mny(tarka, tot, F * g.count) + ' × ' + g.count : '')) });
      jP.push(line.replace(/\s+/g, ' '));
      jT.push(full(g.key) + ' ' + ltr(g.count + ' × ' + each + ' = ' + tot));
    });
    const soloG = liveT.length === 1 && (liveT[0].kind === 'asaba' || liveT[0].kind === 'both') ? liveT[0] : null;
    const huqL = S.jHuq[lang].map(x => fill(x, { F: ltr(F) }));
    if (soloG) huqL[3] = fill((soloG.count > 1 ? S.jHuqAllN : S.jHuqAll1)[lang], { h: soloG.count > 1 ? soloG.count + '\u2002' + (lang === 'ur' && OBL_UR[soloG.key] ? OBL_UR[soloG.key] : PLURAL[soloG.key] ? PLURAL[soloG.key][lang] : full(soloG.key)) : full(soloG.key) });
    const answer = { head: 'الجواب حامداً ومصلياً', intro: fill(S.jIntro[lang], { F: ltr(F) }), lead: S.jLead[lang], huq: huqL, points: jP,
      detail: soloG ? '' : S.jDet[lang] + ': ' + jT.join(' · ') + ' · ' + S.jTot[lang] + ' ' + ltr(F), close: S.jClose[lang] };
    answer.note = awl ? fill(S.awl[lang], { s: ltr(r.awlBase), b: ltr(B0) }) : raddPlain ? fill(S.radd[lang], { s: ltr(sumF), b: ltr(B0), l: U(B0 - sumF, lang) }) : raddSpouse ? S.raddSp[lang] : '';
    const strip = x => x.replace(/<[^>]+>/g, '');
    answer.text = [answer.head, strip(answer.lead), ...answer.huq.map(x => '• ' + strip(x)), ...(answer.note ? ['(' + strip(answer.note) + ')'] : []), ...answer.points.map((x, i) => (i + 1) + '. ' + strip(x)), ...(answer.detail ? [strip(answer.detail)] : []), answer.close].join('\n');

    return { ok: true, mode: radd1 ? 'radd1' : mode, svg, steps: st, answer, F, C, k, B0, cols: cols.map(g => ({ key: g.key, kind: g.kind, final: finalVal(g) })) };
  }

  // Raqam: ashariya (1.33) + kitab ki tarah mixed kasr (1 1/3) jab poora na ho
  function mny(tarka, n, d) {
    const x = tarka * n / d, dec = x.toLocaleString('en-US', { maximumFractionDigits: 2 });
    const s = String(tarka); const p = s.includes('.') ? Math.pow(10, s.split('.')[1].length) : 1;
    let a = Math.round(tarka * p) * n, b = p * d; const g = (u, v) => v ? g(v, u % v) : u; const G = g(Math.abs(a), b) || 1; a /= G; b /= G;
    if (b === 1 || b > 1000 || !Number.isFinite(a)) return dec;
    const w = Math.floor(a / b), r = a - w * b;
    return dec + ' (' + (w ? w + ' ' : '') + r + '/' + b + ')';
  }

  const api = { build, W, shortName, mny };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MeeraasTakhti = api;
})(typeof self !== 'undefined' ? self : this);
