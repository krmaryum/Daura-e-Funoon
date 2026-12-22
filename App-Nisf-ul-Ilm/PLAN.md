# Nisf-ul-Ilm (نصف العلم) — Meeraas Aasan · App Plan

> Status: **Background mode** — course pehle mukammal hoga. Har Meeraas sabaq ke baad yeh files update hongi.
> Numbers: English (1, 2, 1/4).

## Marahil (Phases)

| # | Marhala | Kab | Status |
|---|---|---|---|
| 1 | Har sabaq ke **qawaid** (rules) aur **masail** jama karna | Course ke dauran | Jari (Day 1-16 done) |
| 2 | Course mukammal hone par **maujooda apps se muqabla** | Course ke baad | Baqi |
| 3 | **Hisaab engine** (Hanafi / Siraji): hajb, furooz, asaba, asl-e-masla, awl, radd, tasheeh | Course ke saath (9 Dec 2026 se) | 🔄 v0.10 — 89/89 ✅ · **asabat ke 4 darje ✅** · jaddat ke 5 zawabit ✅ · takhti + aasaan qadam + jawab · allati bhai/behan · **umariyyatain ✅** |
| 4 | **Test:** Ustad sahib ke hal kiye hue masail app se hal karwa kar milana — 100% match zaroori | Engine ke baad | Baqi |
| 5 | Ustad sahib / mufti sahib se jaanch, phir release (pehle web app, phir Android) | Test ke baad | Baqi |

## Deploy ka rasta (faisla: 16 Dec 2026)

| # | Kya | Kab | Kharcha |
|---|---|---|---|
| 1 | **PWA** — `manifest.json` + service worker: Android, iPhone, Mac, Windows par «Install», **offline** chale (gaon ke talaba ke liye) | Course ke aakhir mein (ya jab kaha jaye) | Muft (GitHub Pages) |
| 2 | Course ke aakhir ke features — 3 huqooq input (tajheez, qarz, wasiyyat), kanal/marla, Seekho/Mashq | Course ke aakhir mein | — |
| 3 | **Mufti sahib ki tasdeeq** | Store se pehle — lazmi | — |
| 4 | **Google Play** — PWA se TWA (PWABuilder / Bubblewrap) | Tasdeeq ke baad | Ek dafa ki developer fees (account banate waqt check karein) |
| 5 | Apple App Store / Mac App Store — Mac + Xcode chahiye; sirf web-wrapper aksar reject | Baad mein faisla — tab tak iPhone/Mac par PWA kaafi | Salana developer fees |
| 6 | **Nayi zabanein** — pehle **Farsi (Dari)** (Afghan Hanafi madaris), phir zaroorat ho to **Hindi** aur **Pashto** · Farsi mein wazeh «فقه حنفی — السراجیة» · har zaban ka tarjuma zaban + fiqh jaanne wale **reviewer** se check · tarjuma na ho to waqti English | Course ke baad (PWA ke saath) | — |

## Files

| File | Kya hai |
|---|---|
| `Qawaid-Register.md` | Har qaida: kis din parha, aur engine mein kaise lagega |
| `Masail-Bank.md` | Ustad sahib ke masail; jab class mein hal hon to "Ustad ka hal" column bharna — yahi app ka **test** banega |
| `Apps-Muqabla.md` | Maujooda apps ka jaiza (pehli talaash: 1 Dec 2026) |

## Zabanein (4) — faisla: 1 Dec 2026

| # | Zaban | Code | Disha |
|---|---|---|---|
| 1 | Urdu (اردو) | `ur` | RTL |
| 2 | Roman Urdu | `ur-rom` | LTR |
| 3 | English | `en` | LTR |
| 4 | Arabic (العربية) | `ar` | RTL |

- Upar language button; har zaban ki alag file: `data/lang/ur.json`, `ur-rom.json`, `en.json`, `ar.json`
- Engine sirf **keys** wapas dega (`zauj`, `has_children`); har zaban apne lafz dikhayegi
- Fiqhi istilahat har zaban mein Arabic asal ke saath, jaise *Asaba (عصبة)*
- Numbers har zaban mein English (1/4, 2/3)
- Istilahat ki list: `Istilahat-4-Zabanein.md`; release se pehle Arabic ki aalim se jaanch

## App ke 4 hisse
1. **Seekho** — din-ba-din notes, shajre, Behtar Edition
2. **Mashq** — flashcards, quiz, masail
3. **Hisaab** — waris chuno → qadam ba qadam hal (kyun mahjoob, kitna hissa)
4. **Shajra** — khandan ka naqsha bana kar waris chunna

> App taleemi madad hogi, **fatwa nahi** — har jagah yeh likha hoga.
