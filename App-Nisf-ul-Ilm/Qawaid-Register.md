# Qawaid Register — Hisaab engine ke liye

> Source: D = Meeraas Day, U = Ustad sahib ki PDF (Behtar Edition). Status: ✅ parha · ⏳ abhi aana hai

## 1. Tarke ke huqooq (tarteeb)
| # | Qaida | Source | Engine |
|---|---|---|---|
| 1 | Tajheez o takfeen → duyoon → wasiyyat (1/3 tak) → waris | D2-D4 | Input: total, karz, wasiyyat; wasiyyat = min(wasiyyat, 1/3 of baqi) unless waris ijazat |
| 2 | Dain-us-sehat, dain-ul-marz (dain-ul-ibad); dain-ullah sirf wasiyyat se | D3-D5 | Karz ki qismein (tarteeb) |

## 2. Waris ki 10 aqsam (tarteeb)
| # | Waris | Engine |
|---|---|---|
| 1 | Zawil furooz | Fixed shares |
| 2 | Asaba nasabi | Baqi sab |
| 3-4 | Asaba sababi aur us ke asabat | Aaj kal nahi — skip (option) |
| 5 | Radd — sirf 10 nasabi zawil furooz par, hisson ke tanasub se (zaujain par nahi) | Radd step |
| 6 | Zawil arham | ⏳ tafseel baad mein |
| 7 | Mola-e-muwalat | Edge case input |
| 8 | Muqarr lahu bin-nasab alal ghair | Edge case input |
| 9 | Musa lahu bi jami al-mal | 1/3 pehle, waris na hon to 2/3 bhi |
| 10 | Bait-ul-mal → aaj kal zinda zauj/zauja | Fallback |

## 3. Hisse
| Hissa | Value |
|---|---|
| Nisf | 1/2 |
| Rubu | 1/4 |
| Sumun | 1/8 |
| Sulusan | 2/3 |
| Sulus | 1/3 |
| Suddus | 1/6 |

## 4. Mawani (mahroom — waris list se nikal do, kisi par asar nahi = ka'adam)
| # | Mani | Kis ke liye | Engine |
|---|---|---|---|
| 1 | Raqq (ghulami) — wafir ya naqis (mudabbar bhi) | Sab | `isSlave` → remove |
| 2 | Qatl-e-moris — sirf woh qatl jis mein qisas ya kaffara ho | Sab | `killedDeceased` + `qatlType` (table 4a) |
| 3 | Ikhtilaf-e-deenain (murtad kisi ka waris nahi; kuffar aapas mein ek millat) | Muslim/kafir | `religion` compare |
| 4 | Ikhtilaf-e-darain — haqiqatan (harbi-zimmi; 2 harbi alag mulk) ya hukman (musta'min-zimmi) | Sirf kuffar | `dar` compare (sirf jab dono kafir) — D9: **aam alag mulk** (jang/dushmani nahi) hon to waris |

### 4a. Qatl ki 5 qismein (D6) — kab mahroom?
| # | Qism | Misal | Qisas | Diyat | Kaffara | Mahroom? |
|---|---|---|---|---|---|---|
| 1 | Amd | Aala-e-qatl (talwar, goli, khanjar, loha) | ✓ | ✗ | ✗ | **✓** |
| 2 | Shibh-e-amd | Lathi, gala dabana, dubona | ✗ | ✓ | ✓ | **✓** |
| 3 | Khata | Hiran samajh kar teer | ✗ | ✓ | ✓ | **✓** |
| 4 | Shibh-e-khata | Neend mein karwat | ✗ | ✓ | ✓ | **✓** |
| 5 | Bis-sabab | Raaste mein kunwan / pathar | ✗ | ✓ | ✗ | **✗** |

Rule: `mahroom = qisas || kaffara` → types 1-4. Kaffara: ghulam azad ya 60 musalsal roze (it'am nahi).

## 5. Hajb (mahjoob — dusron par asar ho sakta hai)
| # | Qaida | Misal |
|---|---|---|
| 1 | Wasta → zul-wasta mahjoob, agar wasta sara maal le sakta ho | Beta → pota |
| 1a | Istisna: Maa ke hote akhyafi mahjoob nahi | |
| 2 | Qareeb → door mahjoob | Baap → dada |
| 3 | Kabhi mahjoob nahi: abawan, ibnan, zaujan | |
| 4 | Mahjoob ka asar: akhyafi bhai behan (baap se mahjoob) bhi maa ko 1/3 → 1/6 | |
| 5 | Qareeb → door: sab jaddaat "maaen" hain — maa ke hote har jadda (dadi bhi) mahjoob (D6) | Maa → dadi |
| 6 | Mahroom ka'adam (koi asar nahi); mahjoob asar daal sakta hai | Qatil beta + pota → pota waris |

## 6. Ahwal (U)
| Waris | Ahwal |
|---|---|
| Baap ✅ D7, D8 | Aulad nahi: asaba (*at-ta'seeb al-mahz*) · Muzakkar aulad: 1/6 (*al-farz al-mutlaq*) · Sirf muannas aulad: 1/6 + asaba (*al-farz wat-ta'seeb ma'an*) — **sirf mayyit ki aulad par mauqoof** (B-1…B-4 se test). Par-poti = beti ki jagah (D8) |
| Jadd-e-saheeh ✅ D8 | **4 ahwal:** Baap zinda: **mahjoob** (wasta) — phir aulad dekhne ki zaroorat nahi · Baap nahi + aulad nahi: **asaba** · Baap nahi + muzakkar aulad: **1/6** · Baap nahi + sirf muannas aulad: **1/6 + asaba** (J-1…J-5 se test) |
| Akhyafi bhai/behan ✅ D9 | **3 ahwal:** Usool (sirf **muzakkar**: baap, jadd-e-saheeh) ya furoo (aulad) hon: **mahjoob** · Mayyit **kalala** + akhyafi **1**: **1/6** · kalala + **2+**: **1/3 barabar** (muzakkar = muannas — 2:1 nahi). **Maa, nani, dadi** se mahjoob nahi. Ahwal: apni tadad + usool/furoo par mauqoof (A-1…A-8 se test) |
| Zauj ✅ D10 | Mayyit (biwi) ki aulad nahi: 1/2 · Aulad: 1/4 — **biwi (mayyit) ki aulad** dekho, khawand ki nahi (pehle nikah ki aulad bhi shamil) — Z-1…Z-3, Z-9 se test |
| Zauja ✅ D10 | Mayyit (khawand) ki aulad nahi: 1/4 · Aulad: 1/8 — **kai biwiyan: ek hi rub'/sumun barabar** (har ek ko alag nahi) — Z-4…Z-7, Z-10 se test |
| Bint ✅ D10 | 1 (beta nahi): 1/2 · 2+ (beta nahi): 2/3 barabar · Beta ho: **asaba bil-ghair** (2:1) — furooz se nikal kar asaba mein; asaba na ho to 1/2 ya 2/3 ke baad **radd** se sara maal (N-1…N-8 — ghar ka kaam, D11 mein hal) |
| Bint-ul-ibn | Beta: mahjoob · 1: 1/2 · 2+: 2/3 · 1 beti ke saath: 1/6 takmilatan lis-sulusain · 2 betiyon ke saath: mahjoob · barabar/neeche pota: asaba bil-ghair |
| Maa, jadda, behnen (haqiqi/allati) | ⏳ |

## 7. Ta'reefat (engine ke filters)
| Term | Rule |
|---|---|
| Aulad | Bila wasta ya muzakkar ke wasta se (beta, beti, pota, poti...) — nawasa/nawasi nahi |
| Usool | Baap, jadd-e-saheeh — **ahwal mein sirf muzakkar usool**; maa, dadi, nani shamil nahi (D9) |
| Furoo | Aulad neeche tak |
| Kalala | Usool (baap, jadd-e-saheeh) aur furoo (aulad) zinda nahi — nawasa/nawasi hon to bhi kalala; **akhyafi sirf kalala mein waris** (D9) |
| Jadd-e-saheeh | Rishte mein aurat nahi |
| Jadda-e-saheeha | Rishte mein jadd-e-fasid nahi — **aurat ka wasta ho sakta hai** (nani = saheeha; nana ki maa = fasida) (D7) |
| Auraton ki hadd | Ek jins ki auraton ko furooz mein max 2/3 |
| Jadda-e-fasida | Rishte mein jadd-e-fasid aa jaye — nana ki maa, dadi ke walid ki maa (D6) |
| Hisson ka rishta | 1/8 ×2 = 1/4 ×2 = 1/2 · 1/6 ×2 = 1/3 ×2 = 2/3 (asl-e-masla ke liye mufeed) (D6) |
| Asaba nasabi (misalein) | Baap, dada, beta, pota, chacha, chacha ka beta (D6) |
| Hamesha hissa | Abawan, ibnan, zaujan — kabhi mahjoob nahi (D6) |
| Rishte | Har rishta **mayyit ke aitbar se** (input form mein "mayyit ka …") (D7) |
| Ibn / walad | Ibn = sirf beta; walad = beta + beti = "aulad" (D7) |
| Asaba sirf mard | Asaba nasabi (binafsihi) sirf muzakkar; aurat (beti) sirf **bil-ghair** — bhai ke saath (D7) |
| Asaba bil-ghair | Beta apni behan (beti) ko asaba bana deta hai — *bi-sabab al-ghair*; taqseem 2:1 (lil-zakari misl hazz al-unsayain) (D7) |
| Ibn / walad (Siraji) | *'adam al-walad wa walad al-ibn* = na beta/beti, na pota/poti (neeche tak) (D8) |
| Nafar | 3–10 ki jamaat; adad ke saath = fard — "isna ashara nafaran" = 12 afraad (D8) |
| Jaddaat | Upar ki sab auratein "door ki maaen" — nani, dadi, parnani … (D8) |
| Jadd-e-fasid (misal) | Dada ka nana (dada ki maa ka baap) — beech mein aurat (D8) |

## 8. Hisaab ke qadam — jo D7, D8, D9 mein dikhaye gaye (ibtidai)
| # | Qadam | Engine |
|---|---|---|
| 1 | **Asaba ki tarteeb:** pehle furoo (aulad), phir usool (baap, dada) — muzakkar aulad ho to wahi asaba | `asabaOrder = [furoo, usool, ...]` |
| 2 | **Pehle zawil furooz, phir asaba:** furooz de kar jo bache woh asaba ko | `remainder = 1 - sum(furooz)` |
| 3 | **Masla (asl):** hisse ka maqam — suddus ho to 6 se, sulus ho to 3 se | `base = lcm(denominators)` |
| 4 | **Tasheeh (ibtidai):** hissa waris par pura taqseem na ho to **poore masle ko ek adad se zarb** — kisi ka hissa nahi badalta (6×3 = 18) | `scale = lcm(base share, heads)` — tafseeli qawaid ⏳ |
| 5 | **Muzakkar = 2 muannas:** asaba bil-ghair mein "heads" = beta 2, beti 1 | `heads = 2*males + females` |
| 6 | **Likhne ka tareeqa:** lambi lakeer (mayyit), upar "masla" + adad, neeche waris · haal · hissa — nuqte nahi | UI: result table isi shakl mein |
| 7 | **Asaba ki poori tarteeb (D8) — 4 darje, sirf muzakkar:** (1) furoo: beta, pota, parpota · (2) usool: baap, dada, pardada · (3) baap ki aulad: bhai, bhateeja … neeche tak · (4) dada ki aulad: chacha, chacha ki aulad … neeche tak. Pehla darja ho to agla nahi. Bhai ka rishta **baap ke wasta** se dekho | `asabaLevels = [furoo, usool, juzAb, juzJadd]` — pehla ghair-khaali darja |
| 8 | **Zawil furooz nahi** → sara maal asaba ko (D8) | `if furooz.empty: all → asaba` |
| 9 | **Mukhtasar jawab (D8):** sail ko aasan shakl — masla 6 mein 3 : 3 ho to "2 hisse, 1 : 1" | `display = reduceByGcd(shares)` — dono dikhao (asl hal + mukhtasar) |
| 10 | **Hisson ka rishta (D8, Siraji):** *'ala-t-taz'eef wat-tanseef* — 1/8→1/4→1/2 aur 1/6→1/3→2/3 (8 aur 6 ke adad se) | `fractions` table; asl-e-masla ke liye mufeed |
| 11 | **Paise mein (D8):** pehle hissa maloom karo, phir tarka ÷ masla × hissa (50 lakh ÷ 6 = 1 suddus) | `amount = tarka * share` (fraction) — rounding UI mein |
| 12 | **Radd (D9) — amal:** furooz de kar baqi bache, asaba **na** ho (darja 2 nahi; 3–4 mu'tiq aaj nahi) → **5wan darja: nasabi zawil furooz par radd** — **zaujain par nahi**; *hisson ke tanasub se* = barabar the to barabar, kami-beshi thi to usi nisbat se | `if remainder>0 and no asaba: distribute remainder to nasabi sharers ∝ shares` |
| 13 | **2:1 qaida (D9):** bhai behan ikatthe — beta/beti, pota/poti, haqiqi, allati: **muzakkar = 2 muannas** · **istisna: akhyafi — barabar** | `ratio = 1:1 if akhyafi else 2:1` |
| 14 | **Sail ko jawab (D9):** radd ke baad aksar "sara maal X ko" ya "N hisse" — masla 3 (1+2) → 5 sar ho to masla **5** | `display = reduceByGcd(sharesPerHead)` |
| 15 | **Aulad kis ki? (D10):** zauj/zauja ke hisse mein **sirf mayyit ki aulad** — zauj ke liye biwi (mayyit) ki, zauja ke liye khawand (mayyit) ki; aulad = beta, beti, pota, poti … (muzakkar wasta) | `hasChild = deceased.descendants(nonFemaleLink).length > 0` |
| 16 | **Kai biwiyan (D10):** 1/4 ya 1/8 **ek hi** — sab mein barabar | `wives.share = (hasChild ? 1/8 : 1/4) / wives.count` |
| 17 | **Asl-e-masla (D10, ibtidai):** aisa adad jis se **har hissa** nikle — 1/4 + 1/6 → **12**; 1/8 + 2/3 → **24**; 1/8 + 2/3 + 1/6 → **24**; sirf 1/4 → 4; sirf 1/8 → 8 · "6 se 1/4 nahi nikalta (1.5)", "8 se 1/3 nahi" — qawaid aage | `base = lcm(denominators)` ✅ (12, 24 test) |
| 18 | **Mukhtasar jawab (D10):** 12 → zauja 3 : akhyafi 9 = **1 : 3 → 4** · 24 → zauja 3 : banat 21 = **1 : 7 → 8** (talib-e-ilm ki tajweez, Ustad sahib ne qubool ki) | `reduceByGcd` ✅ |
| 19 | **Ek qism ki auraton ki hadd (D10):** furooz ke taur par max **2/3** — 2 ho ya 5 | `femaleGroupShare = min(2/3, …)` |
| 20 | **Nawasa/nawasi (D10):** aulad nahi — zawil arham (asaba aur radd ke baad) | filter: female link → zawil arham |
| 21 | **Mafqood (D10, zubani):** "ghaliban **90 saal** ki umr tak" maal taqseem nahi — tafseel aage | ⏳ |
| 22 | **Rishta mayyit se (D11 — Ustad aur PDF safha 26):** «nisbat jo dekhni hai, woh **marne wale mayyit** ke aitbaar se» — beta, beti, baap, behan sab **mayyit ke** | UI hint `relHint` (4 zabanein) ✅ v0.2 |
| 23 | **Kabhi mahroom nahi (D11 i'aada):** 6 waris — *abawan* (maa, baap), *ibnan* (beta, beti), *zaujan* (miyan, biwi) | `neverBlocked = [ab, umm, ibn, bint, zauj, zauja]` |
| 24 | **Poti = beti ki jagah (D11, PDF 40):** beti na ho to poti beti ki jagah; beti aur poti na hon to **parpoti** — neeche tak («lakar-poti») | `level(n)`: sab se ooncha level = "beti" |
| 25 | **Poti ke 6 ahwal (D11):** (1) **mahjoob bil-ibn** — koi bhi beta (sirf us ka baap nahi; chacha bhi) · (2) akeli — **nisf** · (3) 2+ — **sulusan** · (4) ek beti ke saath — **suddus** *takmilatan lis-sulusain* (ek ho ya zyada, ek hi suddus) · (5) 2 betiyon ke saath — **mahjoob bil-banat** · (6) barabar ya **neeche** koi muzakkar (pota, parpota) — **asaba bil-ghair** | ✅ v0.2: `ibn_ibn_ibn` + `poti_with_lower_male` |
| 26 | **Neeche wala ladka (D11, haal 6):** apne **barabar** wali ko asaba banata hai, aur **oopar** sirf unhein jo **mahroom** ho rahi thin — jise hissa (suddus) mil raha hai us par **asar nahi** | `if (bint>=2 && lowerMale) bint_ibn.asaba` · `if (bint==1) bint_ibn = 1/6` ✅ |
| 27 | **Pota/parpota ki tarteeb (D11):** qareeb wala muzakkar door wale ko mahjoob karta hai — beta → pota → parpota | `ibn_ibn_ibn.blocked if ibn || ibn_ibn` ✅ |
| 28 | **Radd likhne ka tareeqa (D11):** «3 ke aage **radd** likh kar aage **2**» — masla 3 → radd → 2 (2 betiyan) | display: `asl → radd → newBase` |
| 29 | **24 kab (D11):** sumun aur sulusan ikatthe — «aisa chhota adad jis ke 8 bhi hisse hon aur 3 bhi» → 24 | `lcm(8,3)=24` ✅ |
| 30 | **Sotele maa-baap / sotele bachche (D11, PDF 21):** aapas mein waris **nahi** — sotan ke bachche apni maa ke waris | heir list mein nahi ✅ |
| 31 | **Siraji (D11):** «al-jaddu as-saheehu kal-abi illa fi arba'i masa'il» — jadd baap ki tarah, **4 masail** ke siwa (aage); jadd ke ahwal wahi 4 | ⏳ 4 masail |
| 32 | **Radd ka tareeqa (D12):** «radd mein jitne hisse hote hain, masla wapas usi pe aa jata hai» — poti + beti: «**6 radd 4**» (3 : 1) | `radd → newBase = majmua-e-siham` ✅ |
| 33 | **Zarb (D12):** asaba ke hisse poore na batein to «jitne ki zaroorat ho, **poore masle** ko usi se zarb» — 2 × 3 = 6, 3 × 3 = 9 | `tasheeh = lcm(...)` ✅ |
| 34 | **Ek waqt mein ek (D12):** waris ya zawil furooz se ya asaba se — **dono ek saath sirf baap** (aur us ki jagah dada, pardada …) | ✅ (sirf `father_sixth_plus_residue`) |
| 35 | **Poti pote ke saath (D12):** asaba bil-ghair — **suddus nahi** (chahe ek beti ho) | ✅ `poti_with_pota` pehle |
| 36 | **Tashbib (D12, Siraji):** 3 fareeq — ulya (F1) nisf · wusta (F1) + ulya (F2) suddus takmila · baqi mahroom, magar **ghulam** apni barabar wali aur oopar ki **be-hisse** walion ko asaba banaye | ⏳ parpoti/lakar-poti engine mein nahi |
| 37 | **Haqiqi behan — 5 ahwal (D12):** (1) **mahjoob** — usool (baap, dada) ya **muzakkar** furoo · (2) **nisf** — usool/furoo (muzakkar **aur** muannas) nahi, haqiqi bhai nahi, ek · (3) **sulusan** — 2+ · (4) **asaba ma'al-ghair** — betiyon/potiyon ke saath · (5) **asaba bil-ghair** — haqiqi bhai ke saath (2:1) | ✅ v0.3: `akh`, `ukht` |
| 38 | **Hadith (D12):** «اجعلوا الأخوات مع البنات عصبة» — behnon ko betiyon ke saath asaba bana do; **allati** behnein bhi isi mein | ✅ `sister_maal_ghair` (allati ⏳) |
| 39 | **Asaba bil-ghair vs ma'al-ghair (D12):** bil-ghair = **muzakkar** ki wajah se · ma'al-ghair = **muannas** (beti/poti) ki wajah se | ✅ |
| 40 | **Asaba ke darjaat (D12 takhti):** 1 beta/pota … · 2 baap/dada … · 3 bhai/bhatija … · 4 chacha/us ki aulad | `asabaKeys` tarteeb ✅ (1–3) |
| 41 | **Haqiqi behnon ke ahwal** usool, furoo aur haqiqi bhaiyon par **mauqoof** (D12 fa'ida) | ✅ |
| 42 | **Maa ka suddus (D12 ke saath):** 2+ bhai behan — **har qism** (haqiqi, allati, akhyafi) | ✅ `allSiblings` |
| 43 | **Haqiqi behan ki qaidein (D13 i'aada):** haal 1 mein «**muzakkar** furoo» ki qaid, haal 2 mein **nahi** — beti/poti ho to behan asaba ban jaati, beta/pota ho to mahjoob, haqiqi bhai ho to bil-ghair | ✅ |
| 44 | **Bil-ghair vs ma'al-ghair — doosra farq (D13):** bil-ghair mein woh «ghair» (bhai) **khud bhi asaba** · ma'al-ghair mein woh «ghair» (beti/poti) **asaba nahi** — usay apna hissa milta hai | ✅ |
| 45 | **Likhne ki tarteeb (D13):** zauj/zauja **sab se pehle** — lazmi nahi, raij yahi | takhti tarteeb ⏳ |
| 46 | **Zarb ka matlab (D13):** «sirf maal ke **tukde** barhe, kisi ka **hissa** nahi barha» — 4 × 2 = 8 mein zauj 2/8 = rub' hi | ✅ |
| 47 | **Allati behan — 7 ahwal (D13):** (1) **mahjoob bil-zukoor** — usool, muzakkar furoo ya haqiqi bhai · (2) **nisf** — usool/furoo (muzakkar o muannas), haqiqi bhai behan, allati bhai koi nahi, ek · (3) **sulusan** — 2+ · (4) **asaba ma'al-ghair** — betiyon/potiyon ke saath · (5) **suddus** — ek haqiqi behan ke saath (takmila), allati ek ho ya zyada · (6) **mahjoob bil-inath** — 2+ haqiqi behnon ko sulusan (allati bhai na ho), ya haqiqi behan asaba ma'al-ghair · (7) **asaba bil-ghair** — allati bhai ke saath (2:1) | ✅ v0.5 `ukht_ab` |
| 48 | **Darja (D13):** haqiqi bhai behan **muqaddam** — rishta maa aur baap **dono** ke waste se; allati sirf **baap** ke waste se | ✅ asaba tarteeb |
| 49 | **Fa'ida (D13):** haqiqi behan **asaba** ban jaye (bil-ghair ya ma'al-ghair) → allati behan **aur allati bhai dono** mahjoob | ✅ `allati_blocked_sister_asaba` |
| 50 | **Haqiqi bhai allati behan ko asaba nahi banata (D13 sawal):** «apne **barabar** wale ko asaba banata hai» — allati ka darja neeche | ✅ (allati mahjoob) |
| 51 | **Beti + allati behan + allati bhai (D13 sawal):** allati bhai ke saath **bil-ghair** — ma'al-ghair ki zaroorat na rahi | ✅ L-11 |
| 52 | **Zawil furooz aur asaba ki haisiyat (D14 sawal):** 2 haqiqi behnon ko sulusan **zawil furooz** ki haisiyat se; allati behan allati bhai ke saath **doosre darje** (asaba) mein chali gayi — baqi le leti hai | ✅ L-5 |
| 53 | **Mahjoob vs mahroom (D14):** lughatan ek; **istilahi mahroom** = ghulam, qatil-e-moorith, ikhtilaf-e-deen — sawal hal karte waqt **«mahjoob»** likhein «taake koi ishkal na kare» | ✅ app «Mahjoob» |
| 54 | **Akhyafi ke qawaneen alag (D14):** 2:1 nahi · maa (waasta) ke hote hue bhi hissa · haqiqi/allati ke sulusan mein shamil nahi — «nasb baap se chalta hai» | ✅ |
| 55 | **Kasr se bachna (D14):** «ilm-e-meeras mein kasr se bacha jata hai — poora poora hissa mile» — is liye zarb | ✅ takhti |
| 56 | **Maa ke 3 ahwal (D14):** (1) **suddus** — aulad (beta, beti, pota, poti … neeche tak) ya **kisi bhi qism ke 2 bhai behan** (haqiqi/allati/akhyafi, mazkar/muannas, mila jula) · (2) **sulus-e-baqi ba'd farz-e-ahad-iz-zaujain** — zauj/zauja + **baap** · (3) **sulus-ul-kul** — baqi sab soorton mein | ✅ v0.6 |
| 57 | **Maa ke ahwal ki tarteeb (D14):** pehle **aulad**, phir **2 bhai behan**, phir **baap + zauj/zauja** — «aqall (suddus) yaqeeni» | ✅ (U-4) |
| 58 | **Baap ki jagah dada (Siraji):** maa ko **sulus-ul-kul** — Imam Abu Yusuf: sulus-e-baqi · fatwa **tarafain** par | ✅ (U-3) |
| 59 | **Saqoot (Siraji):** haqiqi aur allati — beta, pota (neeche tak), baap (bil-ittifaq), **dada (Imam Abu Hanifa — alaihil fatwa)** · allati — haqiqi bhai, aur haqiqi behan jab asaba ban jaye | ✅ |
| 60 | **Ism ki tabdeeli (D15):** baap/dada ka «suddus o asaba» → Siraji ki istilah **«فرض مع التعصیب»** — «sab ulama is ko pehchante hain» · PDF mein bhi | ✅ v0.8 |
| 61 | **Maa ke ahwal ki tarteeb (D15 takhti):** pehli haalat (aulad / 2 bhai behan) pehle — zauja + baap ho tab bhi agar beti hai to **suddus** (M-9) | ✅ |
| 62 | **Hajb-e-nuqsan (D15):** 2 bhai behan **khud mahjoob** hon (baap se) phir bhi maa ko sulus se suddus kar dete hain (M-8) — «mahjoob hone ke bawajood doosron ke hisson par asar» | ✅ |
| 63 | **Jadda saheeha / fasida (D15):** saheeha — mayyit aur jadda ke darmiyan **jadd-e-fasid** ka waasta nahi (nani, maa ki nani, dadi) · fasida — waasta ho (nana ki maa) → **zawil arham** | ✅ |
| 64 | **Zabita 2:** waasta ke hote **zul-waasta** mahjoob — maa → nani · baap → dadi · (**akhyafi mustasna**) | ✅ v0.9 |
| 65 | **Zabita 3 — ittihad-e-sabab:** sab jaddat «mayyit ki maaein» — maa ke hote **saari** jaddat mahjoob (baap ki taraf wali bhi) | ✅ v0.9 |
| 66 | **Zabita 4:** **qareeb** jadda — **chahe khud mahjoob** — door wali ko mahjoob (dadi baap se mahjoob, phir bhi maa ki nani mahjoob) | ✅ v0.9 |
| 67 | **Zabita 5:** ek hi darje (pusht) ki jaddat — **ek hi suddus** barabar (nani + dadi) | ✅ v0.9 |
| 68 | **Jadda ke 2 ahwal:** (1) mahjoob — maa, waasta ya qareeb jadda (2) **suddus** — warna, ek ho ya zyada | ✅ v0.9 |
| 69 | **Dadi + dada (D16, Siraji):** «إلا أم الأب وإن علت فإنها ترث مع الجد لأنها ليست من قبله» — dada dadi ka waasta nahi, is liye dadi (aur us ke oopar wali) dada ke saath warisa · dada ki maa dada se mahjoob | ✅ v0.10 |
| 70 | **Ikhtilafi masla (chhoda):** ek jadda do taraf se rishtedar (pardadi bhi, parnani bhi) — «hamare paas din thode hain … fatwa par farq nahi padta» | ⏭️ |
| 71 | **Asabat ki 2 qismein:** nasabi aur **sababi** (mu'tiq — «maula-al-'atāqa», ain par fatha) · tarteeb: zawil furooz → asaba nasabi → asaba sababi · aaj ghulam nahi, is liye sababi bhi nahi | ✅ |
| 72 | **Asaba nasabi ki 3 qismein:** bi-nafsihi · bi-ghairihi (= bil-ghair) · ma'a ghairihi (= ma'al-ghair) — «ه» zameer usi mu'annas ki taraf, **shakhs / waris ki taaweel** mein | ✅ |
| 73 | **Asaba bi-nafsihi:** woh mard jis ke aur mayyit ke darmiyan **aurat ka waasta** na ho · **4 darje:** jaz-ul-mayyit · asl-ul-mayyit · jaz-ul-ab · jaz-ul-jadd (aage jaz-e-pardada waghaira) | ✅ v0.10 |
| 74 | **Tarjeeh:** (1) **darja** — pehle darje wala ho to agle sab mahroom (2) ek darje mein **qurb** — waaste kam (3) qurb barabar ho to **quwwat-e-qarabat** — haqiqi (do qarabatein) allati (ek) par | ✅ v0.10 |
| 75 | **Qurb quwwat se pehle:** allati bhai (1 waasta) haqiqi bhateeje (2 waaste) par muqaddam | ✅ v0.10 (E-5) |
| 76 | **Barabar asabat:** darja, qurb, quwwat sab barabar (kai bete, 4 haqiqi bhai) → sab asaba, baqi barabar | ✅ |
| 77 | **Beton mein haqiqi/allati nahi:** baap ki do biwiyon se aulad — dono bete hi hain | ✅ |
| 78 | **Akhyafi asabat mein nahi** — rishta maa (aurat) ke waaste se | ✅ |
| 79 | **Quwwat aurton mein bhi:** do qarabaton wali (haqiqi behan) ek wali (allati) par muqaddam | ✅ |
| 80 | **Asaba bi-ghairihi:** sirf **4 auratein** — beti, poti (neeche tak), haqiqi behan, allati behan — jo **zawil furooz** mein hain; bhateeji, **phuphi** waghaira bhai ke saath bhi asaba **nahi** (zawil arham) | ✅ v0.10 |
| 81 | **Asaba ma'a ghairihi:** sirf **haqiqi ya allati behan** — betiyon/potiyon ke saath («اجعلوا الأخوات مع البنات عصبة») · akhyafi behan nahi | ✅ |
| 82 | **Har ek ka asaba hota hai** (Farooqi / Siddiqi nasab misaal) — magar ilm na ho to «adam-e-ilm ko adam-e-wujood ke darje mein» — goya asaba nahi, agle darje (radd waghaira) ki taraf | ✅ |

## 9. ⏳ Abhi aana hai
Asl-e-masla ke poore qawaid, awl, radd ka tareeqa, tasheeh ke qawaid, takhrij, munasikha, zawil arham ki tarteeb, maa / jadda / behnon ke ahwal (akhyafi ✅ D9, zauj/zauja/bint ✅ D10, poti ✅ D11, haqiqi behan ✅ D12), awl (Z-11 mein zaroorat) (D8 mein sirf hukm suna: biwi aulad ke saath 1/8, maa 1/3), hamal / mafqood / ghareeq waghera.
