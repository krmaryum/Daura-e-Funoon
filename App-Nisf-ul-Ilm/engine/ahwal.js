/*!
 * Nisf-ul-Ilm (نصف العلم) — Meeraas Aasan
 * © 2026 Muhammad Khalid Khan (محمد خالد خان). All rights reserved.
 * Asatiza-e-kiram (ijazat ke saath): Maulana Muhammad Zuhair Rohani Bazi · Maulana Dr. Abid Jamshed (hafizahumallah ta’ala)
 * Is code ki naqal, tabdeeli, ya kisi aur naam se chalana bagair likhit ijazat mana hai. Dekhein: App-Nisf-ul-Ilm/LICENSE.md
 * Copying, modifying or republishing this code without written permission is not allowed. See App-Nisf-ul-Ilm/LICENSE.md
 */
/* ahwal.js — Warison ke ahwal (Siraji · Daura-e-Funoon, Day 1–15)
 * Har waris ke saare ahwal, aur kaunsa haal is sawal mein laagu hua (engine ki `why` keys se).
 * Istemaal: MeeraasAhwal.render(heirKeys, groups, lang) → HTML · test.html aur ahwal.html dono mein.
 * Zer-e-nigrani: Maulana Muhammad Zuhair Rohani Bazi (hafizahullah ta’ala) · Tayyar karda: Muhammad Khalid Khan
 */
(function (root) {
  const T = (ro, ur, en, ar) => ({ ro, ur, en, ar });
  // har haal: n (naam), k (kab), w (engine ki why keys jo is haal ko dikhati hain)
  const H = (n, k, w) => ({ n, k, w: w || [] });

  const AHWAL = {
    zauj: { day: 10, src: T('Zauj (khawand) — 2 ahwal', 'زوج (خاوند) — 2 احوال', 'Husband — 2 cases', 'الزوج — حالتان'), list: [
      H(T('Nisf (1/2)', 'نصف (1/2)', 'Half (1/2)', 'النصف'), T('Biwi (mayyit) ki aulad na ho — beta, beti, pota, poti', 'بیوی (میت) کی اولاد نہ ہو — بیٹا، بیٹی، پوتا، پوتی', 'the deceased wife has no child or son\'s child', 'عند عدم الولد وولد الابن وإن سفل'), ['husband_no_child']),
      H(T('Rub\' (1/4)', 'ربع (1/4)', 'Quarter (1/4)', 'الربع'), T('Aulad ho (kisi bhi qism ki, neeche tak)', 'اولاد ہو (کسی بھی قسم کی، نیچے تک)', 'there is a child or son\'s child', 'مع الولد أو ولد الابن وإن سفل'), ['husband_child'])] },
    zauja: { day: 10, src: T('Zauja (biwi) — 2 ahwal', 'زوجہ (بیوی) — 2 احوال', 'Wife — 2 cases', 'الزوجة — حالتان'), list: [
      H(T('Rub\' (1/4)', 'ربع (1/4)', 'Quarter (1/4)', 'الربع'), T('Khawand ki aulad na ho · kai biwiyan ho to yahi hissa sab mein barabar', 'خاوند کی اولاد نہ ہو · کئی بیویاں ہوں تو یہی حصہ سب میں برابر', 'the husband has no child · several wives share it equally', 'عند عدم الولد وولد الابن — والزوجات يشتركن فيه'), ['wife_no_child']),
      H(T('Sumun (1/8)', 'ثمن (1/8)', 'Eighth (1/8)', 'الثمن'), T('Aulad ho', 'اولاد ہو', 'there is a child', 'مع الولد أو ولد الابن وإن سفل'), ['wife_child'])] },
    ab: { day: 7, src: T('Ab (baap) — 3 ahwal', 'اب (باپ) — 3 احوال', 'Father — 3 cases', 'الأب — ثلاثة أحوال'), list: [
      H(T("Farz-e-mutlaq (suddus 1/6)", 'فرضِ مطلق (سدس 1/6)', 'Fixed share only (1/6)', 'الفرض المطلق (السدس)'), T('Mayyit ka beta ya pota (muzakkar aulad) ho', 'میت کا بیٹا یا پوتا (مذکر اولاد) ہو', 'there is a son or son\'s son', 'مع الابن أو ابن الابن وإن سفل'), ['father_sixth_male_child']),
      H(T("Farz ma'a ta'seeb (suddus aur asaba)", 'فرض مع تعصیب (سدس اور عصبہ)', 'Share with residue (1/6 + remainder)', 'الفرض مع التعصيب (السدس والباقي)'), T('Sirf beti/poti (muannas aulad) ho', 'صرف بیٹی/پوتی (مؤنث اولاد) ہو', 'only daughters / son\'s daughters', 'مع البنت أو بنت الابن وإن سفلت'), ['father_sixth_plus_residue']),
      H(T("Ta'seeb-e-mahz (baqi sara)", 'تعصیبِ محض (باقی سارا)', 'Residuary only (all the remainder)', 'التعصيب المحض (كل الباقي)'), T('Koi aulad na ho', 'کوئی اولاد نہ ہو', 'no child at all', 'عند عدم الولد وولد الابن'), ['father_residuary'])] },
    jadd: { day: 8, src: T('Ab-ul-ab (dada) — jadd-e-saheeh, 4 ahwal', 'اب الاب (دادا) — جدِ صحیح، 4 احوال', 'Paternal grandfather (true grandfather) — 4 cases', 'الجد الصحيح — أربعة أحوال'), list: [
      H(T('Mahjoob', 'محجوب', 'Excluded', 'محجوب'), T('Baap zinda ho', 'باپ زندہ ہو', 'the father is alive', 'بالأب'), ['jadd_blocked_by_father']),
      H(T('Suddus (1/6)', 'سدس (1/6)', '1/6', 'السدس'), T('Baap na ho · beta/pota ho', 'باپ نہ ہو · بیٹا/پوتا ہو', 'no father · a son or son\'s son', 'عند عدم الأب، مع الابن أو ابن الابن'), ['father_sixth_male_child']),
      H(T("Farz ma'a ta'seeb (suddus aur asaba)", 'فرض مع تعصیب (سدس اور عصبہ)', 'Share with residue (1/6 + remainder)', 'الفرض مع التعصيب (السدس والباقي)'), T('Baap na ho · sirf beti/poti', 'باپ نہ ہو · صرف بیٹی/پوتی', 'no father · only daughters', 'عند عدم الأب، مع البنت أو بنت الابن'), ['father_sixth_plus_residue']),
      H(T("Ta'seeb-e-mahz (baqi sara)", 'تعصیبِ محض (باقی سارا)', 'Residuary only (all the remainder)', 'التعصيب المحض (كل الباقي)'), T('Baap aur aulad dono na hon · bhai behan bhi dada se mahjoob (Imam Abu Hanifa, alaihil fatwa)', 'باپ اور اولاد دونوں نہ ہوں · بہن بھائی بھی دادا سے محجوب (امام ابو حنیفہ، علیہ الفتویٰ)', 'no father, no child · siblings are excluded by him (Abu Hanifa, fatwa view)', 'عند عدم الأب والولد · ويسقط به الإخوة عند أبي حنيفة (وعليه الفتوى)'), ['father_residuary'])] },
    umm: { day: 14, src: T('Umm (maa) — 3 ahwal', 'ام (ماں) — 3 احوال', 'Mother — 3 cases', 'الأم — ثلاثة أحوال'), list: [
      H(T('Suddus (1/6)', 'سدس (1/6)', '1/6', 'السدس'), T('Aulad (pota, poti tak) ho · ya kisi bhi qism ke 2+ bhai behan', 'اولاد (پوتا، پوتی تک) ہو · یا کسی بھی قسم کے 2+ بہن بھائی', 'a child (incl. son\'s child) · or 2+ siblings of any kind', 'مع الولد أو ولد الابن وإن سفل، أو مع الاثنين من الإخوة والأخوات فصاعداً من أي جهة كانا'), ['mother_sixth']),
      H(T('Sulus-e-baqi (umariyyatain)', 'ثلثِ باقی (عمریتین)', 'One-third of the rest (ʿUmariyyatān)', 'ثلث ما بقي بعد فرض أحد الزوجين'), T('Baap + zauj/zauja ke saath: zauj+abawain 6: 3·1·2 · zauja+abawain 4: 1·1·2', 'باپ اور زوج/زوجہ کے ساتھ: زوج + ابوین (مسئلہ 6: زوج 3، ماں 1، باپ 2) · زوجہ + ابوین (مسئلہ 4: زوجہ 1، ماں 1، باپ 2)', 'with the father and a spouse: H+parents 6: 3·1·2 · W+parents 4: 1·1·2', 'في مسألتين: زوج وأبوين (من 6: للزوج 3، وللأم 1، وللأب 2)، أو زوجة وأبوين (من 4: للزوجة 1، وللأم 1، وللأب 2)'), ['mother_third_of_rest']),
      H(T('Sulus-ul-kul (1/3)', 'ثلث الکل (1/3)', 'One-third of the whole', 'ثلث الكل'), T('Pehli do soorton ke ilawa · baap ki jagah dada ho tab bhi (tarafain)', 'پہلی دو صورتوں کے علاوہ · باپ کی جگہ دادا ہو تب بھی (طرفین)', 'all other cases · also with a grandfather instead of the father', 'عند عدم هؤلاء المذكورين · ولو كان مكان الأب جد فللأم ثلث جميع المال (إلا عند أبي يوسف)'), ['mother_third'])] },
    jadda_ab: { day: 15, src: T('Umm-ul-ab (dadi) — jadda-e-saheeha', 'ام الاب (دادی) — جدۂ صحیحہ', 'Paternal grandmother — true grandmother', 'أم الأب — جدة صحيحة'), list: [
      H(T('Suddus (1/6)', 'سدس (1/6)', '1/6', 'السدس'), T('Maa, baap aur koi qareeb jadda na ho · nani bhi ho to dono ek suddus mein barabar', 'ماں، باپ اور کوئی قریب والی جدہ نہ ہو · نانی بھی ہو تو دونوں ایک سدس میں برابر', 'no mother, father or nearer grandmother · shares one 1/6 with the maternal grandmother', 'عند عدم الأم والأب والقربى — واحدة كانت أو أكثر'), ['jadda_sixth', 'jaddat_shared_sixth']),
      H(T('Mahjoob (maa)', 'محجوب (ماں)', 'Excluded (mother)', 'محجوبة بالأم'), T('Maa zinda — ittihad-e-sabab: sab maaon mein qareeb wali warisa', 'ماں زندہ — اتحادِ سبب: سب ماؤں میں قریب والی وارثہ', 'the mother is alive — one cause: the nearest mother inherits', 'يسقطن كلهن بالأم'), ['jadda_blocked_mother']),
      H(T('Mahjoob (baap — waasta)', 'محجوب (باپ — واسطہ)', 'Excluded (father — the link)', 'محجوبة بالأب'), T('Baap zinda — waasta ke hote zul-waasta mahjoob', 'باپ زندہ — واسطہ کے ہوتے ہوئے ذو الواسطہ محجوب', 'the father is alive — the link excludes the linked', 'والأبويات أيضاً بالأب'), ['jadda_blocked_father'])] },
    jadda_umm: { day: 15, src: T('Umm-ul-umm (nani) — jadda-e-saheeha', 'ام الام (نانی) — جدۂ صحیحہ', 'Maternal grandmother — true grandmother', 'أم الأم — جدة صحيحة'), list: [
      H(T('Suddus (1/6)', 'سدس (1/6)', '1/6', 'السدس'), T('Maa na ho · baap se mahjoob nahi (us ka waasta maa hai) · dadi bhi ho to ek suddus barabar', 'ماں نہ ہو · باپ سے محجوب نہیں (اس کا واسطہ ماں ہے) · دادی بھی ہو تو ایک سدس برابر', 'no mother · not excluded by the father · shares one 1/6 with the paternal grandmother', 'عند عدم الأم — ولا تسقط بالأب'), ['jadda_sixth', 'jaddat_shared_sixth']),
      H(T('Mahjoob (maa)', 'محجوب (ماں)', 'Excluded (mother)', 'محجوبة بالأم'), T('Maa zinda ho', 'ماں زندہ ہو', 'the mother is alive', 'يسقطن كلهن بالأم'), ['jadda_blocked_mother'])] },
    jadda_jadd: { day: 15, src: T('Umm-ul-jadd (pardadi) — doosra darja', 'ام الجد (پردادی) — دوسرا درجہ', "Grandfather's mother — second level", 'أم الجد'), list: [
      H(T('Suddus (1/6)', 'سدس (1/6)', '1/6', 'السدس'), T('Maa, baap, dada aur koi qareeb (pehle darje ki) jadda na ho · ek darje wali sab ek suddus mein', 'ماں، باپ، دادا اور کوئی قریب (پہلے درجے کی) جدہ نہ ہو · ایک درجے والی سب ایک سدس میں', 'no mother, father, grandfather or nearer grandmother · same-level grandmothers share one 1/6', 'عند عدم الحاجب — والمتحاذيات يشتركن'), ['jadda_sixth', 'jaddat_shared_sixth']),
      H(T('Mahjoob', 'محجوب', 'Excluded', 'محجوبة'), T('Maa · baap ya dada (waasta) · ya koi qareeb jadda — chahe woh khud mahjoob ho', 'ماں · باپ یا دادا (واسطہ) · یا کوئی قریب جدہ — چاہے وہ خود محجوب ہو', 'mother · father or grandfather (link) · or any nearer grandmother, even an excluded one', 'بالأم أو الواسطة أو القربى'), ['jadda_blocked_mother', 'jadda_blocked_father', 'jadda_blocked_dada', 'jadda_blocked_qurb'])] },
    jadda_umm_ab: { day: 15, src: T('Umm umm-il-ab (dadi ki maa) — doosra darja', 'ام ام الاب (دادی کی ماں) — دوسرا درجہ', "Paternal grandmother's mother — second level", 'أم أم الأب'), list: [
      H(T('Suddus (1/6)', 'سدس (1/6)', '1/6', 'السدس'), T('Maa, baap, dadi aur koi qareeb jadda na ho', 'ماں، باپ، دادی اور کوئی قریب جدہ نہ ہو', 'no mother, father, grandmother or nearer grandmother', 'عند عدم الحاجب'), ['jadda_sixth', 'jaddat_shared_sixth']),
      H(T('Mahjoob', 'محجوب', 'Excluded', 'محجوبة'), T('Maa · baap ya dadi (waasta) · ya koi qareeb jadda', 'ماں · باپ یا دادی (واسطہ) · یا کوئی قریب جدہ', 'mother · father or grandmother (link) · or any nearer grandmother', 'بالأم أو الواسطة أو القربى'), ['jadda_blocked_mother', 'jadda_blocked_father', 'jadda_blocked_wasta', 'jadda_blocked_qurb'])] },
    jadda_umm_umm: { day: 15, src: T('Umm umm-il-umm (parnani) — doosra darja', 'ام ام الام (پرنانی) — دوسرا درجہ', "Maternal grandmother's mother — second level", 'أم أم الأم'), list: [
      H(T('Suddus (1/6)', 'سدس (1/6)', '1/6', 'السدس'), T('Maa, nani aur koi qareeb jadda na ho', 'ماں، نانی اور کوئی قریب جدہ نہ ہو', 'no mother, grandmother or nearer grandmother', 'عند عدم الحاجب'), ['jadda_sixth', 'jaddat_shared_sixth']),
      H(T('Mahjoob', 'محجوب', 'Excluded', 'محجوبة'), T('Maa · nani (waasta) · ya koi qareeb jadda — maslan dadi, chahe baap se khud mahjoob ho', 'ماں · نانی (واسطہ) · یا کوئی قریب جدہ — مثلاً دادی، چاہے باپ سے خود محجوب ہو', 'mother · grandmother (link) · or a nearer grandmother — e.g. the paternal one, even if excluded by the father', 'بالأم أو الواسطة أو القربى ولو محجوبة'), ['jadda_blocked_mother', 'jadda_blocked_wasta', 'jadda_blocked_qurb'])] },
    ab_ab_ab: { day: 8, src: T('Ab ab-il-ab (pardada) — jadd-e-saheeh', 'اب اب الاب (پردادا) — جدِ صحیح', 'Paternal great-grandfather — true grandfather', 'أبو أبي الأب — جد صحيح'), list: [
      H(T('Dada ki jagah — usi ke 4 ahwal', 'دادا کی جگہ — اسی کے 4 احوال', 'In the grandfather\'s place — his 4 cases', 'يقوم مقام الجد — أحواله الأربعة'), T('Baap aur dada dono na hon («wa in ala») — suddus / suddus + baqi / asaba', 'باپ اور دادا دونوں نہ ہوں («وإن علا») — سدس / سدس + باقی / عصبہ', 'no father and no grandfather ("however high") — 1/6, 1/6 + remainder, or residuary', 'عند عدم الأب والجد — السدس، أو السدس والباقي، أو التعصيب'), ['pardada_as_jadd']),
      H(T('Mahjoob', 'محجوب', 'Excluded', 'محجوب'), T('Baap ya dada (qareeb) zinda ho', 'باپ یا دادا (قریب) زندہ ہو', 'the father or the (closer) grandfather is alive', 'بالأب أو بالجد الأقرب'), ['pardada_blocked_father', 'pardada_blocked_dada'])] },
    ibn_akh: { day: '⏳', src: T('Ibn-ul-akh (bhateeja) — asaba ⏳', 'ابن الاخ (بھتیجا) — عصبہ ⏳', "Full brother's son — residuary ⏳", 'ابن الأخ الشقيق — عصبة ⏳'), list: [
      H(T('Asaba', 'عصبہ', 'Residuary', 'عصبة'), T('Beta, pota, baap, dada, haqiqi/allati bhai na hon, aur koi behan asaba (ma\'al-ghair) na ho', 'بیٹا، پوتا، باپ، دادا، حقیقی/علاتی بھائی نہ ہوں، اور کوئی بہن عصبہ (مع الغیر) نہ ہو', 'no son, son\'s son, father, grandfather or brother, and no residuary sister', 'عند عدم الأقرب منه من العصبات'), ['bhateeja_residuary']),
      H(T('Mahjoob', 'محجوب', 'Excluded', 'محجوب'), T('Us se qareeb koi asaba maujood ho', 'اس سے قریب کوئی عصبہ موجود ہو', 'a closer residuary exists', 'بالعصبة الأقرب'), ['bhateeja_blocked'])] },
    bint_ukht: { day: '⏳', src: T('Bint-ul-ukht (bhanji)', 'بنت الاخت (بھانجی)', "Sister's daughter", 'بنت الأخت'), list: [
      H(T('Zawil arham — hissa nahi', 'ذوی الارحام — حصہ نہیں', 'Distant kindred — no share', 'من ذوي الأرحام'), T('Na ashab-ul-furooz mein na asaba mein; jab tak koi hissedar ya asaba ho, kuch nahi', 'نہ اصحاب الفروض میں نہ عصبہ میں؛ جب تک کوئی حصہ دار یا عصبہ ہو، کچھ نہیں', 'neither sharer nor residuary; nothing while any exist', 'لا ترث مع أصحاب الفروض والعصبات'), ['bhanji_zawil_arham'])] },
    ab_umm: { day: 8, src: T('Ab-ul-umm (nana) — jadd-e-fasid', 'اب الام (نانا) — جدِ فاسد', 'Maternal grandfather — "false grandfather"', 'أبو الأم — جد فاسد'), list: [
      H(T('Zawil arham — hissa nahi', 'ذوی الارحام — حصہ نہیں', 'Distant kindred — no share', 'من ذوي الأرحام — لا فرض له ولا تعصيب'), T('Maa ke waste se rishta — ashab-ul-furooz ya asaba mein nahi; jab tak koi hissedar ya asaba ho, kuch nahi', 'ماں کے واسطے سے رشتہ — اصحاب الفروض یا عصبہ میں نہیں؛ جب تک کوئی حصہ دار یا عصبہ ہو، کچھ نہیں', 'related through the mother — neither a sharer nor a residuary; gets nothing while any sharer or residuary exists', 'يدلي إلى الميت بأنثى — فلا يرث مع أصحاب الفروض والعصبات'), ['nana_zawil_arham'])] },
    ibn: { day: 7, src: T('Ibn (beta)', 'ابن (بیٹا)', 'Son', 'الابن'), list: [
      H(T('Asaba binafsihi — kabhi mahjoob nahi', 'عصبہ بنفسہ — کبھی محجوب نہیں', 'Residuary in himself — never excluded', 'عصبة بنفسه — لا يُحجب أبداً'), T('Hamesha · beti ho to use asaba bil-ghair bana deta hai (2:1)', 'ہمیشہ · بیٹی ہو تو اسے عصبہ بالغیر بنا دیتا ہے (2:1)', 'always · makes a daughter residuary with him (2:1)', 'دائماً · ويعصّب البنت: للذكر مثل حظ الأنثيين'), ['son_residuary'])] },
    bint: { day: 10, src: T('Bint (beti) — 3 ahwal', 'بنت (بیٹی) — 3 احوال', 'Daughter — 3 cases', 'البنت — ثلاثة أحوال'), list: [
      H(T('Nisf (1/2)', 'نصف (1/2)', 'Half', 'النصف'), T('Akeli ho, beta na ho', 'اکیلی ہو، بیٹا نہ ہو', 'one daughter, no son', 'للواحدة إذا لم يكن ابن'), ['daughter_single']),
      H(T('Sulusan (2/3)', 'ثلثان (2/3)', 'Two-thirds', 'الثلثان'), T('Do ya zyada, beta na ho', 'دو یا زیادہ، بیٹا نہ ہو', 'two or more, no son', 'للاثنتين فصاعدة إذا لم يكن ابن'), ['daughters_multi']),
      H(T('Asaba bil-ghair', 'عصبہ بالغیر', 'Residuary through another', 'عصبة بالغير'), T('Beta ho — beta 2, beti 1', 'بیٹا ہو — بیٹا 2، بیٹی 1', 'with a son — son 2, daughter 1', 'مع الابن: للذكر مثل حظ الأنثيين'), ['daughter_with_son'])] },
    ibn_ibn: { day: 11, src: T('Ibn-ul-ibn (pota)', 'ابن الابن (پوتا)', 'Son\'s son', 'ابن الابن'), list: [
      H(T('Asaba', 'عصبہ', 'Residuary', 'عصبة'), T('Beta na ho · poti ko bil-ghair bana deta hai', 'بیٹا نہ ہو · پوتی کو بالغیر بنا دیتا ہے', 'no son · makes son\'s daughters residuary with him', 'عند عدم الابن · ويعصّب بنات الابن'), ['grandson_residuary']),
      H(T('Mahjoob', 'محجوب', 'Excluded', 'محجوب'), T('Beta zinda ho', 'بیٹا زندہ ہو', 'a son is alive', 'بالابن'), ['blocked_by_son'])] },
    bint_ibn: { day: 11, src: T('Bint-ul-ibn (poti) — 6 ahwal', 'بنت الابن (پوتی) — 6 احوال', 'Son\'s daughter — 6 cases', 'بنت الابن — ستة أحوال'), list: [
      H(T('Nisf (1/2)', 'نصف (1/2)', 'Half', 'النصف'), T('Akeli · beta, beti, pota na hon', 'اکیلی · بیٹا، بیٹی، پوتا نہ ہوں', 'one · no son, daughter or son\'s son', 'للواحدة عند عدم الولد'), ['poti_in_place_of_daughter']),
      H(T('Sulusan (2/3)', 'ثلثان (2/3)', 'Two-thirds', 'الثلثان'), T('Do ya zyada, isi haal mein', 'دو یا زیادہ، اسی حال میں', 'two or more in the same situation', 'للاثنتين فصاعدة عند عدم الولد'), ['poti_in_place_of_daughter']),
      H(T('Suddus (1/6) — takmilatan lis-sulusain', 'سدس (1/6) — تکملة للثلثين', '1/6 — completing 2/3', 'السدس — تكملة للثلثين'), T('Ek beti ke saath', 'ایک بیٹی کے ساتھ', 'with one daughter', 'مع البنت الواحدة الصلبية'), ['poti_takmila']),
      H(T('Mahjoob (2 betiyan)', 'محجوب (2 بیٹیاں)', 'Excluded (2 daughters)', 'لا يرثن مع الصلبيتين'), T('Do betiyon ka sulusan poora — pota na ho', 'دو بیٹیوں کا ثلثان پورا — پوتا نہ ہو', 'two daughters took 2/3 — no son\'s son', 'إلا أن يكون بحذائهن أو أسفل منهن غلام فيعصبهن'), ['poti_blocked_two_daughters']),
      H(T('Asaba bil-ghair', 'عصبہ بالغیر', 'Residuary through another', 'عصبة بالغير'), T('Pota (barabar ya neeche ka) ho', 'پوتا (برابر یا نیچے کا) ہو', 'with a son\'s son (same or lower level)', 'مع ابن الابن في درجتها أو أسفل منها'), ['poti_with_pota', 'poti_with_lower_male']),
      H(T('Mahjoob (beta)', 'محجوب (بیٹا)', 'Excluded (son)', 'محجوب'), T('Beta zinda ho', 'بیٹا زندہ ہو', 'a son is alive', 'بالابن'), ['blocked_by_son'])] },
    ibn_ibn_ibn: { day: 11, src: T('Ibn ibn-il-ibn (parpota)', 'ابن ابن الابن (پڑپوتا)', 'Great-grandson', 'ابن ابن الابن'), list: [
      H(T('Asaba', 'عصبہ', 'Residuary', 'عصبة'), T('Beta, pota na hon', 'بیٹا، پوتا نہ ہوں', 'no son or son\'s son', 'عند عدم الابن وابن الابن'), ['lower_grandson_residuary']),
      H(T('Mahjoob', 'محجوب', 'Excluded', 'محجوب'), T('Upar ka muzakkar (beta/pota) ho', 'اوپر کا مذکر (بیٹا/پوتا) ہو', 'a closer male descendant', 'بالذكر الأقرب منه'), ['blocked_by_closer_male', 'blocked_by_son'])] },
    akh: { day: 12, src: T('Haqiqi bhai', 'حقیقی بھائی', 'Full brother', 'الأخ لأب وأم'), list: [
      H(T('Asaba', 'عصبہ', 'Residuary', 'عصبة'), T('Usool aur muzakkar furoo na hon · behan ko bil-ghair bana deta hai', 'اصول اور مذکر فروع نہ ہوں · بہن کو بالغیر بنا دیتا ہے', 'no male ascendant or male descendant · makes his sister residuary with him', 'عند عدم الأصول والفروع الذكور · ويعصّب أخته'), ['brother_residuary']),
      H(T('Mahjoob', 'محجوب', 'Excluded', 'محجوب'), T('Beta, pota, baap, ya dada (alaihil fatwa)', 'بیٹا، پوتا، باپ، یا دادا (علیہ الفتویٰ)', 'son, son\'s son, father, or grandfather (fatwa view)', 'بالابن وابن الابن وإن سفل، وبالأب بالاتفاق، وبالجد عند أبي حنيفة'), ['full_sibling_blocked'])] },
    ukht: { day: 12, src: T('Haqiqi behan — 5 ahwal', 'حقیقی بہن — 5 احوال', 'Full sister — 5 cases', 'الأخوات لأب وأم — خمسة أحوال'), list: [
      H(T('Nisf (1/2)', 'نصف (1/2)', 'Half', 'النصف'), T('Ek · usool, furoo, haqiqi bhai na hon', 'ایک · اصول، فروع، حقیقی بھائی نہ ہوں', 'one · no ascendant, descendant or full brother', 'للواحدة عند عدم الأصول والفروع والأخ لأب وأم'), ['sister_single']),
      H(T('Sulusan (2/3)', 'ثلثان (2/3)', 'Two-thirds', 'الثلثان'), T('Do ya zyada, isi haal mein', 'دو یا زیادہ، اسی حال میں', 'two or more in the same situation', 'للاثنتين فصاعدة'), ['sisters_multi']),
      H(T('Asaba bil-ghair', 'عصبہ بالغیر', 'Residuary through another', 'عصبة بالغير'), T('Haqiqi bhai ho — 2:1', 'حقیقی بھائی ہو — 2:1', 'with a full brother — 2:1', 'مع الأخ لأب وأم: للذكر مثل حظ الأنثيين، لاستوائهم في القرابة'), ['sister_with_brother']),
      H(T('Asaba ma\'al-ghair', 'عصبہ مع الغیر', 'Residuary with another', 'عصبة مع الغير'), T('Beti/poti ke saath — hadith: <bdi dir="rtl">اجعلوا الأخوات مع البنات عصبة</bdi>', 'بیٹی/پوتی کے ساتھ — «اجعلوا الأخوات مع البنات عصبة»', 'with daughters — hadith: <bdi dir="rtl">اجعلوا الأخوات مع البنات عصبة</bdi>', 'مع البنات أو بنات الابن: «اجعلوا الأخوات مع البنات عصبة»'), ['sister_maal_ghair']),
      H(T('Mahjoob', 'محجوب', 'Excluded', 'محجوب'), T('Usool (baap, dada) ya muzakkar furoo (beta, pota)', 'اصول (باپ، دادا) یا مذکر فروع (بیٹا، پوتا)', 'a male ascendant or male descendant', 'بالابن وابن الابن وبالأب، وبالجد عند أبي حنيفة'), ['full_sibling_blocked'])] },
    akh_ab: { day: 13, src: T('Allati (baap shareek) bhai', 'علاتی (باپ شریک) بھائی', 'Paternal half-brother', 'الأخ لأب'), list: [
      H(T('Asaba', 'عصبہ', 'Residuary', 'عصبة'), T('Haqiqi bhai na ho, haqiqi behan asaba na ho · allati behan ko bil-ghair bana deta hai', 'حقیقی بھائی نہ ہو، حقیقی بہن عصبہ نہ ہو · علاتی بہن کو بالغیر بنا دیتا ہے', 'no full brother and no residuary full sister · makes his sister residuary with him', 'عند عدم الأخ لأب وأم والأخت لأب وأم العصبة · ويعصّب أخته'), ['allati_brother_residuary']),
      H(T('Mahjoob', 'محجوب', 'Excluded', 'محجوب'), T('Beta, pota, baap, dada, haqiqi bhai · ya haqiqi behan asaba (ma\'al-ghair) ho', 'بیٹا، پوتا، باپ، دادا، حقیقی بھائی · یا حقیقی بہن عصبہ (مع الغیر) ہو', 'son, son\'s son, father, grandfather, full brother · or a residuary full sister', 'بالابن وابن الابن والأب والجد والأخ لأب وأم، وبالأخت لأب وأم إذا صارت عصبة'), ['allati_blocked_males', 'allati_blocked_sister_asaba'])] },
    ukht_ab: { day: 13, src: T('Allati (baap shareek) behan — 7 ahwal', 'علاتی (باپ شریک) بہن — 7 احوال', 'Paternal half-sister — 7 cases', 'الأخوات لأب — سبعة أحوال'), list: [
      H(T('Nisf (1/2)', 'نصف (1/2)', 'Half', 'النصف'), T('Ek · haqiqi behan bhai, allati bhai, usool, furoo na hon', 'ایک · حقیقی بہن بھائی، علاتی بھائی، اصول، فروع نہ ہوں', 'one · no full sibling, paternal brother, ascendant or descendant', 'للواحدة عند عدم الأخوات لأب وأم'), ['allati_sister_single']),
      H(T('Sulusan (2/3)', 'ثلثان (2/3)', 'Two-thirds', 'الثلثان'), T('Do ya zyada, isi haal mein', 'دو یا زیادہ، اسی حال میں', 'two or more in the same situation', 'للاثنتين فصاعدة'), ['allati_sisters_multi']),
      H(T('Suddus (1/6) — takmilatan lis-sulusain', 'سدس (1/6) — تکملة للثلثين', '1/6 — completing 2/3', 'السدس — تكملة للثلثين'), T('Ek haqiqi behan ke saath', 'ایک حقیقی بہن کے ساتھ', 'with one full sister', 'مع الأخت لأب وأم الواحدة'), ['allati_sister_takmila']),
      H(T('Asaba ma\'al-ghair', 'عصبہ مع الغیر', 'Residuary with another', 'عصبة مع الغير'), T('Beti/poti ke saath', 'بیٹی/پوتی کے ساتھ', 'with daughters / son\'s daughters', 'مع البنات أو بنات الابن'), ['allati_sister_maal_ghair']),
      H(T('Asaba bil-ghair', 'عصبہ بالغیر', 'Residuary through another', 'عصبة بالغير'), T('Allati bhai ke saath — 2 haqiqi behnon ka sulusan ho tab bhi (doosra darja)', 'علاتی بھائی کے ساتھ — 2 حقیقی بہنوں کا ثلثان ہو تب بھی (دوسرا درجہ)', 'with a paternal brother — even after two full sisters\' 2/3 (second rank)', 'مع الأخ لأب — ولو مع الأختين لأب وأم «فيعصبهن»'), ['allati_sister_with_brother']),
      H(T('Mahjoob bil-inaas', 'محجوب بالاناث', 'Excluded by females', 'محجوبة بالإناث'), T('2 haqiqi behnon ka sulusan poora · ya haqiqi behan asaba ma\'al-ghair', '2 حقیقی بہنوں کا ثلثان پورا · یا حقیقی بہن عصبہ مع الغیر', 'two full sisters took 2/3 · or a full sister is residuary with daughters', 'لا يرثن مع الأختين لأب وأم، أو مع الأخت لأب وأم إذا صارت عصبة'), ['allati_blocked_two_sisters', 'allati_blocked_sister_asaba']),
      H(T('Mahjoob bil-zukoor', 'محجوب بالذکور', 'Excluded by males', 'محجوبة بالذكور'), T('Usool, muzakkar furoo, ya haqiqi bhai', 'اصول، مذکر فروع، یا حقیقی بھائی', 'a male ascendant, male descendant or full brother', 'بالأصول والفروع الذكور والأخ لأب وأم'), ['allati_blocked_males'])] },
    akh_umm: { day: 9, src: T('Akhyafi (maa shareek) bhai/behan — 3 ahwal', 'اخیافی (ماں شریک) بھائی/بہن — 3 احوال', 'Maternal half-siblings — 3 cases', 'أولاد الأم — ثلاثة أحوال'), list: [
      H(T('Suddus (1/6)', 'سدس (1/6)', '1/6', 'السدس'), T('Ek ho (bhai ya behan)', 'ایک ہو (بھائی یا بہن)', 'only one (brother or sister)', 'للواحد'), ['kalala_single_akhyafi']),
      H(T('Sulus (1/3) — sab barabar', 'ثلث (1/3) — سب برابر', '1/3 — shared equally', 'الثلث'), T('Do ya zyada — mard aur aurat barabar (2:1 nahi)', 'دو یا زیادہ — مرد اور عورت برابر (2:1 نہیں)', 'two or more — male and female equal (not 2:1)', 'للاثنين فصاعداً، ذكورهم وإناثهم في القسمة والاستحقاق سواء'), ['kalala_multi_akhyafi']),
      H(T('Mahjoob', 'محجوب', 'Excluded', 'محجوبون'), T('Aulad (beta, beti, pota, poti) ya usool (baap, dada) ho · maa se mahjoob nahi', 'اولاد (بیٹا، بیٹی، پوتا، پوتی) یا اصول (باپ، دادا) ہو · ماں سے محجوب نہیں', 'any child (incl. son\'s child) or male ascendant · not excluded by the mother', 'بالولد وولد الابن وإن سفل، وبالأب والجد بالاتفاق'), ['akhyafi_blocked_usool_furoo'])] }
  };
  AHWAL.ukht_umm = AHWAL.akh_umm;

  const W = {
    title: T('Is sawal ke warison ke ahwal', 'اس سوال کے وارثوں کے احوال', 'Cases of the heirs in this question', 'أحوال الورثة في هذه المسألة'),
    hint: T('Mazkoora bala sawal mein aane wale warison ke tamam ahwal zail mein darj kiye gaye hain. Sawal mein aane wali halat ke saamne ✅ ka nishan lagaya gaya hai.', 'مذکورہ بالا سوال میں آنے والے وارثوں کے تمام احوال ذیل میں درج کیے گئے ہیں۔ سوال میں آنے والی حالت کے سامنے ✅ کا نشان لگایا گیا ہے۔', 'All the cases (ahwal) of the heirs in the above question are listed below. The case that occurs in this question is marked with ✅.', 'جميع أحوال الورثة الواردين في المسألة أعلاه مذكورة أدناه، ووُضعت علامة ✅ أمام الحال الواردة في المسألة.'),
    day: T('Sabaq', 'سبق', 'Lesson', 'الدرس'),
    kab: T('Kab', 'کب', 'When', 'متى'),
    open: T('Ahwal alag safhe par (print)', 'احوال الگ صفحے پر (پرنٹ)', 'Cases on a separate page (print)', 'الأحوال في صفحة مستقلة (طباعة)'),
    all: T('Saare warison ke ahwal (Day 1–15)', 'تمام وارثوں کے احوال (دن 1–15)', 'All heirs\' cases (Day 1–15)', 'أحوال جميع الورثة (الدروس 1–15)'),
    tip: T('«Ahwal jab tak yaad nahi honge, aap sawalat nahi kar sakte — sirf 12 afraad hain, baar baar dohrayen.» — Ustad sahib', '«احوال جب تک یاد نہیں ہوں گے، آپ سوالات نہیں کر سکتے — صرف 12 افراد ہیں، بار بار دہرائیں۔» — استاد صاحب', '"Until the cases are memorised you cannot solve problems — only 12 people, revise again and again." — the teacher', '«ما لم تُحفظ الأحوال لا تستطيعون حل المسائل — إنما هم 12 شخصاً، فكرروها مراراً.» — الأستاذ')
  };
  const t = (o, lang) => (o && (o[lang] || o.ro)) || '';
  const lg = l => l;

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
  const ORDER = ['zauj', 'zauja', 'ab', 'jadd', 'ab_ab_ab', 'umm', 'jadda_ab', 'jadda_umm', 'jadda_jadd', 'jadda_umm_ab', 'jadda_umm_umm', 'ab_umm', 'ibn', 'bint', 'ibn_ibn', 'bint_ibn', 'ibn_ibn_ibn', 'akh', 'ukht', 'akh_ab', 'ukht_ab', 'ibn_akh', 'akh_umm', 'bint_ukht'];
  const CSS = '.ahwal-box{border:1px solid #d9e2f1;border-radius:10px;margin:8px 0;overflow:hidden;break-inside:avoid}' +
    '.ah-h{background:#eef3fb;padding:6px 12px;font-weight:700;color:#1f3c7a}.ah-d{float:inline-end;font-weight:400;font-size:12px;color:#667}' +
    '.ah-t{width:100%;border-collapse:collapse;font-size:14px}.ah-t td{padding:5px 10px;border-top:1px solid #eef1f6;vertical-align:top}' +
    '.ah-t td.n{width:30px;text-align:center;color:#889}.ah-t tr.hit{background:#e9f7ee}.ah-t tr.hit td{color:#14532d}';
  const api = { AHWAL, W, ORDER, CSS, render, t, lg };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MeeraasAhwal = api;
})(this);
