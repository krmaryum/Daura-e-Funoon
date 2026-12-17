/* ahwal.js — Warison ke ahwal (Siraji · Daura-e-Funoon, Day 1–14)
 * Har waris ke saare ahwal, aur kaunsa haal is sawal mein laagu hua (engine ki `why` keys se).
 * Istemaal: MeeraasAhwal.render(heirKeys, groups, lang) → HTML · test.html aur ahwal.html dono mein.
 * Tayyar karda: Muhammad Khalid Khan
 */
(function (root) {
  const T = (ro, ur, en) => ({ ro, ur, en });
  // har haal: n (naam), k (kab), w (engine ki why keys jo is haal ko dikhati hain)
  const H = (n, k, w) => ({ n, k, w: w || [] });

  const AHWAL = {
    zauj: { day: 10, src: T('Zauj (khawand) — 2 ahwal', 'زوج (خاوند) — 2 احوال', 'Husband — 2 cases'), list: [
      H(T('Nisf (1/2)', 'نصف (1/2)', 'Half (1/2)'), T('Biwi (mayyit) ki aulad na ho — beta, beti, pota, poti', 'بیوی (میت) کی اولاد نہ ہو — بیٹا، بیٹی، پوتا، پوتی', 'the deceased wife has no child or son\'s child'), ['husband_no_child']),
      H(T('Rub\' (1/4)', 'ربع (1/4)', 'Quarter (1/4)'), T('Aulad ho (kisi bhi qism ki, neeche tak)', 'اولاد ہو (کسی بھی قسم کی، نیچے تک)', 'there is a child or son\'s child'), ['husband_child'])] },
    zauja: { day: 10, src: T('Zauja (biwi) — 2 ahwal', 'زوجہ (بیوی) — 2 احوال', 'Wife — 2 cases'), list: [
      H(T('Rub\' (1/4)', 'ربع (1/4)', 'Quarter (1/4)'), T('Khawand ki aulad na ho · kai biwiyan ho to yahi hissa sab mein barabar', 'خاوند کی اولاد نہ ہو · کئی بیویاں ہوں تو یہی حصہ سب میں برابر', 'the husband has no child · several wives share it equally'), ['wife_no_child']),
      H(T('Sumun (1/8)', 'ثمن (1/8)', 'Eighth (1/8)'), T('Aulad ho', 'اولاد ہو', 'there is a child'), ['wife_child'])] },
    ab: { day: 7, src: T('Ab (baap) — 3 ahwal', 'اب (باپ) — 3 احوال', 'Father — 3 cases'), list: [
      H(T('Farz mutlaq: suddus (1/6)', 'فرضِ مطلق: سدس (1/6)', 'Fixed share only: 1/6'), T('Mayyit ka beta ya pota (muzakkar aulad) ho', 'میت کا بیٹا یا پوتا (مذکر اولاد) ہو', 'there is a son or son\'s son'), ['father_sixth_male_child']),
      H(T('Farz + asaba: suddus + baqi', 'فرض اور تعصیب: سدس + باقی', 'Share and residue: 1/6 + remainder'), T('Sirf beti/poti (muannas aulad) ho', 'صرف بیٹی/پوتی (مؤنث اولاد) ہو', 'only daughters / son\'s daughters'), ['father_sixth_plus_residue']),
      H(T('Asaba mahza: baqi sara', 'تعصیبِ محض: باقی سارا', 'Residuary only: all the remainder'), T('Koi aulad na ho', 'کوئی اولاد نہ ہو', 'no child at all'), ['father_residuary'])] },
    jadd: { day: 8, src: T('Jadd-e-saheeh (dada) — 4 ahwal', 'جدِ صحیح (دادا) — 4 احوال', 'True grandfather — 4 cases'), list: [
      H(T('Mahjoob', 'محجوب', 'Excluded'), T('Baap zinda ho', 'باپ زندہ ہو', 'the father is alive'), ['jadd_blocked_by_father']),
      H(T('Suddus (1/6)', 'سدس (1/6)', '1/6'), T('Baap na ho · beta/pota ho', 'باپ نہ ہو · بیٹا/پوتا ہو', 'no father · a son or son\'s son'), ['father_sixth_male_child']),
      H(T('Suddus + baqi', 'سدس + باقی', '1/6 + remainder'), T('Baap na ho · sirf beti/poti', 'باپ نہ ہو · صرف بیٹی/پوتی', 'no father · only daughters'), ['father_sixth_plus_residue']),
      H(T('Asaba — baqi sara', 'عصبہ — باقی سارا', 'Residuary — all the remainder'), T('Baap aur aulad dono na hon · bhai behan bhi dada se mahjoob (Imam Abu Hanifa, alaihil fatwa)', 'باپ اور اولاد دونوں نہ ہوں · بہن بھائی بھی دادا سے محجوب (امام ابو حنیفہ، علیہ الفتویٰ)', 'no father, no child · siblings are excluded by him (Abu Hanifa, fatwa view)'), ['father_residuary'])] },
    umm: { day: 14, src: T('Umm (maa) — 3 ahwal', 'ام (ماں) — 3 احوال', 'Mother — 3 cases'), list: [
      H(T('Suddus (1/6)', 'سدس (1/6)', '1/6'), T('Aulad (pota, poti tak) ho · ya kisi bhi qism ke 2+ bhai behan', 'اولاد (پوتا، پوتی تک) ہو · یا کسی بھی قسم کے 2+ بہن بھائی', 'a child (incl. son\'s child) · or 2+ siblings of any kind'), ['mother_sixth']),
      H(T('Sulus-e-baqi (umariyyatain)', 'ثلثِ باقی (عمریتین)', 'One-third of the rest (ʿUmariyyatān)'), T('Baap + zauj/zauja ke saath: zauj+abawain 6: 3·1·2 · zauja+abawain 4: 1·1·2', 'باپ اور زوج/زوجہ کے ساتھ: زوج+ابوین <bdi dir="ltr">6: 3·1·2</bdi> · زوجہ+ابوین <bdi dir="ltr">4: 1·1·2</bdi>', 'with the father and a spouse: H+parents 6: 3·1·2 · W+parents 4: 1·1·2'), ['mother_third_of_rest']),
      H(T('Sulus-ul-kul (1/3)', 'ثلث الکل (1/3)', 'One-third of the whole'), T('Pehli do soorton ke ilawa · baap ki jagah dada ho tab bhi (tarafain)', 'پہلی دو صورتوں کے علاوہ · باپ کی جگہ دادا ہو تب بھی (طرفین)', 'all other cases · also with a grandfather instead of the father'), ['mother_third'])] },
    ibn: { day: 7, src: T('Ibn (beta)', 'ابن (بیٹا)', 'Son'), list: [
      H(T('Asaba binafsihi — kabhi mahjoob nahi', 'عصبہ بنفسہ — کبھی محجوب نہیں', 'Residuary in himself — never excluded'), T('Hamesha · beti ho to use asaba bil-ghair bana deta hai (2:1)', 'ہمیشہ · بیٹی ہو تو اسے عصبہ بالغیر بنا دیتا ہے (2:1)', 'always · makes a daughter residuary with him (2:1)'), ['son_residuary'])] },
    bint: { day: 10, src: T('Bint (beti) — 3 ahwal', 'بنت (بیٹی) — 3 احوال', 'Daughter — 3 cases'), list: [
      H(T('Nisf (1/2)', 'نصف (1/2)', 'Half'), T('Akeli ho, beta na ho', 'اکیلی ہو، بیٹا نہ ہو', 'one daughter, no son'), ['daughter_single']),
      H(T('Sulusan (2/3)', 'ثلثان (2/3)', 'Two-thirds'), T('Do ya zyada, beta na ho', 'دو یا زیادہ، بیٹا نہ ہو', 'two or more, no son'), ['daughters_multi']),
      H(T('Asaba bil-ghair', 'عصبہ بالغیر', 'Residuary through another'), T('Beta ho — beta 2, beti 1', 'بیٹا ہو — بیٹا 2، بیٹی 1', 'with a son — son 2, daughter 1'), ['daughter_with_son'])] },
    ibn_ibn: { day: 11, src: T('Ibn-ul-ibn (pota)', 'ابن الابن (پوتا)', 'Son\'s son'), list: [
      H(T('Asaba', 'عصبہ', 'Residuary'), T('Beta na ho · poti ko bil-ghair bana deta hai', 'بیٹا نہ ہو · پوتی کو بالغیر بنا دیتا ہے', 'no son · makes son\'s daughters residuary with him'), ['grandson_residuary']),
      H(T('Mahjoob', 'محجوب', 'Excluded'), T('Beta zinda ho', 'بیٹا زندہ ہو', 'a son is alive'), ['blocked_by_son'])] },
    bint_ibn: { day: 11, src: T('Bint-ul-ibn (poti) — 6 ahwal', 'بنت الابن (پوتی) — 6 احوال', 'Son\'s daughter — 6 cases'), list: [
      H(T('Nisf (1/2)', 'نصف (1/2)', 'Half'), T('Akeli · beta, beti, pota na hon', 'اکیلی · بیٹا، بیٹی، پوتا نہ ہوں', 'one · no son, daughter or son\'s son'), ['poti_in_place_of_daughter']),
      H(T('Sulusan (2/3)', 'ثلثان (2/3)', 'Two-thirds'), T('Do ya zyada, isi haal mein', 'دو یا زیادہ، اسی حال میں', 'two or more in the same situation'), ['poti_in_place_of_daughter']),
      H(T('Suddus (1/6) — takmila', 'سدس (1/6) — تکملہ', '1/6 — completing 2/3'), T('Ek beti ke saath', 'ایک بیٹی کے ساتھ', 'with one daughter'), ['poti_takmila']),
      H(T('Mahjoob (2 betiyan)', 'محجوب (2 بیٹیاں)', 'Excluded (2 daughters)'), T('Do betiyon ka sulusan poora — pota na ho', 'دو بیٹیوں کا ثلثان پورا — پوتا نہ ہو', 'two daughters took 2/3 — no son\'s son'), ['poti_blocked_two_daughters']),
      H(T('Asaba bil-ghair', 'عصبہ بالغیر', 'Residuary through another'), T('Pota (barabar ya neeche ka) ho', 'پوتا (برابر یا نیچے کا) ہو', 'with a son\'s son (same or lower level)'), ['poti_with_pota', 'poti_with_lower_male']),
      H(T('Mahjoob (beta)', 'محجوب (بیٹا)', 'Excluded (son)'), T('Beta zinda ho', 'بیٹا زندہ ہو', 'a son is alive'), ['blocked_by_son'])] },
    ibn_ibn_ibn: { day: 11, src: T('Ibn ibn-il-ibn (parpota)', 'ابن ابن الابن (پڑپوتا)', 'Great-grandson'), list: [
      H(T('Asaba', 'عصبہ', 'Residuary'), T('Beta, pota na hon', 'بیٹا، پوتا نہ ہوں', 'no son or son\'s son'), ['lower_grandson_residuary']),
      H(T('Mahjoob', 'محجوب', 'Excluded'), T('Upar ka muzakkar (beta/pota) ho', 'اوپر کا مذکر (بیٹا/پوتا) ہو', 'a closer male descendant'), ['blocked_by_closer_male', 'blocked_by_son'])] },
    akh: { day: 12, src: T('Haqiqi bhai', 'حقیقی بھائی', 'Full brother'), list: [
      H(T('Asaba', 'عصبہ', 'Residuary'), T('Usool aur muzakkar furoo na hon · behan ko bil-ghair bana deta hai', 'اصول اور مذکر فروع نہ ہوں · بہن کو بالغیر بنا دیتا ہے', 'no male ascendant or male descendant · makes his sister residuary with him'), ['brother_residuary']),
      H(T('Mahjoob', 'محجوب', 'Excluded'), T('Beta, pota, baap, ya dada (alaihil fatwa)', 'بیٹا، پوتا، باپ، یا دادا (علیہ الفتویٰ)', 'son, son\'s son, father, or grandfather (fatwa view)'), ['full_sibling_blocked'])] },
    ukht: { day: 12, src: T('Haqiqi behan — 5 ahwal', 'حقیقی بہن — 5 احوال', 'Full sister — 5 cases'), list: [
      H(T('Nisf (1/2)', 'نصف (1/2)', 'Half'), T('Ek · usool, furoo, haqiqi bhai na hon', 'ایک · اصول، فروع، حقیقی بھائی نہ ہوں', 'one · no ascendant, descendant or full brother'), ['sister_single']),
      H(T('Sulusan (2/3)', 'ثلثان (2/3)', 'Two-thirds'), T('Do ya zyada, isi haal mein', 'دو یا زیادہ، اسی حال میں', 'two or more in the same situation'), ['sisters_multi']),
      H(T('Asaba bil-ghair', 'عصبہ بالغیر', 'Residuary through another'), T('Haqiqi bhai ho — 2:1', 'حقیقی بھائی ہو — 2:1', 'with a full brother — 2:1'), ['sister_with_brother']),
      H(T('Asaba ma\'al-ghair', 'عصبہ مع الغیر', 'Residuary with another'), T('Beti/poti ke saath — hadith: <bdi dir="rtl">اجعلوا الأخوات مع البنات عصبة</bdi>', 'بیٹی/پوتی کے ساتھ — «اجعلوا الأخوات مع البنات عصبة»', 'with daughters — hadith: <bdi dir="rtl">اجعلوا الأخوات مع البنات عصبة</bdi>'), ['sister_maal_ghair']),
      H(T('Mahjoob', 'محجوب', 'Excluded'), T('Usool (baap, dada) ya muzakkar furoo (beta, pota)', 'اصول (باپ، دادا) یا مذکر فروع (بیٹا، پوتا)', 'a male ascendant or male descendant'), ['full_sibling_blocked'])] },
    akh_ab: { day: 13, src: T('Allati (baap shareek) bhai', 'علاتی (باپ شریک) بھائی', 'Paternal half-brother'), list: [
      H(T('Asaba', 'عصبہ', 'Residuary'), T('Haqiqi bhai na ho, haqiqi behan asaba na ho · allati behan ko bil-ghair bana deta hai', 'حقیقی بھائی نہ ہو، حقیقی بہن عصبہ نہ ہو · علاتی بہن کو بالغیر بنا دیتا ہے', 'no full brother and no residuary full sister · makes his sister residuary with him'), ['allati_brother_residuary']),
      H(T('Mahjoob', 'محجوب', 'Excluded'), T('Beta, pota, baap, dada, haqiqi bhai · ya haqiqi behan asaba (ma\'al-ghair) ho', 'بیٹا، پوتا، باپ، دادا، حقیقی بھائی · یا حقیقی بہن عصبہ (مع الغیر) ہو', 'son, son\'s son, father, grandfather, full brother · or a residuary full sister'), ['allati_blocked_males', 'allati_blocked_sister_asaba'])] },
    ukht_ab: { day: 13, src: T('Allati (baap shareek) behan — 7 ahwal', 'علاتی (باپ شریک) بہن — 7 احوال', 'Paternal half-sister — 7 cases'), list: [
      H(T('Nisf (1/2)', 'نصف (1/2)', 'Half'), T('Ek · haqiqi behan bhai, allati bhai, usool, furoo na hon', 'ایک · حقیقی بہن بھائی، علاتی بھائی، اصول، فروع نہ ہوں', 'one · no full sibling, paternal brother, ascendant or descendant'), ['allati_sister_single']),
      H(T('Sulusan (2/3)', 'ثلثان (2/3)', 'Two-thirds'), T('Do ya zyada, isi haal mein', 'دو یا زیادہ، اسی حال میں', 'two or more in the same situation'), ['allati_sisters_multi']),
      H(T('Suddus (1/6) — takmila', 'سدس (1/6) — تکملہ', '1/6 — completing 2/3'), T('Ek haqiqi behan ke saath', 'ایک حقیقی بہن کے ساتھ', 'with one full sister'), ['allati_sister_takmila']),
      H(T('Asaba ma\'al-ghair', 'عصبہ مع الغیر', 'Residuary with another'), T('Beti/poti ke saath', 'بیٹی/پوتی کے ساتھ', 'with daughters / son\'s daughters'), ['allati_sister_maal_ghair']),
      H(T('Asaba bil-ghair', 'عصبہ بالغیر', 'Residuary through another'), T('Allati bhai ke saath — 2 haqiqi behnon ka sulusan ho tab bhi (doosra darja)', 'علاتی بھائی کے ساتھ — 2 حقیقی بہنوں کا ثلثان ہو تب بھی (دوسرا درجہ)', 'with a paternal brother — even after two full sisters\' 2/3 (second rank)'), ['allati_sister_with_brother']),
      H(T('Mahjoob bil-inaas', 'محجوب بالاناث', 'Excluded by females'), T('2 haqiqi behnon ka sulusan poora · ya haqiqi behan asaba ma\'al-ghair', '2 حقیقی بہنوں کا ثلثان پورا · یا حقیقی بہن عصبہ مع الغیر', 'two full sisters took 2/3 · or a full sister is residuary with daughters'), ['allati_blocked_two_sisters', 'allati_blocked_sister_asaba']),
      H(T('Mahjoob bil-zukoor', 'محجوب بالذکور', 'Excluded by males'), T('Usool, muzakkar furoo, ya haqiqi bhai', 'اصول، مذکر فروع، یا حقیقی بھائی', 'a male ascendant, male descendant or full brother'), ['allati_blocked_males'])] },
    akh_umm: { day: 9, src: T('Akhyafi (maa shareek) bhai/behan — 3 ahwal', 'اخیافی (ماں شریک) بھائی/بہن — 3 احوال', 'Maternal half-siblings — 3 cases'), list: [
      H(T('Suddus (1/6)', 'سدس (1/6)', '1/6'), T('Ek ho (bhai ya behan)', 'ایک ہو (بھائی یا بہن)', 'only one (brother or sister)'), ['kalala_single_akhyafi']),
      H(T('Sulus (1/3) — sab barabar', 'ثلث (1/3) — سب برابر', '1/3 — shared equally'), T('Do ya zyada — mard aur aurat barabar (2:1 nahi)', 'دو یا زیادہ — مرد اور عورت برابر (2:1 نہیں)', 'two or more — male and female equal (not 2:1)'), ['kalala_multi_akhyafi']),
      H(T('Mahjoob', 'محجوب', 'Excluded'), T('Aulad (beta, beti, pota, poti) ya usool (baap, dada) ho · maa se mahjoob nahi', 'اولاد (بیٹا، بیٹی، پوتا، پوتی) یا اصول (باپ، دادا) ہو · ماں سے محجوب نہیں', 'any child (incl. son\'s child) or male ascendant · not excluded by the mother'), ['akhyafi_blocked_usool_furoo'])] }
  };
  AHWAL.ukht_umm = AHWAL.akh_umm;

  const W = {
    title: T('Is sawal ke warison ke ahwal', 'اس سوال کے وارثوں کے احوال', 'Cases of the heirs in this question'),
    hint: T('✅ = is sawal mein yahi haal laagu hua · baqi ahwal yaad karne ke liye', '✅ = اس سوال میں یہی حال لاگو ہوا · باقی احوال یاد کرنے کے لیے', '✅ = the case that applies here · the others are for revision'),
    day: T('Sabaq', 'سبق', 'Lesson'),
    kab: T('Kab', 'کب', 'When'),
    open: T('Ahwal alag safhe par (print)', 'احوال الگ صفحے پر (پرنٹ)', 'Cases on a separate page (print)'),
    all: T('Saare warison ke ahwal (Day 1–14)', 'تمام وارثوں کے احوال (دن 1–14)', 'All heirs\' cases (Day 1–14)'),
    tip: T('«Ahwal jab tak yaad nahi honge, aap sawalat nahi kar sakte — sirf 12 afraad hain, baar baar dohrayen.» — Ustad sahib', '«احوال جب تک یاد نہیں ہوں گے، آپ سوالات نہیں کر سکتے — صرف 12 افراد ہیں، بار بار دہرائیں۔» — استاد صاحب', '"Until the cases are memorised you cannot solve problems — only 12 people, revise again and again." — the teacher')
  };
  const t = (o, lang) => (o && (o[lang] || o.ro)) || '';
  const lg = l => (l === 'ar' ? 'ur' : l);   // Arabi ke liye Urdu matn

  // heirs: [{key, count, why:[...]}] · agar why na ho to koi haal highlight nahi
  function render(heirs, lang) {
    const L = lg(lang); const M = new Map();
    heirs.forEach(h => { const id = h.key === 'ukht_umm' ? 'akh_umm' : h.key; if (!AHWAL[id]) return;
      const m = M.get(id); if (m) { m.why = m.why.concat(h.why || []); m.count += h.count || 1; m.name += h.name ? ' + ' + h.name : ''; }
      else M.set(id, { key: id, why: (h.why || []).slice(), count: h.count || 1, name: h.name || '' }); });
    return [...M.values()].map(h => {
      const A = AHWAL[h.key];
      const why = new Set(h.why);
      let hit = A.list.findIndex(x => x.w.some(k => why.has(k)));
      if (h.key === 'bint_ibn' && why.has('poti_in_place_of_daughter') && (h.count || 1) > 1) hit = 1;
      const rows = A.list.map((x, i) => `<tr class="${i === hit ? 'hit' : ''}"><td class="n">${i === hit ? '✅' : (i + 1)}</td><td><b>${t(x.n, L)}</b></td><td>${t(x.k, L)}</td></tr>`).join('');
      const nm = '';
      return `<div class="ahwal-box"><div class="ah-h">${t(A.src, L)}${h.count > 1 && h.why.length ? ' <span class="ah-d" style="float:none">(× ' + h.count + ')</span>' : ''} <span class="ah-d">${t(W.day, L)} ${A.day}</span></div><table class="ah-t"><tbody>${rows}</tbody></table></div>`;
    }).join('');
  }
  const ORDER = ['zauj', 'zauja', 'ab', 'jadd', 'umm', 'ibn', 'bint', 'ibn_ibn', 'bint_ibn', 'ibn_ibn_ibn', 'akh', 'ukht', 'akh_ab', 'ukht_ab', 'akh_umm'];
  const CSS = '.ahwal-box{border:1px solid #d9e2f1;border-radius:10px;margin:8px 0;overflow:hidden;break-inside:avoid}' +
    '.ah-h{background:#eef3fb;padding:6px 12px;font-weight:700;color:#1f3c7a}.ah-d{float:inline-end;font-weight:400;font-size:12px;color:#667}' +
    '.ah-t{width:100%;border-collapse:collapse;font-size:14px}.ah-t td{padding:5px 10px;border-top:1px solid #eef1f6;vertical-align:top}' +
    '.ah-t td.n{width:30px;text-align:center;color:#889}.ah-t tr.hit{background:#e9f7ee}.ah-t tr.hit td{color:#14532d}';
  const api = { AHWAL, W, ORDER, CSS, render, t, lg };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MeeraasAhwal = api;
})(this);
