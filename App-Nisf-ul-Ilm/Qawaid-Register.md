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
| 4 | Ikhtilaf-e-darain — haqiqatan (harbi-zimmi; 2 harbi alag mulk) ya hukman (musta'min-zimmi) | Sirf kuffar | `dar` compare (sirf jab dono kafir) |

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
| Baap | Aulad nahi: asaba · Muzakkar aulad: 1/6 · Sirf muannas aulad: 1/6 + asaba |
| Jadd-e-saheeh | Baap ho: mahjoob · warna baap jaise 3 ahwal |
| Akhyafi bhai/behan | Usool/furoo hon: mahjoob · 1: 1/6 · 2+: 1/3 barabar (muzakkar = muannas) |
| Zauj | Aulad nahi: 1/2 · Aulad: 1/4 |
| Zauja | Aulad nahi: 1/4 · Aulad: 1/8 (kai biwiyan: wahi hissa barabar) |
| Bint | 1: 1/2 · 2+: 2/3 · Beta ho: asaba bil-ghair (2:1) |
| Bint-ul-ibn | Beta: mahjoob · 1: 1/2 · 2+: 2/3 · 1 beti ke saath: 1/6 takmilatan lis-sulusain · 2 betiyon ke saath: mahjoob · barabar/neeche pota: asaba bil-ghair |
| Maa, jadda, behnen (haqiqi/allati) | ⏳ |

## 7. Ta'reefat (engine ke filters)
| Term | Rule |
|---|---|
| Aulad | Bila wasta ya muzakkar ke wasta se (beta, beti, pota, poti...) — nawasa/nawasi nahi |
| Usool | Baap, jadd-e-saheeh |
| Furoo | Aulad neeche tak |
| Kalala | Usool aur furoo zinda nahi |
| Jadd-e-saheeh | Rishte mein aurat nahi |
| Jadda-e-saheeha | Rishte mein jadd-e-fasid nahi |
| Auraton ki hadd | Ek jins ki auraton ko furooz mein max 2/3 |
| Jadda-e-fasida | Rishte mein jadd-e-fasid aa jaye — nana ki maa, dadi ke walid ki maa (D6) |
| Hisson ka rishta | 1/8 ×2 = 1/4 ×2 = 1/2 · 1/6 ×2 = 1/3 ×2 = 2/3 (asl-e-masla ke liye mufeed) (D6) |
| Asaba nasabi (misalein) | Baap, dada, beta, pota, chacha, chacha ka beta (D6) |
| Hamesha hissa | Abawan, ibnan, zaujan — kabhi mahjoob nahi (D6) |

## 8. ⏳ Abhi aana hai
Asl-e-masla, awl, radd ka tareeqa, tasheeh, takhrij, munasikha, zawil arham ki tarteeb, hamal / mafqood / ghareeq waghera.
