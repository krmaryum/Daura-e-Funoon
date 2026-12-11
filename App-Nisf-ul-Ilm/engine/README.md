# Hisaab Engine — v0.2 (Day 1–11)

**Roman Urdu:** Meeraas ka hisaab lagane wala engine (Hanafi / Al-Siraji). Hisse **fraction** mein — decimal nahi.
**English:** The inheritance calculation engine. Shares are kept as exact fractions.

| File | Kaam |
|---|---|
| `engine.js` | Engine — `MeeraasEngine.solve({ zauja: 1, ibn: 1 })` |
| `masail-tests.js` | Masail-Bank ke masail + Ustad sahib ka hal (expected) |
| `i18n.js` | 4 zabanon ki ibarat — buttons, table, wajah, qadam |
| `test.html` | Browser mein kholein: (1) saare test ✅/❌ · (2) khud hisaab lagane ka form (4 zabanein) |
| `run-tests.js` | Terminal se: `node run-tests.js` |

## Abhi kya karta hai
- **Waris (12):** zauj, zauja, ibn, bint, ibn-ul-ibn, bint-ul-ibn, ibn ibn-il-ibn (parpota, v0.2), ab, umm, jadd-e-saheeh, akhyafi bhai, akhyafi behan
- **Hajb:** jadd baap se · akhyafi usool (baap/jadd) ya furoo se · pota/poti bete se · parpota bete/pote se · poti 2 betiyon se (barabar ya neeche muzakkar na ho)
- **Furooz:** zauj 1/2–1/4 · zauja 1/4–1/8 (kai biwiyan ek hi hissa) · baap/jadd 3 ahwal · bint 1/2–2/3 · poti ke 6 ahwal (beti ki jagah, takmila 1/6, neeche wala ladka asaba banaye — v0.2) · akhyafi 1/6–1/3 barabar · maa 1/6–1/3
- **Asaba:** darja 1 furoo (bete/pote/parpote, behnon ke saath 2:1) · darja 2 usool (baap/jadd)
- **Radd:** asaba na ho to nasabi zawil furooz par, hisson ke tanasub se — zaujain par nahi
- **Natija:** asl-e-masla · mukhtasar (sail ko) · tasheeh (fi kas) · har hisse ki **wajah** (key)

## Test ka natija (10 Dec 2026)
**Ustad sahib ke 33 masail: 33 ✅** (N-1…N-8 D11 mein takhti se pakke) · 9 tajweez (📝 P-1…P-9 poti) · 1 pending (⏳ Z-11 awl) · bahar ki tasdeeq 1/1 (🌐 X-1)

**v0.2 (D11):** calculator mein upar hidayat: «har rishta **mayyit** ke aitbaar se chunein» (4 zabanein).

## ⏳ Abhi nahi (course mein aage)
Awl ke qawaid (engine sirf andaza dikhata hai) · umariyyatain · haqiqi/allati bhai behan · jadda · chacha waghera · tasheeh ke qawaid (engine lcm se karta hai) · munasakha · zawil arham · hamal · mafqood

> Har Mirath sabaq ke baad: naye qawaid `engine.js` mein, naye masail `masail-tests.js` mein — phir `test.html` se jaanch.
> ⚠️ Taleemi madad — **fatwa nahi**.
