/*!
 * Nisf-ul-Ilm (نصف العلم) — Meeraas Aasan
 * © 2026 Muhammad Khalid Khan (محمد خالد خان). All rights reserved.
 * Asatiza-e-kiram (ijazat ke saath): Maulana Muhammad Zuhair Rohani Bazi · Maulana Dr. Abid Jamshed (hafizahumallah ta’ala)
 * Is code ki naqal, tabdeeli, ya kisi aur naam se chalana bagair likhit ijazat mana hai. Dekhein: App-Nisf-ul-Ilm/LICENSE.md
 * Copying, modifying or republishing this code without written permission is not allowed. See App-Nisf-ul-Ilm/LICENSE.md
 */
/* Nisf-ul-Ilm — Meeraas engine v0.3 (Hanafi / Al-Siraji)
 * Day 1-12 ke qawaid (v0.2: parpota + poti ke 6 ahwal · v0.3: haqiqi bhai/behan, asaba ma'al-ghair). Hisse hamesha FRACTION mein (decimal nahi).
 * Input:  { zauj, zauja, ibn, bint, ibn_ibn, bint_ibn, ibn_ibn_ibn, ab, umm, jadd, akh, ukht, akh_ab, ukht_ab, akh_umm, ukht_umm } — har waris ki ginti
 * Output: { status, groups[], aslMasla, mukhtasar, tasheeh, steps[], flags[] }
 * D16 (v0.10): asabat ke 4 darje — bhateeje, bhai ke pote, chacha, chacha zad, chacha ke pote (haqiqi/allati) · bhateeji/phuphi zawil arham.
 * Abhi nahi (⏳): awl ke poore qawaid,
 *   munasakha, zawil arham, hamal, mafqood.  (umariyyatain D14 se shamil)
 * Zer-e-nigrani: Maulana Muhammad Zuhair Rohani Bazi (hafizahullah ta’ala) · Tayyar karda: Muhammad Khalid Khan — taleemi madad, fatwa nahi.
 */
(function (root) {
  'use strict';

  // ---------- Fraction ----------
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function F(n, d) {
    if (d === undefined) d = 1;
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    return { n: n / g, d: d / g };
  }
  const Z = F(0), ONE = F(1);
  const add = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d);
  const sub = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d);
  const mul = (a, b) => F(a.n * b.n, a.d * b.d);
  const div = (a, b) => F(a.n * b.d, a.d * b.n);
  const cmp = (a, b) => a.n * b.d - b.n * a.d;
  const isZero = a => a.n === 0;
  const str = a => a.d === 1 ? String(a.n) : a.n + '/' + a.d;

  // ---------- Waris ki fehrist (4 zabanein) ----------
  const HEIRS = {
    zauj:     { ur: 'زوج (خاوند)',       ro: 'Zauj (khawand)',       en: 'Husband',              ar: 'الزوج',          sex: 'm', nasabi: false },
    zauja:    { ur: 'زوجہ (بیوی)',        ro: 'Zauja (biwi)',         en: 'Wife',                 ar: 'الزوجة',         sex: 'f', nasabi: false },
    ibn:      { ur: 'ابن (بیٹا)',          ro: 'Ibn (beta)',           en: 'Son',                  ar: 'الابن',          sex: 'm', nasabi: true },
    bint:     { ur: 'بنت (بیٹی)',          ro: 'Bint (beti)',          en: 'Daughter',             ar: 'البنت',          sex: 'f', nasabi: true },
    ibn_ibn:  { ur: 'ابن الابن (پوتا)',    ro: 'Ibn-ul-ibn (pota)',    en: "Son's son",            ar: 'ابن الابن',      sex: 'm', nasabi: true },
    bint_ibn: { ur: 'بنت الابن (پوتی)',    ro: 'Bint-ul-ibn (poti)',   en: "Son's daughter",       ar: 'بنت الابن',      sex: 'f', nasabi: true },
    ibn_ibn_ibn: { ur: 'ابن ابن الابن (پڑپوتا)', ro: 'Ibn ibn-il-ibn (parpota)', en: "Son's son's son", ar: 'ابن ابن الابن', sex: 'm', nasabi: true },
    ab:       { ur: 'اب (باپ)',            ro: 'Ab (baap)',            en: 'Father',               ar: 'الأب',           sex: 'm', nasabi: true },
    umm:      { ur: 'ام (ماں)',            ro: 'Umm (maa)',            en: 'Mother',               ar: 'الأم',           sex: 'f', nasabi: true },
    jadd:     { ur: 'اب الاب (دادا)',      ro: 'Ab-ul-ab (dada)',      en: 'Paternal grandfather', ar: 'أبو الأب',    sex: 'm', nasabi: true },
    ab_ab_ab: { ur: 'اب اب الاب (پردادا)', ro: 'Ab ab-il-ab (pardada)', en: 'Paternal great-grandfather', ar: 'أبو أبي الأب', sex: 'm', nasabi: true, max: 1 },
    jadda_ab:  { ur: 'ام الاب (دادی)',     ro: 'Umm-ul-ab (dadi)',     en: 'Paternal grandmother', ar: 'أم الأب',        sex: 'f', nasabi: true, max: 1 },
    ab_umm:    { ur: 'اب الام (نانا)',     ro: 'Ab-ul-umm (nana)',     en: 'Maternal grandfather', ar: 'أبو الأم',       sex: 'm', nasabi: true, max: 1, arham: true },
    jadda_umm: { ur: 'ام الام (نانی)',     ro: 'Umm-ul-umm (nani)',    en: 'Maternal grandmother', ar: 'أم الأم',        sex: 'f', nasabi: true, max: 1 },
    jadda_jadd: { ur: 'ام الجد (پردادی)',  ro: 'Umm-ul-jadd (pardadi)', en: "Grandfather's mother", ar: 'أم الجد',       sex: 'f', nasabi: true, max: 1 },
    jadda_umm_ab: { ur: 'ام ام الاب (دادی کی ماں)', ro: 'Umm umm-il-ab (dadi ki maa)', en: "Grandmother's mother (paternal)", ar: 'أم أم الأب', sex: 'f', nasabi: true, max: 1 },
    jadda_umm_umm: { ur: 'ام ام الام (پرنانی)', ro: 'Umm umm-il-umm (parnani)', en: "Grandmother's mother (maternal)", ar: 'أم أم الأم', sex: 'f', nasabi: true, max: 1 },
    akh:      { ur: 'حقیقی بھائی',         ro: 'Haqiqi bhai',          en: 'Full brother',         ar: 'الأخ الشقيق',    sex: 'm', nasabi: true },
    ukht:     { ur: 'حقیقی بہن',          ro: 'Haqiqi behan',         en: 'Full sister',          ar: 'الأخت الشقيقة',  sex: 'f', nasabi: true },
    akh_ab:   { ur: 'علاتی بھائی',        ro: 'Allati bhai',          en: 'Paternal half-brother', ar: 'الأخ لأب',      sex: 'm', nasabi: true },
    ukht_ab:  { ur: 'علاتی بہن',         ro: 'Allati behan',         en: 'Paternal half-sister', ar: 'الأخت لأب',      sex: 'f', nasabi: true },
    ibn_akh:  { ur: 'ابن الاخ (حقیقی بھتیجا)', ro: 'Ibn-ul-akh (haqiqi bhateeja)', en: "Full brother's son", ar: 'ابن الأخ الشقيق', sex: 'm', nasabi: true },
    // D16 — asaba bi-nafsihi ka teesra aur chautha darja (jaz-ul-ab · jaz-ul-jadd)
    ibn_akh_ab: { ur: 'ابن الاخ لاب (علاتی بھتیجا)', ro: 'Ibn-ul-akh li-ab (allati bhateeja)', en: "Paternal half-brother's son", ar: 'ابن الأخ لأب', sex: 'm', nasabi: true },
    ibn_ibn_akh: { ur: 'ابن ابن الاخ (حقیقی بھائی کا پوتا)', ro: 'Ibn ibn-il-akh (haqiqi bhai ka pota)', en: "Full brother's son's son", ar: 'ابن ابن الأخ الشقيق', sex: 'm', nasabi: true },
    ibn_ibn_akh_ab: { ur: 'ابن ابن الاخ لاب (علاتی بھائی کا پوتا)', ro: 'Ibn ibn-il-akh li-ab (allati bhai ka pota)', en: "Paternal half-brother's son's son", ar: 'ابن ابن الأخ لأب', sex: 'm', nasabi: true },
    amm:      { ur: 'عم (حقیقی چچا)',      ro: 'Amm (haqiqi chacha)',  en: 'Full paternal uncle',  ar: 'العم الشقيق',    sex: 'm', nasabi: true },
    amm_ab:   { ur: 'عم لاب (علاتی چچا)',  ro: 'Amm li-ab (allati chacha)', en: 'Paternal half-uncle', ar: 'العم لأب',     sex: 'm', nasabi: true },
    ibn_amm:  { ur: 'ابن العم (حقیقی چچا زاد بھائی)', ro: 'Ibn-ul-amm (haqiqi chacha zad bhai)', en: "Full paternal uncle's son", ar: 'ابن العم الشقيق', sex: 'm', nasabi: true },
    ibn_amm_ab: { ur: 'ابن العم لاب (علاتی چچا زاد بھائی)', ro: 'Ibn-ul-amm li-ab (allati chacha zad bhai)', en: "Paternal half-uncle's son", ar: 'ابن العم لأب', sex: 'm', nasabi: true },
    ibn_ibn_amm: { ur: 'ابن ابن العم (حقیقی چچا کا پوتا)', ro: 'Ibn ibn-il-amm (haqiqi chacha ka pota)', en: "Full paternal uncle's son's son", ar: 'ابن ابن العم الشقيق', sex: 'm', nasabi: true },
    ibn_ibn_amm_ab: { ur: 'ابن ابن العم لاب (علاتی چچا کا پوتا)', ro: 'Ibn ibn-il-amm li-ab (allati chacha ka pota)', en: "Paternal half-uncle's son's son", ar: 'ابن ابن العم لأب', sex: 'm', nasabi: true },
    bint_ukht: { ur: 'بنت الاخت (بھانجی)', ro: 'Bint-ul-ukht (bhanji)', en: "Sister's daughter",   ar: 'بنت الأخت',      sex: 'f', nasabi: true, arham: true },
    bint_akh: { ur: 'بنت الاخ (بھتیجی)',   ro: 'Bint-ul-akh (bhateeji)', en: "Brother's daughter",  ar: 'بنت الأخ',       sex: 'f', nasabi: true, arham: true },
    amma:     { ur: 'عمہ (پھوپھی)',        ro: 'Amma (phuphi)',        en: 'Paternal aunt',        ar: 'العمة',          sex: 'f', nasabi: true, arham: true },
    akh_umm:  { ur: 'اخیافی بھائی',       ro: 'Akhyafi bhai',         en: 'Maternal brother',     ar: 'الأخ لأم',       sex: 'm', nasabi: true },
    ukht_umm: { ur: 'اخیافی بہن',         ro: 'Akhyafi behan',        en: 'Maternal sister',      ar: 'الأخت لأم',      sex: 'f', nasabi: true }
  };

  // ---------- Hisaab ----------
  const SINGLE = ['zauj', 'ab', 'umm', 'jadd', 'ab_ab_ab', 'jadda_ab', 'jadda_umm', 'jadda_jadd', 'jadda_umm_ab', 'jadda_umm_umm', 'ab_umm'];
  function maxOf(k) { return (HEIRS[k] && HEIRS[k].max) || (SINGLE.includes(k) ? 1 : (k === 'zauja' ? 4 : 50)); }

  // Pardada (ab ab-il-ab) — jadd-e-saheeh «وإن علا»: baap aur dada na hon to bilkul dada ki tarah; warna mahjoob (qurb)
  // opts (ikhtiyari): { mChild, mSib } — Hazrat Ibn Mas'ud ka mazhab: mahroom (kafir/qatil) waris hajb-e-nuqsan karta hai (miyan/biwi aur maa ka hissa kam)
  function solve(input, opts) {
    const n = Math.floor(Number(input && input.ab_ab_ab) || 0);
    if (n <= 0) return solveCore(input, opts);
    const rest = Object.assign({}, input); delete rest.ab_ab_ab;
    const closer = (rest.ab > 0) ? 'ab' : (rest.jadd > 0) ? 'jadd' : null;
    if (closer) {
      const r = solveCore(rest, opts); if (r.status !== 'ok') return r;
      r.groups.push({ key: 'ab_ab_ab', name: HEIRS.ab_ab_ab, count: 1, blocked: true, share: F(0, 1), perHead: F(0, 1), why: [closer === 'ab' ? 'pardada_blocked_father' : 'pardada_blocked_dada'], furz: F(0, 1), furzAwl: F(0, 1), furzInAsl: F(0, 1), extra: F(0, 1), extraKind: '', inMukhtasar: 0, inTasheeh: 0, perHeadInTasheeh: 0 });
      return r;
    }
    rest.jadd = 1;
    const r = solveCore(rest, opts); if (r.status !== 'ok') return r;
    r.groups.forEach(g => { if (g.key === 'jadd') { g.key = 'ab_ab_ab'; g.name = HEIRS.ab_ab_ab; g.why.unshift('pardada_as_jadd'); } });
    r.flags.push('pardada');
    return r;
  }

  function solveCore(input, opts) {
    const pC = !!(opts && opts.mChild), pS = (opts && Math.floor(opts.mSib)) || 0;   // Ibn Mas'ud: mahroom aulad / mahroom bhai behan
    const h = {};
    for (const k of Object.keys(input)) {
      if (!HEIRS[k]) return { status: 'unsupported', heir: k, steps: ['⏳ "' + k + '" abhi engine mein nahi (course mein aage aayega)'] };
      // hifazat: sirf poore adad · had se zyada nahi (baap, maa, zauj, dada… sirf 1 · zauja 4 tak)
      const n = Math.floor(Number(input[k]) || 0);
      if (n > 0) h[k] = Math.min(n, maxOf(k));
    }
    if (h.zauj && h.zauja) return { status: 'invalid', reason: 'bothSpouse', steps: ['Zauj aur zauja dono ek saath nahi ho sakte'] };
    const c = k => h[k] || 0;
    const steps = [], flags = [], stepKeys = [];
    const S = (k, p) => stepKeys.push({ k, p: p || {} });
    const g = {};   // group: { count, furz, asaba(bool), weight(for 2:1), blocked, why[] }
    const mk = k => (g[k] = g[k] || { key: k, count: c(k), furz: Z, asaba: false, weight: 1, blocked: false, why: [] });
    Object.keys(h).forEach(mk);

    // Ta'reefat
    const hasChild = c('ibn') + c('bint') + c('ibn_ibn') + c('bint_ibn') + c('ibn_ibn_ibn') > 0;      // aulad: bila wasta ya muzakkar ke wasta se
    const hasMaleChild = c('ibn') + c('ibn_ibn') + c('ibn_ibn_ibn') > 0;
    const hasUsoolMale = c('ab') + c('jadd') > 0;                                   // akhyafi ke liye usool = baap, jadd-e-saheeh
    const siblings = c('akh_umm') + c('ukht_umm');
    const allSiblings = siblings + c('akh') + c('ukht') + c('akh_ab') + c('ukht_ab');                            // maa ke suddus ke liye — har qism ke bhai behan
    const hasFemaleChild = c('bint') + c('bint_ibn') > 0;
    steps.push('Aulad: ' + (hasChild ? 'maujood' : 'nahi') + (hasMaleChild ? ' (muzakkar bhi)' : '')); S(hasMaleChild ? 'child_male' : hasChild ? 'child_yes' : 'child_no');

    // 1. Hajb
    if (c('jadd') && c('ab')) { g.jadd.blocked = true; g.jadd.why.push('jadd_blocked_by_father'); steps.push('Jadd mahjoob — baap (wasta) zinda'); S('jadd_blocked'); }
    ['akh_umm', 'ukht_umm'].forEach(k => {
      if (c(k) && (hasChild || hasUsoolMale)) { g[k].blocked = true; g[k].why.push('akhyafi_blocked_usool_furoo'); }
    });
    if (siblings && (hasChild || hasUsoolMale)) { steps.push('Akhyafi mahjoob — usool ya furoo maujood (mayyit kalala nahi)'); S('akhyafi_blocked'); }
    if (c('ibn_ibn') && c('ibn')) { g.ibn_ibn.blocked = true; g.ibn_ibn.why.push('blocked_by_son'); }
    if (c('bint_ibn') && c('ibn')) { g.bint_ibn.blocked = true; g.bint_ibn.why.push('blocked_by_son'); }
    if (c('ibn_ibn_ibn') && (c('ibn') || c('ibn_ibn'))) { g.ibn_ibn_ibn.blocked = true; g.ibn_ibn_ibn.why.push(c('ibn') ? 'blocked_by_son' : 'blocked_by_closer_male'); }
    // Haqiqi bhai/behan (D12 haal 1): usool (baap, dada) ya muzakkar furoo → mahjoob
    ['akh', 'ukht'].forEach(k => { if (c(k) && (hasMaleChild || hasUsoolMale)) { g[k].blocked = true; g[k].why.push('full_sibling_blocked'); } });
    if ((c('akh') || c('ukht')) && (hasMaleChild || hasUsoolMale)) { steps.push('Haqiqi bhai behan mahjoob — baap/dada ya muzakkar aulad maujood'); S('full_sibling_blocked'); }
    // Allati bhai/behan (D13): haqiqi ke baad — ek waste (baap) ka rishta
    const fullSisterAsabaMaalGhair = c('ukht') && !hasMaleChild && !hasUsoolMale && !c('akh') && (c('bint') + c('bint_ibn') > 0);
    ['akh_ab', 'ukht_ab'].forEach(k => {
      if (!c(k)) return;
      if (hasMaleChild || hasUsoolMale || c('akh')) { g[k].blocked = true; g[k].why.push('allati_blocked_males'); }        // mahjoob bil-zukoor
      else if (fullSisterAsabaMaalGhair) { g[k].blocked = true; g[k].why.push('allati_blocked_sister_asaba'); }           // haqiqi behan asaba ma'al-ghair
    });
    if (c('ukht_ab') && !g.ukht_ab.blocked && c('ukht') >= 2 && !c('akh_ab')) { g.ukht_ab.blocked = true; g.ukht_ab.why.push('allati_blocked_two_sisters'); }   // sulusan poora — mahjoob bil-inath
    if (['akh_ab', 'ukht_ab'].some(k => g[k] && g[k].blocked)) { steps.push('Allati bhai/behan mahjoob'); S('allati_blocked'); }
    // Poti: 2+ betiyan → mahjoob, jab tak barabar (pota) ya neeche (parpota) koi muzakkar na ho (D11 haal 5–6)
    if (c('bint_ibn') && !c('ibn') && c('bint') >= 2 && !c('ibn_ibn') && !c('ibn_ibn_ibn')) { g.bint_ibn.blocked = true; g.bint_ibn.why.push('poti_blocked_two_daughters'); }

    // Jaddat-e-saheeha (dadi, nani) — ⏳ tajweez (Siraji: «ويسقطن كلهن بالأم، والأبويات أيضاً بالأب»)
    // Jaddat-e-saheeha (D15 — kitab ke 5 zawabit): (1) maa ke hote sab mahjoob (ittihad-e-sabab) · (2) waasta ke hote zul-waasta mahjoob
    // (baap → dadi waghaira, dada → pardadi, nani → parnani) · (3) qareeb jadda — khud mahjoob ho tab bhi — door wali ko mahjoob · (4) ek darje ki sab ek suddus mein barabar
    const JD = { jadda_ab: { lv: 1, w: ['ab'] }, jadda_umm: { lv: 1, w: [] }, jadda_jadd: { lv: 2, w: ['ab', 'jadd'] }, jadda_umm_ab: { lv: 2, w: ['ab', 'jadda_ab'] }, jadda_umm_umm: { lv: 2, w: ['jadda_umm'] } };
    const jdIn = Object.keys(JD).filter(k => c(k));
    jdIn.forEach(k => {
      const w = JD[k].w.find(x => c(x));
      if (c('umm')) { g[k].blocked = true; g[k].why.push('jadda_blocked_mother'); }
      else if (w === 'ab') { g[k].blocked = true; g[k].why.push('jadda_blocked_father'); }
      else if (w === 'jadd') { g[k].blocked = true; g[k].why.push('jadda_blocked_dada'); }
      else if (w) { g[k].blocked = true; g[k].why.push('jadda_blocked_wasta'); }
      else if (jdIn.some(o => JD[o].lv < JD[k].lv)) { g[k].blocked = true; g[k].why.push('jadda_blocked_qurb'); }
    });
    // dadi + dada: Siraji «إلا أم الأب وإن علت فإنها ترث مع الجد» — D16 class mein parha ✅ (dada dadi ka waasta nahi — baap hai)
    // Nana (ab-ul-umm) — jadd-e-fasid: zawil arham, ashab-ul-furooz ya asaba mein nahi → is hisaab mein hissa nahi
    if (c('ab_umm')) { g.ab_umm.blocked = true; g.ab_umm.arham = true; g.ab_umm.why.push('nana_zawil_arham'); flags.push('zawil_arham');
      const others = Object.keys(h).filter(k => k !== 'ab_umm' && k !== 'zauj' && k !== 'zauja');
      if (!others.length) flags.push('zawil_arham_pending'); }
    // Bhanji (bint-ul-ukht), bhateeji (bint-ul-akh), phuphi (amma) — zawil arham (D16: bhai ke saath bhi asaba bil-ghair NAHI —
    // asaba bil-ghair sirf woh 4 auratein jo zawil furooz mein hain: beti, poti, haqiqi behan, allati behan)
    const ARH = { bint_ukht: ['bhanji_zawil_arham', []], bint_akh: ['bhateeji_zawil_arham', ['ibn_akh', 'ibn_akh_ab']], amma: ['phuphi_zawil_arham', ['amm', 'amm_ab']] };
    Object.keys(ARH).forEach(k => { if (!c(k)) return; g[k].blocked = true; g[k].arham = true; g[k].why.push(ARH[k][0]); flags.push('zawil_arham');
      if (ARH[k][1].some(x => c(x))) g[k].why.push('arham_not_bil_ghair'); });
    if (Object.keys(ARH).some(k => c(k)) && !Object.keys(h).some(k => !['ab_umm', 'bint_ukht', 'bint_akh', 'amma', 'zauj', 'zauja'].includes(k))) flags.push('zawil_arham_pending');

    const live = k => g[k] && !g[k].blocked;

    // 2. Furooz
    const chS = hasChild || pC;   // Ibn Mas'ud: mahroom aulad bhi miyan/biwi ka hissa kam karti hai
    if (live('zauj')) { g.zauj.furz = chS ? F(1, 4) : F(1, 2); g.zauj.why.push(chS ? 'husband_child' : 'husband_no_child'); if (chS && !hasChild) g.zauj.why.push('mahroom_nuqsan'); }
    if (live('zauja')) { g.zauja.furz = chS ? F(1, 8) : F(1, 4); g.zauja.why.push(chS ? 'wife_child' : 'wife_no_child'); if (chS && !hasChild) g.zauja.why.push('mahroom_nuqsan'); if (c('zauja') > 1) g.zauja.why.push('wives_share_one'); }

    if (live('umm')) {
      if (hasChild || pC || allSiblings + pS >= 2) { g.umm.furz = F(1, 6); g.umm.why.push('mother_sixth'); if (!(hasChild || allSiblings >= 2)) g.umm.why.push('mahroom_nuqsan'); }
      else {
        if ((c('zauj') || c('zauja')) && c('ab')) {
          // D14: «ثلث ما يبقى بعد فرض أحد الزوجين» — zauj/zauja + maa + BAAP (dada nahi — tarafain, alaihil fatwa)
          const spouse = c('zauj') ? F(1, 2) : F(1, 4);
          g.umm.furz = mul(sub(F(1, 1), spouse), F(1, 3)); g.umm.why.push('mother_third_of_rest');
          flags.push('umariyyatain'); steps.push('Umariyyatain: maa ko zauj/zauja ke hisse ke baad baqi ka sulus'); S('umariyyatain');
        } else { g.umm.furz = F(1, 3); g.umm.why.push('mother_third'); }   // sulus-ul-kul
      }
    }

    // Baap / jadd (jo zinda ho)
    const father = live('ab') ? 'ab' : (live('jadd') ? 'jadd' : null);
    if (father) {
      if (hasMaleChild) { g[father].furz = F(1, 6); g[father].why.push('father_sixth_male_child'); }
      else if (hasChild) { g[father].furz = F(1, 6); g[father].asaba = true; g[father].why.push('father_sixth_plus_residue'); }
      else { g[father].asaba = true; g[father].why.push('father_residuary'); }
    }

    // Betiyan
    if (live('bint')) {
      if (c('ibn')) { g.bint.asaba = true; g.bint.why.push('daughter_with_son'); }
      else if (c('bint') === 1) { g.bint.furz = F(1, 2); g.bint.why.push('daughter_single'); }
      else { g.bint.furz = F(2, 3); g.bint.why.push('daughters_multi'); }
    }
    // Potiyan
    if (live('bint_ibn')) {
      if (c('ibn_ibn')) { g.bint_ibn.asaba = true; g.bint_ibn.why.push('poti_with_pota'); }   // pota ke saath asaba bil-ghair
      else if (c('bint') >= 2 && c('ibn_ibn_ibn')) { g.bint_ibn.asaba = true; g.bint_ibn.why.push('poti_with_lower_male'); }   // mahroom ho rahi thi — neeche wala muzakkar asaba bana deta hai
      else if (c('bint') === 1) { g.bint_ibn.furz = F(1, 6); g.bint_ibn.why.push('poti_takmila'); }
      else if (c('bint') === 0) {
        if (c('bint_ibn') === 1) { g.bint_ibn.furz = F(1, 2); g.bint_ibn.why.push('poti_in_place_of_daughter'); }
        else { g.bint_ibn.furz = F(2, 3); g.bint_ibn.why.push('poti_in_place_of_daughter'); }
      }
    }

    // Haqiqi behan (D12): nisf · sulusan · asaba ma'al-ghair (betiyon/potiyon ke saath) · asaba bil-ghair (bhai ke saath)
    if (live('ukht')) {
      if (c('akh')) { g.ukht.asaba = true; g.ukht.why.push('sister_with_brother'); }
      else if (hasFemaleChild) { g.ukht.asaba = true; g.ukht.why.push('sister_maal_ghair'); }
      else if (c('ukht') === 1) { g.ukht.furz = F(1, 2); g.ukht.why.push('sister_single'); }
      else { g.ukht.furz = F(2, 3); g.ukht.why.push('sisters_multi'); }
    }

    // Allati behan (D13, 7 ahwal): bil-ghair (allati bhai) · ma'al-ghair · suddus (ek haqiqi behan ke saath) · nisf · sulusan
    if (live('ukht_ab')) {
      if (c('akh_ab')) { g.ukht_ab.asaba = true; g.ukht_ab.why.push('allati_sister_with_brother'); }
      else if (hasFemaleChild) { g.ukht_ab.asaba = true; g.ukht_ab.why.push('allati_sister_maal_ghair'); }
      else if (c('ukht') === 1) { g.ukht_ab.furz = F(1, 6); g.ukht_ab.why.push('allati_sister_takmila'); }
      else if (c('ukht_ab') === 1) { g.ukht_ab.furz = F(1, 2); g.ukht_ab.why.push('allati_sister_single'); }
      else { g.ukht_ab.furz = F(2, 3); g.ukht_ab.why.push('allati_sisters_multi'); }
    }

    // Akhyafi (kalala)
    if (siblings && !(hasChild || hasUsoolMale)) {   // mayyit kalala
      const share = siblings === 1 ? F(1, 6) : F(1, 3);
      const why = siblings === 1 ? 'kalala_single_akhyafi' : 'kalala_multi_akhyafi';
      ['akh_umm', 'ukht_umm'].forEach(k => { if (live(k)) { g[k].furz = mul(share, F(c(k), siblings)); g[k].why.push(why); if (siblings > 1) g[k].why.push('akhyafi_equal'); } });
    }

    // Jaddat: dono (ya ek) ko mil kar suddus — barabar
    const jaddat = Object.keys(HEIRS).filter(k => k.startsWith('jadda_') && live(k));
    jaddat.forEach(k => { g[k].furz = F(1, 6 * jaddat.length); g[k].why.push(jaddat.length > 1 ? 'jaddat_shared_sixth' : 'jadda_sixth'); });

    // 3. Asaba (darja 1: furoo, darja 2: usool)
    let asabaKeys = [];
    if (live('ibn')) { asabaKeys = ['ibn']; g.ibn.asaba = true; g.ibn.why.push('son_residuary'); if (live('bint')) asabaKeys.push('bint'); }
    else if (live('ibn_ibn')) { asabaKeys = ['ibn_ibn']; g.ibn_ibn.asaba = true; g.ibn_ibn.why.push('grandson_residuary'); if (live('bint_ibn') && g.bint_ibn.asaba) asabaKeys.push('bint_ibn'); }
    else if (live('ibn_ibn_ibn')) { asabaKeys = ['ibn_ibn_ibn']; g.ibn_ibn_ibn.asaba = true; g.ibn_ibn_ibn.why.push('lower_grandson_residuary'); if (live('bint_ibn') && g.bint_ibn.asaba) asabaKeys.push('bint_ibn'); }
    else if (father && g[father].asaba) asabaKeys = [father];
    else if (live('akh')) { asabaKeys = ['akh']; g.akh.asaba = true; g.akh.why.push('brother_residuary'); if (live('ukht')) asabaKeys.push('ukht'); }   // darja 3
    else if (live('ukht') && g.ukht.asaba) { asabaKeys = ['ukht']; steps.push("Haqiqi behan betiyon/potiyon ke saath — asaba ma'al-ghair"); S('sister_maal_ghair'); }
    else if (live('akh_ab')) { asabaKeys = ['akh_ab']; g.akh_ab.asaba = true; g.akh_ab.why.push('allati_brother_residuary'); if (live('ukht_ab')) asabaKeys.push('ukht_ab'); }
    else if (live('ukht_ab') && g.ukht_ab.asaba) { asabaKeys = ['ukht_ab']; steps.push("Allati behan betiyon/potiyon ke saath — asaba ma'al-ghair"); S('allati_maal_ghair'); }
    // D16 — Asaba bi-nafsihi ke 4 darje: (1) jaz-ul-mayyit (2) asl-ul-mayyit (3) jaz-ul-ab (4) jaz-ul-jadd.
    // Tarjeeh: pehle DARJA · phir QURB (waaste kam) · phir QUWWAT-E-QARABAT (haqiqi = baap + maa ka rishta, allati = sirf baap).
    // ASB[k] = [darja, qurb (waaston ki ginti), quwwat (2 haqiqi · 1 allati)] — asaba ma'al-ghair behan bhai ki jagah
    const ASB = { ibn: [1, 0, 2], ibn_ibn: [1, 1, 2], ibn_ibn_ibn: [1, 2, 2], ab: [2, 0, 2], jadd: [2, 1, 2],
      akh: [3, 1, 2], ukht: [3, 1, 2], akh_ab: [3, 1, 1], ukht_ab: [3, 1, 1], ibn_akh: [3, 2, 2], ibn_akh_ab: [3, 2, 1], ibn_ibn_akh: [3, 3, 2], ibn_ibn_akh_ab: [3, 3, 1],
      amm: [4, 1, 2], amm_ab: [4, 1, 1], ibn_amm: [4, 2, 2], ibn_amm_ab: [4, 2, 1], ibn_ibn_amm: [4, 3, 2], ibn_ibn_amm_ab: [4, 3, 1] };
    const FAR = ['ibn_akh', 'ibn_akh_ab', 'ibn_ibn_akh', 'ibn_ibn_akh_ab', 'amm', 'amm_ab', 'ibn_amm', 'ibn_amm_ab', 'ibn_ibn_amm', 'ibn_ibn_amm_ab'];
    let win = asabaKeys.length ? asabaKeys[0] : father;
    FAR.forEach(k => {
      if (!c(k)) return;
      if (!win) { win = k; asabaKeys = [k]; g[k].asaba = true; g[k].why.push('far_asaba_residuary'); steps.push('Asaba (darja ' + ASB[k][0] + '): ' + HEIRS[k].ro); S('far_asaba', { heirs: [k], d: ASB[k][0] }); return; }
      const a = ASB[win], b = ASB[k];
      g[k].blocked = true; g[k].why.push(a[0] < b[0] ? 'asaba_blocked_darja' : a[1] < b[1] ? 'asaba_blocked_qurb' : 'asaba_blocked_quwwat');
    });
    asabaKeys.forEach(k => { g[k].weight = HEIRS[k].sex === 'm' && asabaKeys.length > 1 ? 2 : 1; });
    if (asabaKeys.length > 1) { steps.push('Asaba mein bhai behan — lil-zakari misl hazz al-unsayain (2:1)'); S('ratio_2_1'); }

    // 4. Asl-e-masla (furooz ke maqam ka lcm)
    let furzSum = Z, asl = 1;
    Object.values(g).forEach(x => { if (!x.blocked && !isZero(x.furz)) { furzSum = add(furzSum, x.furz); if (x.key !== 'akh_umm' && x.key !== 'ukht_umm' && !x.key.startsWith('jadda_')) asl = lcm(asl, x.furz.d); } });
    if (jaddat.length) asl = lcm(asl, 6);   // jaddat ek giroh — suddus ka maqam
    if (siblings && !(hasChild || hasUsoolMale)) asl = lcm(asl, siblings === 1 ? 6 : 3);   // akhyafi ek giroh — sulus/suddus ka maqam
    steps.push('Furooz ka majmua: ' + str(furzSum) + ' · asl-e-masla: ' + asl); S('furz_sum', { sum: str(furzSum), asl });

    // 5. Awl
    let awlBase = 0;
    if (cmp(furzSum, ONE) > 0) {
      flags.push('awl');
      const newBase = furzSum.n * (asl / furzSum.d);
      steps.push('⚠️ Awl: hisse masle se barh gaye — ' + asl + ' → ' + newBase + ' (awl ke qawaid abhi nahi padhe)'); S('awl', { from: asl, to: newBase });
      Object.values(g).forEach(x => { if (!x.blocked) { x.furz0 = x.furz; x.furz = div(x.furz, furzSum); } });
      awlBase = newBase;
      furzSum = ONE;
    }

    // 6. Baqi: asaba ya radd
    const total = {};
    Object.values(g).forEach(x => { total[x.key] = x.blocked ? Z : x.furz; });
    let rem = sub(ONE, furzSum);
    if (!isZero(rem)) {
      if (asabaKeys.length) {
        const w = asabaKeys.reduce((s, k) => s + g[k].weight * g[k].count, 0);
        asabaKeys.forEach(k => { total[k] = add(total[k], mul(rem, F(g[k].weight * g[k].count, w))); });
        steps.push('Baqi ' + str(rem) + ' asaba ko: ' + asabaKeys.map(k => HEIRS[k].ro).join(', ')); S('residue_asaba', { rem: str(rem), heirs: asabaKeys.slice() });
      } else {
        const nas = Object.values(g).filter(x => !x.blocked && HEIRS[x.key].nasabi && !isZero(x.furz));
        if (nas.length) {
          const spouse = Object.values(g).filter(x => !x.blocked && !HEIRS[x.key].nasabi).reduce((s, x) => add(s, x.furz), Z);
          const nasSum = nas.reduce((s, x) => add(s, x.furz), Z);
          const pool = sub(ONE, spouse);
          nas.forEach(x => { total[x.key] = mul(pool, div(x.furz, nasSum)); x.why.push('radd_no_asaba'); });
          flags.push('radd');
          steps.push('Asaba nahi — baqi ' + str(rem) + ' nasabi zawil furooz par radd (zaujain par nahi)'); S('radd', { rem: str(rem) });
        } else {
          const sp = Object.values(g).filter(x => !x.blocked && !HEIRS[x.key].nasabi);
          if (sp.length) { sp.forEach(x => { total[x.key] = add(total[x.key], mul(rem, div(x.furz, furzSum))); x.why.push('spouse_fallback'); }); flags.push('spouse_fallback'); steps.push('Koi aur waris nahi — baqi zauj/zauja ko (bait-ul-mal ki jagah, aaj kal)'); S('spouse_fallback'); }
        }
      }
    }

    // 7. Natija: group, fi kas, mukhtasar, tasheeh
    const groups = Object.values(g).map(x => ({
      key: x.key, name: HEIRS[x.key], count: x.count, blocked: x.blocked,
      share: total[x.key], perHead: x.blocked ? Z : div(total[x.key], F(x.count)), why: x.why,
      furz: x.blocked ? Z : (x.furz0 || x.furz),                      // muqarrar hissa (farz) — asal, awl se pehle
      furzAwl: x.blocked ? Z : x.furz,                                // awl ke baad (awl na ho to wahi)
      furzInAsl: x.blocked ? Z : mul(x.furz0 || x.furz, F(asl)),        // asl-e-masla mein farz ke hisse
      extra: x.blocked ? Z : sub(total[x.key], x.furz),               // farz ke baad mazeed
      extraKind: asabaKeys.includes(x.key) ? 'asaba' : (x.why.includes('radd_no_asaba') ? 'radd' : (x.why.includes('spouse_fallback') ? 'baqi' : ''))
    }));
    const live2 = groups.filter(x => !x.blocked && !isZero(x.share));
    const mukhtasar = live2.reduce((b, x) => lcm(b, x.share.d), 1);
    let tasheeh = 1;
    live2.forEach(x => {
      tasheeh = lcm(tasheeh, x.perHead.d);
    });
    groups.forEach(x => {
      x.inMukhtasar = x.blocked ? 0 : mul(x.share, F(mukhtasar)).n;
      x.inTasheeh = x.blocked ? 0 : mul(x.share, F(tasheeh)).n;
      x.perHeadInTasheeh = x.blocked ? 0 : mul(x.perHead, F(tasheeh)).n;
    });
    if (pC || pS) flags.push('ibn_masud');
    return { status: 'ok', groups, aslMasla: asl, awlBase, mukhtasar, tasheeh, steps, stepKeys, flags, hasChild };
  }

  const api = { solve, HEIRS, F, str, cmp, maxOf, version: '0.10.0 (Day 1-16, takhti, umariyyatain, jaddat, asabat)' };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MeeraasEngine = api;
})(typeof self !== 'undefined' ? self : this);
