# Hisaab Engine — v0.10 (Day 1–16, takhti · allati · umariyyatain · jaddat · asabat)

**Roman Urdu:** Meeraas ka hisaab lagane wala engine (Hanafi / Al-Siraji). Hisse **fraction** mein — decimal nahi.
**English:** The inheritance calculation engine. Shares are kept as exact fractions.

| File | Kaam |
|---|---|
| `engine.js` | Engine — `MeeraasEngine.solve({ zauja: 1, ibn: 1 })` |
| `masail-tests.js` | Masail-Bank ke masail + Ustad sahib ka hal (expected) |
| `i18n.js` | 4 zabanon ki ibarat — buttons, table, wajah, qadam |
| `takhti.js` | **v0.4:** ustad sahib ke andaaz ki **takhti (rough work)** — SVG naqsha + **aasaan qadam** (4 zabanein) · `MeeraasTakhti.build(r, heirs, lang, tarka)` |
| `test.html` | Browser mein kholein: (1) saare test ✅/❌ · (2) khud hisaab lagane ka form (4 zabanein) |
| `run-tests.js` | Terminal se: `node run-tests.js` |

## Abhi kya karta hai
- **Waris (37):** zauj, zauja, ibn, bint, ibn-ul-ibn, bint-ul-ibn, ibn ibn-il-ibn (parpota, v0.2), ab, umm, jadd-e-saheeh, haqiqi bhai, haqiqi behan (v0.3), **allati bhai, allati behan (v0.5)**, akhyafi bhai, akhyafi behan, pardada, jaddat (5), nana, bhanji · **v0.10:** bhateeje, bhai ke pote, chacha, chacha zad, chacha ke pote (haqiqi/allati), bhateeji, phuphi
- **Hajb:** jadd baap se · akhyafi usool (baap/jadd) ya furoo se · pota/poti bete se · parpota bete/pote se · poti 2 betiyon se (barabar ya neeche muzakkar na ho) · haqiqi bhai behan baap/dada ya muzakkar furoo se (v0.3)
- **Furooz:** zauj 1/2–1/4 · zauja 1/4–1/8 (kai biwiyan ek hi hissa) · baap/jadd 3 ahwal · bint 1/2–2/3 · poti ke 6 ahwal (beti ki jagah, takmila 1/6, neeche wala ladka asaba banaye — v0.2) · haqiqi behan 1/2–2/3 (v0.3) · akhyafi 1/6–1/3 barabar · maa 1/6–1/3 (2+ bhai behan — har qism)
- **Asaba:** darja 1 furoo (bete/pote/parpote, behnon ke saath 2:1) · darja 2 usool (baap/jadd) · darja 3 haqiqi bhai (behan ke saath 2:1) · haqiqi behan **asaba ma'al-ghair** betiyon/potiyon ke saath (v0.3)
- **Radd:** asaba na ho to nasabi zawil furooz par, hisson ke tanasub se — zaujain par nahi
- **Natija:** asl-e-masla · mukhtasar (sail ko) · tasheeh (fi kas) · har hisse ki **wajah** (key)

## v0.10.1 — Hifazat: «App ka safha» button hataya · 21 Dec 2026
- App ke oopar se **«🏠 ایپ کا صفحہ»** button hata diya; home page (index.html) se **«📜 App ka safar»** aur **«📂 Project files (GitHub)»** ke links bhi hata diye — talaba ko sirf kaam ki cheezein (hisaab, video, ahwal, kitabein, quiz)
- Header aur disclaimer mein «sabaq 1–15» → **«sabaq 1–16»**

## v0.10 — Asabat ke 4 darje · 21 Dec 2026 (Day 16)
- **Asaba bi-nafsihi ke 4 darje (kitab + class):** (1) **jaz-ul-mayyit** — beta, pota, parpota · (2) **asl-ul-mayyit** — baap, dada, pardada · (3) **jaz-ul-ab** — haqiqi/allati bhai aur un ki muzakkar aulad · (4) **jaz-ul-jadd** — haqiqi/allati chacha aur un ki muzakkar aulad
- **Tarjeeh ki 3 wujooh:** pehle **darja** · phir **qurb** (waaste kam) · phir **quwwat-e-qarabat** (haqiqi = baap + maa, allati = sirf baap) — mahjoob ki wajah bhi isi tarah: «tarjeeh: darja / qurb / quwwat»
- **10 naye waris (asaba):** allati bhateeja · haqiqi aur allati bhai ka pota · haqiqi aur allati chacha · haqiqi aur allati chacha zad bhai · haqiqi aur allati chacha ka pota — «Ibn-ul-akh» ab «haqiqi bhateeja» (⏳ tajweez khatam ✅)
- **2 nayi zawil arham:** **bhateeji** aur **phuphi** — bhai ke saath bhi **asaba bil-ghair nahi** (yeh sirf beti, poti, haqiqi aur allati behan ka haq hai) — class ki misaal: chacha + phuphi → sara maal chacha ka
- **Dadi + dada (G-5):** Siraji «إلا أم الأب وإن علت فإنها ترث مع الجد» class mein parha → tajweez se **ustad ✅** (dada dadi ka waasta nahi)
- Kitab «Siraji Tamaam Sawalaat» ke **21 chacha wale masail** ab app mein → sab kitab se match (normal **106/106**)
- Kitab ki mashq (safha 63–64) **E-10…E-14** tajweez · class ki misalein **E-1…E-9** ustad
- **Test:** ustad **89/89 ✅** · takhti **125/125 ✅**

## v0.9 — Jaddat ke 5 zawabit · maa ke ahwal ki takhti · 17 Dec 2026 (Day 15)
- **Ustad sahib ne khud class mein farmaya:** baap/dada ke liye «**فرض مع التعصیب**» — App mein v0.8 se yahi hai ✅ (PDF mein bhi «فرض مع التعصیب (سدس و عصبہ)»)
- **Jaddat ab kitab ke zawabit par** (tajweez se ustad): maa ke hote sab mahjoob (ittihad-e-sabab) · waasta ke hote zul-waasta mahjoob · **qareeb jadda (khud mahjoob ho tab bhi)** door wali ko mahjoob · ek darje wali sab **ek suddus** mein
- **Naye waris (doosra darja):** «Umm-ul-jadd (pardadi)» · «Umm umm-il-ab (dadi ki maa)» · «Umm umm-il-umm (parnani)» — takhti mein sab jaddat ek giroh
- D15 takhti ke 9 masail **M-1…M-9** ✅ · umariyyatain **U-1…U-3 tajweez → ustad ✅** · G-1…G-4 → ustad (zawabit) · kitab ki mashq **Q-1…Q-4** · sirf «dadi + dada» abhi tajweez (note)
- **Test:** ustad **79/79 ✅** · takhti **111/111 ✅**

## v0.8.2 — Zaban ki pattee · 17 Dec 2026
- Zaban ka chhota sa dropdown neeche chhupa tha — ab **«Khud hisaab lagayen» ke bilkul oopar peeli pattee**: «🌐 Zaban · زبان · Language · اللغة» + 4 button (Roman Urdu · اردو · English · العربية); chuni hui zaban ka button neela

## v0.8.1 — Kitab ki mashq ke waris · 17 Dec 2026
- Dada ka naam **«Ab-ul-ab (dada)» / «اب الاب (دادا)»** (pehle «Jadd-e-saheeh») — ahwal mein «jadd-e-saheeh» wazahat ke taur par baqi
- Naye khaane: **«Ibn-ul-akh (bhateeja)»** — asaba, bhaiyon ke baad; qareeb asaba ho to mahjoob (⏳ tajweez + note) · **«Bint-ul-ukht (bhanji)»** — zawil arham
- Kitab safha 50–51 ke **16 sawal** ab sab app mein daal sakte hain — hal Masail-Bank mein

## v0.8 — Ustad sahib ki hidayaat (17 Dec 2026)
- **Takhti ka naya andaaz:** oopar masla · phir **«میت» wali lakeer** (gol lakeer, «میت / Mayyit» ke saath) · **waris lakeer ke NEECHE** · un ke neeche haal · phir **khari kasr** (oopar chhota 1, lakeer, neeche 2) · sab se neeche hisse
- **Zarb sada:** board par ab do qataarein nahi — sirf aakhri masla aur aakhri hisse; ek chhoti line: «Asl masla 4 · kasr se bachne ke liye 2 se zarb → 8 (tafseel aasaan qadam mein)»
- **Baap / dada / pardada (beti ke saath):** «Suddus + Asaba» ki jagah Siraji ki istilah **«فرض مع تعصیب» (Farz ma'a ta'seeb)** — wajah mein «(suddus aur asaba)» · ahwal mein bhi: farz-e-mutlaq · farz ma'a ta'seeb · ta'seeb-e-mahz

## v0.7.6 — Tareekh aur waqt · 17 Dec 2026
- Jawab ke oopar (fatwa ki tarah): «Tareekh: 17 December 2026 (8 Rajab 1448 AH) · Waqt: 12:24 AM» — **ishvi + hijri** (umm-ul-qura hisaab; chaand ke mutabiq ek din ka farq mumkin) · 4 zabanein
- Takhti ke neeche bhi yahi line (print / PDF mein aati hai) · «Jawab copy karein» ke text mein bhi

## v0.7.5 — Pardada (ab ab-il-ab) · 17 Dec 2026 (kitab ka sawal 5)
- Naya khaana **«Ab ab-il-ab (pardada)»** — jadd-e-saheeh «وإن علا»: baap aur dada na hon to **bilkul dada ki tarah** (suddus / suddus + baqi / asaba); baap ya dada ho to mahjoob
- Sawal 5 (poti, nana, pardada) → **6: poti 3 · pardada 1 + 2 = 3 · nana zawil arham** · tests R-3, R-4, R-5 · ahwal safhe par pardada

## v0.7.4 — Jawab mein «kul … hisson mein se» · 17 Dec 2026 (talib-e-ilm ki tajweez)
- Har point: «Pota ko 5 hisse milenge **kul 6 hisson mein se** — yaani kul tarke ka 5/6» · kai waris: «… mil kar 18 hisse milenge kul 144 hisson mein se — har ek ko 9 hisse» · 4 zabanein
- Wajah wazeh: «Pota — asaba (**beta maujood nahi; pota muzakkar aulad hai**)» · parpota bhi isi tarah

## v0.7.3 — Ghalat ginti se hifazat · 16 Dec 2026
- Baap, maa, zauj (khawand), dada, dadi, nani, nana: **sirf 1** · zauja: **4 tak** · baqi: 50 tak — zyada likhein to App **foran theek** kar deti hai aur peela paigham: «Ab (baap) sirf 1 ho sakta hai — 1 kar diya.» (4 zabanein)
- Minus ya aadha adad (−3, 1.5) → poora adad / 0 · khaali khaana → 0
- Engine mein bhi yahi hifazat (`maxOf`) — koi bhi ghalat input crash nahi karta · zauj + zauja ek saath → paigham, hisaab nahi

## v0.7.2 — Nana (ab-ul-umm) · 16 Dec 2026
- Naya khaana **«Ab-ul-umm (nana)»** — jadd-e-fasid, **zawil arham**: takhti par «Zawil arham», jawab mein «kuch nahi milega (zawil arham)» + wajah · maa, akhyafi waghaira par koi asar nahi
- Sirf zawil arham (aur miyan/biwi) hon → note: «zawil arham ka bab abhi nahi parha»
- Tests **R-1** (kitab ka sawal: baap, beta, nana → 6: 1 · 5 · nana kuch nahi), **R-2** · ahwal safhe par nana

## v0.7.1 — Naya layout · 16 Dec 2026
- App khulte hi **«🧮 Khud hisaab lagayen»** sab se oopar — scroll ki zaroorat nahi
- Ustad sahib ke masail ka test ab neeche **band (kholne ke liye click)** — «🧪 Ustad sahib ke masail ka test (63 / 63 ✅)» — sab kuch wahi, sirf chhupa hua
- Header: «Nisf-ul-Ilm — Meeraas Aasan» + «🏠 App ka safha» link · 40 second video naye layout ke mutabiq

## v0.7 — Dadi aur nani (jaddat-e-saheeha) · ⏳ tajweez · 16 Dec 2026
- Naye waris: **Umm-ul-ab (dadi)** aur **Umm-ul-umm (nani)** — har ek zyada se zyada 1
- Qawaid (Siraji ki ibarat se, **AI tajweez — ustad sahib se tasdeeq baqi**): dono ko mil kar **ek suddus**, barabar · **maa** se dono mahjoob · **baap** se sirf dadi mahjoob · **dada** se dadi mahjoob nahi · nani baap se mahjoob nahi
- Takhti mein dadi + nani ek giroh (jaise akhyafi): «Suddus (1/6) (mil kar)» → zaroorat ho to zarb (6 × 2 = 12)
- Jawab ke saath note: «⏳ jaddat ke ahwal abhi class mein nahi parhe» · **Nana (ab-ul-umm)** jadd-e-fasid hai — zawil arham, is liye app mein nahi
- Ahwal safhe par dadi/nani ke ahwal (4 zabanein) · tests **G-1…G-5** (tajweez)
- Abhi nahi: oopar ki jaddat (pardadi, parnani), «qurba ba'da ko mahjoob karti hai», zawil arham

## v0.6.1 — Jawab ka muqaddima points mein · 16 Dec 2026
- **Naya: «📘 Is sawal ke warison ke ahwal»** (`ahwal.js` + alag safha `ahwal.html`) — har waris ke **saare ahwal** (zauj 2, zauja 2, baap 3, dada 4, maa 3, beti 3, poti 6, haqiqi behan 5, allati behan 7, akhyafi 3, beta/pota/bhai) · jo haal **is sawal mein laagu** hua us par **✅** aur hara rang · neeche link: «Ahwal alag safhe par (print)» aur «Saare warison ke ahwal (Day 1–14)» — talaba ke liye yaad karne ki sheet · Roman Urdu / Urdu / English / **Arabi** (Siraji ki ibarat ke qareeb)
- «Soorat-e-mas'oola…» wala lamba paragraph ab **4 bullets** mein: (1) tajheez-o-takfeen → (2) qarz → (3) wasiyyat (1/3 tak) → (4) baqi tarka {F} hisson mein — aakhri bullet bold
- Jawab se **percentage (%) hata di** — ab sirf hisse aur kasr (maslan «1 hissa — yaani kul tarke ka 1/2»), jaise ustad sahib aur fatawa mein
- «Jawab copy karein» ke text mein bhi «•» ke saath — WhatsApp par seedha bhej sakte hain · chaaron zabanein

## v0.6 — Maa ke 3 ahwal · umariyyatain · 16 Dec 2026
- **Umariyyatain ab engine mein** (pehle sirf note tha): zauj/zauja + maa + **baap** → maa ko **baqi ka sulus** — zauj ke saath 1/6, zauja ke saath 1/4 · takhti par «**Sulus-e-baqi (1/6)**»
- Baap ki jagah **dada** → maa **sulus-ul-kul** (tarafain, alaihil fatwa; Imam Abu Yusuf ka qaul note mein)
- Tarteeb: pehle aulad, phir **2 bhai behan** (kisi bhi qism ke, mahjoob hon tab bhi), phir baap + zauj/zauja
- D14 takhti ke 11 masail: **K-1…K-10** ✅ · L-5, L-6, L-9, L-11 tajweez → **ustad ✅** · umariyyatain tajweez **U-1…U-5**
- **Test:** ustad **63/63 ✅** · takhti **88/88 ✅**

## v0.5.1 — Jawab mukammal jumlon mein (fatwa ke andaaz par) · 15 Dec 2026
- Takhti aur aasaan qadam ke **neeche** naya hissa **📜 Jawab** — darul-ifta ke fatwon ki tarz par: «الجواب حامداً ومصلياً» · pehle **tajheez-o-takfeen, qarz, wasiyyat (1/3 tak)** · phir «baqi kul tarka **F** barabar hisson mein»
- **Point ba point**, har waris ke liye poora jumla: «Umm (maa) ko 4 hisse milenge — yaani kul tarke ka 4/27 (14.81%). Wajah: … Raqam: …» · mahjoob: «… ko kuch nahi milega (mahjoob). Wajah: …»
- **Tafseel** (Darul Uloom Deoband ki tarz): «Bint 2 × 8 = 16 · … · Kul 27» · awl/radd ho to us ki wazahat · aakhir mein «Wallahu a'lam bis-sawab» + «taleemi jawab hai, fatwa nahi»
- **📋 Jawab copy karein** — WhatsApp/email ke liye saada text · print mein bhi shamil · **purane sab hisse (takhti, qadam, jadwal, PNG, PDF) waise hi**

## v0.5 — Allati bhai/behan · 15 Dec 2026
- **Allati behan ke 7 ahwal** (D13): mahjoob bil-zukoor (usool, muzakkar furoo, haqiqi bhai) · nisf · sulusan · asaba ma'al-ghair · **suddus** ek haqiqi behan ke saath (takmila) · **mahjoob bil-inath** (2+ haqiqi behnein sulusan le lein, ya haqiqi behan asaba ma'al-ghair) · asaba bil-ghair allati bhai ke saath
- **Allati bhai:** asaba (haqiqi bhai aur haqiqi behan-asaba ke baad) · fa'ida: haqiqi behan asaba ho to allati bhai bhi mahroom
- Maa ka suddus: allati bhi «bhai behan» mein shamil
- D13 takhti ke 9 masail: H-3, H-6…H-9 tajweez → **ustad ✅**; naye H-13…H-16 ✅ · allati tajweez **L-1…L-13**
- **Test:** ustad **49/49 ✅** · takhti **73/73 ✅**

## v0.4 — Takhti (rough work) · 14 Dec 2026
- Jawab ke saath **takhti**: upar masla («6 رد 4», «6 عول 7», «3 × 3 = 9»), waris ke naam, haal **lafz aur adad dono** — «Sumun (1/8)», «Suddus (1/6) + Asaba», «Asaba bil-ghair (2:1)», pehli lakeer asl ke hisse, doosri lakeer zarb ke baad — bilkul board ki tarah
- **Aasaan qadam** (8–12): waris → mahjoob aur kyun → har ek ka hissa → masla kitne se aur kyun → baqi / awl / radd → zarb kyun → aakhri masla → har ek ko → jama check → raqam
- Buttons: **🖼️ Takhti tasveer (PNG)** (WhatsApp ke liye) · **🖨️ Sirf takhti print / PDF** · purana tafseeli jadwal ab "click se kholein" mein
- Akhyafi bhai behan takhti par **ek khana** (sulus/sudus mil kar) · asaba mein larki pehle, larka baad (takhti ki tarah)
- **Tasdeeq:** `run-tests.js` har masle ki takhti ko engine se milata hai — **56/56 ✅** (49 ustad ke tareeqe par; 7 mein «radd + miyan/biwi» — tareeqa aage aayega, is liye sirf natija)

## Test ka natija (16 Dec 2026)
**Ustad sahib ke 63 masail: 63 ✅** (D14: K-1…K-10, L-5, L-6, L-9, L-11) · takhti 93/93 · jaddat tajweez G-1…G-5

### 15 Dec 2026
**Ustad sahib ke 49 masail: 49 ✅** (D13: H-3, H-6…H-9, H-13…H-16 takhti se pakke) · tajweez: P-4, P-9, H-1, H-2, H-4, H-5, H-10…H-12, L-1…L-13 · 1 pending (⏳ Z-11) · takhti 73/73

### Pichla (14 Dec 2026)
**Ustad sahib ke 40 masail: 40 ✅** (D12: P-1, P-2, P-3, P-5…P-8 takhti se pakke)

### Pichla (10 Dec 2026)
**Ustad sahib ke 33 masail: 33 ✅** (N-1…N-8 D11 mein takhti se pakke) · 9 tajweez (📝 P-1…P-9 poti) · 1 pending (⏳ Z-11 awl) · bahar ki tasdeeq 1/1 (🌐 X-1)

**v0.2 (D11):** calculator mein upar hidayat: «har rishta **mayyit** ke aitbaar se chunein» (4 zabanein).

## ⏳ Abhi nahi (course mein aage)
Awl ke qawaid (engine sirf andaza dikhata hai) · umariyyatain · haqiqi/allati bhai behan · jadda · chacha waghera · tasheeh ke qawaid (engine lcm se karta hai) · munasakha · zawil arham · hamal · mafqood

> Har Mirath sabaq ke baad: naye qawaid `engine.js` mein, naye masail `masail-tests.js` mein — phir `test.html` se jaanch.
> ⚠️ Taleemi madad — **fatwa nahi**.
