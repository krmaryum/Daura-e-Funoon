# Maujooda Apps — Pehla Jaiza (1 Dec 2026)

> Course ke baad tafseeli muqabla hoga: har app mein Masail Bank ke masail daal kar dekhenge.

| App | Zaban | Mazhab | Khaas baat |
|---|---|---|---|
| Faraid-Inheritance Calculator (iOS) | Turkish, English, Arabic, Malay, Indonesian, Bengali, French | 4 mazahib | Step-by-step, lessons, 40 worked cases |
| Mirath+ (Android) | English | Sirf Hanafi | Har hisse ki daleel; awl, radd, umariyyatan, mushtaraka |
| ShariawizApp (iOS) | English | — | Seekhne + wasiyyat |
| Mawareeth / مواريث (iOS) | Arabic | 4 mazahib | Daleel ke saath hal, ilmi library |
| Saudi MOJ (Najiz) | Arabic | — | Sarkari online khidmat |
| **tahirmadani.com — Islami Calculator** (web) | Roman Urdu + Urdu | Hanafi | Turke ke 3 huqooq minha · zameen (kanal/marla) · faisad aur raqam · print/PDF · Mufti sahib ka raabta (9 Dec 2026)

## Hamari app ki pehchan (khaali jagah)
- **Urdu** mein (Roman Urdu option)
- **Siraji ki tarteeb** aur madrase ka andaaz: asl-e-masla, tasheeh, awl, radd — qadam ba qadam
- Seekho + Mashq + Hisaab ek jagah
- Ustad sahib ke masail se tested


## Tafseeli jaiza: tahirmadani.com — Islami Calculator (9 Dec 2026)

> Web calculator (Hanafi) — virasat, zakat aur Arabic Sarf ke tools. Muhammad Khalid Khan ne dhoonda. Sirf khayal lene ke liye — **design, naam ya ibarat copy nahi karni**.

### Test: hamara engine vs un ka natija

| Masla | tahirmadani.com | Hamara engine (v0.1.4) | Match |
|---|---|---|---|
| Biwi, 2 betiyan, baap, maa — tarka 1 crore | Masla 27 (awl): biwi 3 · betiyan 16 (fi kas 8) · baap 4 · maa 4 · biwi 11.11% = 1,111,111 | Asl 24 → awl 27: 3 · 16 (8) · 4 · 4 | ✅ |

> Yeh masla «Minbariyya» kehlata hai. `masail-tests.js` mein **X-1** (bahar ki tasdeeq) ke taur par shamil.

### Un ke paas — hamare liye seekhne ki baatein

| # | Feature | Hamare liye | Kab |
|---|---|---|---|
| 1 | **Turke ke pehle 3 huqooq** — kul asasa → kafan dafan, qarz, wasiyyat (1/3 tak) minha → baqi taqseem | ✅ Zaroori — Ustad sahib ka Day 1 ka sabaq | v0.2 |
| 2 | **Mayyit mard / aurat** — chunne se zauj ya zauja khud band | ✅ Zaroori — ghalti ka imkan khatam | v0.2 |
| 3 | Waris ki **group bandi** (zaujain · aulad · buzurg · bhai behan) — ghair mutalliq waris grey | ✅ Achha | v0.3 |
| 4 | **+ / −** buttons (mobile ke liye aasan) | ✅ Achha | v0.3 |
| 5 | **Faisad (%)** aur «har aik hissa = X» | ✅ Aasan | v0.2 |
| 6 | **Zameen** (kanal + marla) ka hisaab | 🤔 Pakistan ke liye mufeed — baad mein | v0.4 |
| 7 | Natije ke neeche **Mufti sahib ka raabta** | 🤔 Apne madrase / Ustad sahib se ijazat ke baad | Release se pehle |
| 8 | Haqiqi / allati bhai behan, dadi / nani, par-pota waghera | ⏳ Course mein aane par | Course ke saath |

### Hamare paas — jo un ke paas nazar nahi aaya

- Har hisse ki **wajah** + **farz / asl mein / awl ke baad / radd / asaba** alag column
- **4 zabanein** (Urdu, Roman Urdu, English, Arabic) — RTL ke saath
- **Ustad sahib ke masail se test** (25/25 ✅) — `engine/test.html`
- **Asl-e-masla aur tasheeh** takhti ke tareeqe par (madrase ke talaba ke liye)
- Siraji ki tarteeb — seekhne ka hissa (notes, shajre, flashcards) saath saath
