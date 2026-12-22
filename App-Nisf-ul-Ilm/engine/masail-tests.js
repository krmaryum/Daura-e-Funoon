/*!
 * Nisf-ul-Ilm (نصف العلم) — Meeraas Aasan
 * © 2026 Muhammad Khalid Khan (محمد خالد خان). All rights reserved.
 * Asatiza-e-kiram (ijazat ke saath): Maulana Muhammad Zuhair Rohani Bazi · Maulana Dr. Abid Jamshed (hafizahumallah ta’ala)
 * Is code ki naqal, tabdeeli, ya kisi aur naam se chalana bagair likhit ijazat mana hai. Dekhein: App-Nisf-ul-Ilm/LICENSE.md
 * Copying, modifying or republishing this code without written permission is not allowed. See App-Nisf-ul-Ilm/LICENSE.md
 */
/* Masail-Bank ke test — Ustad sahib ki takhti ka hal (expected) vs engine.
 * expect: har waris ka KUL hissa (fraction "n/d"; mahjoob = "0").
 * status: 'ustad' = takhti se pakka hal · 'tajweez' = notes ki tajweez (Ustad sahib se milana hai) · 'pending' = qaida abhi nahi padha · 'bahar' = doosre calculator se tasdeeq
 */
(function (root) {
  const T = [
    // ---- Baap (D7) ----
    { id: 'B-1', day: 7, status: 'ustad', heirs: { ab: 1, ibn: 1 }, expect: { ab: '1/6', ibn: '5/6' }, ustad: 'Masla 6: baap 1 · beta 5' },
    { id: 'B-2', day: 7, status: 'ustad', heirs: { ab: 1, umm: 1 }, expect: { umm: '1/3', ab: '2/3' }, ustad: 'Masla 3: maa 1 · baap 2' },
    { id: 'B-3', day: 7, status: 'ustad', heirs: { ab: 1, ibn: 1, bint: 1 }, expect: { ab: '1/6', ibn: '5/9', bint: '5/18' }, ustad: 'Masla 18: baap 3 · beta 10 · beti 5' },
    { id: 'B-4', day: 7, status: 'ustad', heirs: { ab: 1, bint: 1 }, expect: { bint: '1/2', ab: '1/2' }, ustad: 'Masla 6: beti 3 · baap 1+2 = 3' },
    // ---- Jadd (D8) ----
    { id: 'J-1', day: 8, status: 'ustad', heirs: { jadd: 1, ab: 1 }, expect: { jadd: '0', ab: '1' }, ustad: 'Jadd mahroom · baap sara maal' },
    { id: 'J-2', day: 8, status: 'ustad', heirs: { jadd: 1, bint: 1 }, expect: { bint: '1/2', jadd: '1/2' }, ustad: 'Masla 6: beti 3 · jadd 1+2 = 3' },
    { id: 'J-3', day: 8, status: 'ustad', heirs: { jadd: 1, umm: 1 }, expect: { umm: '1/3', jadd: '2/3' }, ustad: 'Masla 3: maa 1 · jadd 2' },
    { id: 'J-4', day: 8, status: 'ustad', heirs: { jadd: 1, ab: 1, bint_ibn: 1 }, expect: { jadd: '0', bint_ibn: '1/2', ab: '1/2' }, ustad: 'Masla 6: poti 3 · baap 1+2 = 3' },
    { id: 'J-5', day: 8, status: 'ustad', heirs: { jadd: 1, ibn_ibn: 1 }, expect: { jadd: '1/6', ibn_ibn: '5/6' }, ustad: 'Masla 6: jadd 1 · pota 5' },
    // ---- Akhyafi (D9) ----
    { id: 'A-1', day: 9, status: 'ustad', heirs: { ukht_umm: 1, ab: 1 }, expect: { ukht_umm: '0', ab: '1' }, ustad: 'Behan mahroom · baap sara maal' },
    { id: 'A-2', day: 9, status: 'ustad', heirs: { akh_umm: 1, bint: 1 }, expect: { akh_umm: '0', bint: '1' }, ustad: 'Bhai mahroom · sara maal beti ko' },
    { id: 'A-3', day: 9, status: 'ustad', heirs: { ukht_umm: 1, akh_umm: 1 }, expect: { ukht_umm: '1/2', akh_umm: '1/2' }, ustad: 'Masla 3 → 2: aadha aadha' },
    { id: 'A-4', day: 9, status: 'ustad', heirs: { ukht_umm: 3, akh_umm: 1, ibn_ibn: 1 }, expect: { ukht_umm: '0', akh_umm: '0', ibn_ibn: '1' }, ustad: 'Sab akhyafi mahroom · pota sara maal' },
    { id: 'A-5', day: 9, status: 'ustad', heirs: { ukht_umm: 1, akh_umm: 2, bint_ibn: 1 }, expect: { ukht_umm: '0', akh_umm: '0', bint_ibn: '1' }, ustad: 'Akhyafi mahroom · sara maal poti ko' },
    { id: 'A-6', day: 9, status: 'ustad', heirs: { ukht_umm: 3, akh_umm: 2 }, expect: { ukht_umm: '3/5', akh_umm: '2/5' }, ustad: 'Masla 5: behnein 3 · bhai 2 (barabar)' },
    { id: 'A-7', day: 9, status: 'ustad', heirs: { ukht_umm: 2, akh_umm: 1, jadd: 1, ab: 1 }, expect: { ukht_umm: '0', akh_umm: '0', jadd: '0', ab: '1' }, ustad: 'Sab mahroom · baap sara maal' },
    // ---- Zauj / Zauja (D10) ----
    { id: 'Z-1', day: 10, status: 'ustad', heirs: { zauj: 1, bint: 1 }, expect: { zauj: '1/4', bint: '3/4' }, ustad: 'Masla 4: zauj 1 · beti 2+1 = 3' },
    { id: 'Z-2', day: 10, status: 'ustad', heirs: { zauj: 1, ukht_umm: 1 }, expect: { zauj: '1/2', ukht_umm: '1/2' }, ustad: 'Masla 6: zauj 3 · behan 1+2 = 3' },
    { id: 'Z-3', day: 10, status: 'ustad', heirs: { zauj: 1, ibn_ibn: 1 }, expect: { zauj: '1/4', ibn_ibn: '3/4' }, ustad: 'Masla 4: zauj 1 · pota 3' },
    { id: 'Z-4', day: 10, status: 'ustad', heirs: { zauja: 1, akh_umm: 1 }, expect: { zauja: '1/4', akh_umm: '3/4' }, ustad: 'Masla 12: zauja 3 · bhai 2+7 = 9 → 4: 1 : 3' },
    { id: 'Z-5', day: 10, status: 'ustad', heirs: { zauja: 1, ibn: 1 }, expect: { zauja: '1/8', ibn: '7/8' }, ustad: 'Masla 8: zauja 1 · beta 7' },
    { id: 'Z-6', day: 10, status: 'ustad', heirs: { zauja: 1, bint_ibn: 1 }, expect: { zauja: '1/8', bint_ibn: '7/8' }, ustad: 'Masla 8: zauja 1 · poti 4+3 = 7' },
    { id: 'Z-7', day: 10, status: 'ustad', heirs: { zauja: 1, bint: 3 }, expect: { zauja: '1/8', bint: '7/8' }, ustad: 'Masla 24: zauja 3 · betiyan 16+5 = 21 → 8: 1 : 7' },
    { id: 'Z-9', day: 10, status: 'ustad', heirs: { zauj: 1, ibn: 3 }, expect: { zauj: '1/4', ibn: '3/4' }, ustad: 'Masla 4: zauj 1 · bete 3' },
    { id: 'Z-10', day: 10, status: 'ustad', heirs: { zauja: 3, bint: 2, jadd: 1, ab: 1 }, expect: { zauja: '1/8', bint: '2/3', jadd: '0', ab: '5/24' }, ustad: 'Masla 24: zaujat 3 · betiyan 16 · baap 4+1 = 5' },
    { id: 'Z-11', day: 10, status: 'pending', heirs: { zauj: 1, bint: 2, jadd: 1, ab: 1 }, expect: { zauj: '3/13', bint: '8/13', jadd: '0', ab: '2/13' }, ustad: '⏳ Awl (12 → 13) — class mein nahi' },
    // ---- Bint (D10 ghar ka kaam) — D11 mein Ustad sahib ne class mein hal kiye ✅ ----
    { id: 'N-1', day: 11, status: 'ustad', heirs: { bint: 2 }, expect: { bint: '1' }, ustad: 'Masla 3 → radd → 2: har beti 1 (sulusan 2 + radd 1)' },
    { id: 'N-2', day: 11, status: 'ustad', heirs: { zauja: 1, bint: 1 }, expect: { zauja: '1/8', bint: '7/8' }, ustad: 'Masla 8: zauja 1 · beti 4+3 = 7' },
    { id: 'N-3', day: 11, status: 'ustad', heirs: { ibn: 1, bint: 3 }, expect: { ibn: '2/5', bint: '3/5' }, ustad: 'Masla 5: beta 2 · betiyan 3' },
    { id: 'N-4', day: 11, status: 'ustad', heirs: { bint: 1, ibn: 3 }, expect: { ibn: '6/7', bint: '1/7' }, ustad: 'Masla 7: beti 1 · bete 6 (har beta 2) — kitab: bint, ibn; class: 3 bete' },
    { id: 'N-5', day: 11, status: 'ustad', heirs: { bint: 3, jadd: 1 }, expect: { bint: '2/3', jadd: '1/3' }, ustad: 'Masla 6: betiyan 4 · jadd 1+1 = 2 (ya 3: 2 : 1)' },
    { id: 'N-6', day: 11, status: 'ustad', heirs: { zauja: 1, bint: 4 }, expect: { zauja: '1/8', bint: '7/8' }, ustad: 'Masla 24: zauja 3 · betiyan 16+5 = 21 (1 : 7)' },
    { id: 'N-7', day: 11, status: 'ustad', heirs: { ibn: 3, bint: 3 }, expect: { ibn: '2/3', bint: '1/3' }, ustad: 'Masla 9: bete 6 · betiyan 3' },
    { id: 'N-8', day: 11, status: 'ustad', heirs: { zauj: 1, ibn: 3 }, expect: { zauj: '1/4', ibn: '3/4' }, ustad: 'Masla 4: zauj 1 · bete 3' },
    { id: 'X-1', day: 10, status: 'bahar', heirs: { zauja: 1, bint: 2, ab: 1, umm: 1 }, expect: { zauja: '1/9', bint: '16/27', ab: '4/27', umm: '4/27' }, ustad: 'Bahar ki tasdeeq — tahirmadani.com: masla 27 (awl) — biwi 3 · betiyan 16 · baap 4 · maa 4 (Minbariyya)' },
    // ---- Poti / bint-ul-ibn (D11 ghar ka kaam — tajweez) ----
    { id: 'P-1', day: 12, status: 'ustad', heirs: { bint_ibn: 1, ibn: 1 }, expect: { bint_ibn: '0', ibn: '1' }, ustad: 'D12 takhti: poti mahjoob · beta asaba — sara maal' },
    { id: 'P-2', day: 12, status: 'ustad', heirs: { bint_ibn: 1 }, expect: { bint_ibn: '1' }, ustad: 'D12 takhti: masla 2 — nisf 1 + radd 1 → sara maal' },
    { id: 'P-3', day: 12, status: 'ustad', heirs: { bint_ibn: 1, bint: 1 }, expect: { bint: '3/4', bint_ibn: '1/4' }, ustad: 'D12 takhti: 6 radd 4 — beti 3 · poti 1' },
    { id: 'P-4', day: 11, status: 'tajweez', heirs: { bint_ibn: 1, bint: 2 }, expect: { bint: '1', bint_ibn: '0' }, ustad: '📝 Betiyan sulusan + radd → sara maal · poti mahjoob' },
    { id: 'P-5', day: 12, status: 'ustad', heirs: { bint_ibn: 1, ibn_ibn: 1 }, expect: { ibn_ibn: '2/3', bint_ibn: '1/3' }, ustad: 'D12 takhti: masla 3 — pota 2 · poti 1' },
    { id: 'P-6', day: 12, status: 'ustad', heirs: { bint_ibn: 1, bint: 1, ibn_ibn: 1 }, expect: { bint: '1/2', ibn_ibn: '1/3', bint_ibn: '1/6' }, ustad: 'D12 takhti: 2 × 3 = 6 — beti 3 · poti 1 · pota 2' },
    { id: 'P-7', day: 12, status: 'ustad', heirs: { bint_ibn: 1, bint: 2, ibn_ibn: 1 }, expect: { bint: '2/3', ibn_ibn: '2/9', bint_ibn: '1/9' }, ustad: 'D12 takhti: 3 × 3 = 9 — betiyan 6 · poti 1 · pota 2' },
    { id: 'P-8', day: 12, status: 'ustad', heirs: { bint_ibn: 1, bint: 2, ibn_ibn_ibn: 1 }, expect: { bint: '2/3', ibn_ibn_ibn: '2/9', bint_ibn: '1/9' }, ustad: 'D12 takhti: 9 — betiyan 6 · poti 1 · parpota 2 (poti mahroom thi, parpote ne asaba banaya)' },
    { id: 'P-9', day: 11, status: 'tajweez', heirs: { bint_ibn: 1, bint: 1, ibn_ibn_ibn: 1 }, expect: { bint: '1/2', bint_ibn: '1/6', ibn_ibn_ibn: '1/3' }, ustad: '📝 Masla 6: beti 3 · poti 1 (suddus — asar nahi) · parpota 2' },
    // ---- Haqiqi behan (D12 ahwal — misalein agle sabaq mein; tajweez) ----
    { id: 'H-1', day: 12, status: 'tajweez', heirs: { ukht: 1 }, expect: { ukht: '1' }, ustad: '📝 Nisf + radd → sara maal' },
    { id: 'H-2', day: 12, status: 'tajweez', heirs: { ukht: 2 }, expect: { ukht: '1' }, ustad: '📝 Sulusan + radd → sara maal' },
    { id: 'H-3', day: 13, status: 'ustad', heirs: { bint: 1, ukht: 1 }, expect: { bint: '1/2', ukht: '1/2' }, ustad: "📋 D13 takhti: masla 2 — beti nisf 1 · behan asaba ma'al-ghair 1" },
    { id: 'H-4', day: 12, status: 'tajweez', heirs: { bint: 2, ukht: 1 }, expect: { bint: '2/3', ukht: '1/3' }, ustad: "📝 Masla 3: betiyan 2 · behan 1 (asaba ma'al-ghair)" },
    { id: 'H-5', day: 12, status: 'tajweez', heirs: { bint_ibn: 1, ukht: 1 }, expect: { bint_ibn: '1/2', ukht: '1/2' }, ustad: "📝 Poti bhi beti ki jagah — behan asaba ma'al-ghair" },
    { id: 'H-6', day: 13, status: 'ustad', heirs: { akh: 1, ukht: 1 }, expect: { akh: '2/3', ukht: '1/3' }, ustad: "📋 D13 takhti: masla 3 — behan asaba bil-ghair 1 · bhai asaba 2" },
    { id: 'H-7', day: 13, status: 'ustad', heirs: { ukht: 1, ibn: 1 }, expect: { ukht: '0', ibn: '1' }, ustad: "📋 D13 takhti: masla 1 — behan mahjoob · beta asaba 1" },
    { id: 'H-8', day: 13, status: 'ustad', heirs: { ukht: 1, ab: 1 }, expect: { ukht: '0', ab: '1' }, ustad: "📋 D13 takhti: masla 1 — behan mahroom · baap asaba 1" },
    { id: 'H-9', day: 13, status: 'ustad', heirs: { zauj: 1, ukht: 1 }, expect: { zauj: '1/2', ukht: '1/2' }, ustad: "📋 D13 takhti: masla 2 — zauj nisf 1 · behan nisf 1" },
    { id: 'H-10', day: 12, status: 'tajweez', heirs: { zauj: 1, ukht: 2 }, expect: { zauj: '3/7', ukht: '4/7' }, ustad: '📝 Masla 6 → awl 7: zauj 3 · behnein 4' },
    { id: 'H-11', day: 12, status: 'tajweez', heirs: { bint: 1, akh: 1, ukht: 1 }, expect: { bint: '1/2', akh: '1/3', ukht: '1/6' }, ustad: '📝 Masla 2 → 6: beti 3 · bhai 2 · behan 1' },
    { id: 'H-12', day: 12, status: 'tajweez', heirs: { umm: 1, ukht: 2 }, expect: { umm: '1/5', ukht: '4/5' }, ustad: '📝 Maa suddus (2 behnein) · behnein sulusan → radd 5: 1 : 4' },
    // ── Day 13 — ustad sahib ki takhti (haqiqi behan ke masail) ──
    { id: 'H-13', day: 13, status: 'ustad', heirs: { zauja: 1, ukht: 2, jadd: 1 }, expect: { zauja: '1/4', ukht: '0', jadd: '3/4' }, ustad: "📋 D13 takhti: masla 4 — zauja rub' 1 · behnein mahjoob (jadd) · jadd asaba 3" },
    { id: 'H-14', day: 13, status: 'ustad', heirs: { zauja: 1, ukht: 1, akh: 1 }, expect: { zauja: '1/4', ukht: '1/4', akh: '1/2' }, ustad: '📋 D13 takhti: masla 4 — zauja 1 · baqi 3: bhai 2 · behan 1' },
    { id: 'H-15', day: 13, status: 'ustad', heirs: { zauj: 1, ukht: 2, bint_ibn: 1 }, expect: { zauj: '1/4', ukht: '1/4', bint_ibn: '1/2' }, ustad: "📋 D13 takhti: 4 × 2 = 8 — zauj 2 · behnein (ma'al-ghair) 2 · poti 4" },
    { id: 'H-16', day: 13, status: 'ustad', heirs: { ukht: 2, akh: 2 }, expect: { ukht: '1/3', akh: '2/3' }, ustad: '📋 D13 takhti: masla 6 — behnein 2 · bhai 4' },
    // ── Day 13 — allati behan ke 7 ahwal: AI tajweez (misalein agle sabaq mein) ──
    { id: 'L-1', day: 13, status: 'tajweez', heirs: { ukht_ab: 1 }, expect: { ukht_ab: '1' }, ustad: '📝 Nisf + radd → sara maal' },
    { id: 'L-2', day: 13, status: 'tajweez', heirs: { ukht_ab: 2 }, expect: { ukht_ab: '1' }, ustad: '📝 Sulusan + radd → sara maal' },
    { id: 'L-3', day: 13, status: 'tajweez', heirs: { ukht: 1, ukht_ab: 1 }, expect: { ukht: '3/4', ukht_ab: '1/4' }, ustad: '📝 Haqiqi nisf · allati suddus (takmila) → 6 radd 4: 3 : 1' },
    { id: 'L-4', day: 13, status: 'tajweez', heirs: { ukht: 2, ukht_ab: 1 }, expect: { ukht: '1', ukht_ab: '0' }, ustad: '📝 Allati mahjoob bil-inath (sulusan poora)' },
    { id: 'L-5', day: 14, status: 'ustad', heirs: { ukht: 2, ukht_ab: 1, akh_ab: 1 }, expect: { ukht: '2/3', ukht_ab: '1/9', akh_ab: '2/9' }, ustad: "📋 D14 sawal: 2 haqiqi behnon ko sulusan (zawil furooz ki haisiyat se) · allati bhai asaba, allati behan asaba bil-ghair — doosre darje wale" },
    { id: 'L-6', day: 14, status: 'ustad', heirs: { bint: 1, ukht: 1, ukht_ab: 1 }, expect: { bint: '1/2', ukht: '1/2', ukht_ab: '0' }, ustad: "📋 D14 takhti: masla 2 — beti nisf 1 · haqiqi behan ma'al-ghair 1 · allati mahroom" },
    { id: 'L-7', day: 13, status: 'tajweez', heirs: { bint: 1, ukht_ab: 1 }, expect: { bint: '1/2', ukht_ab: '1/2' }, ustad: "📝 Allati behan asaba ma'al-ghair" },
    { id: 'L-8', day: 13, status: 'tajweez', heirs: { akh: 1, ukht_ab: 1 }, expect: { akh: '1', ukht_ab: '0' }, ustad: '📝 Haqiqi bhai — allati mahjoob bil-zukoor' },
    { id: 'L-9', day: 14, status: 'ustad', heirs: { bint: 1, ukht: 1, akh_ab: 1 }, expect: { bint: '1/2', ukht: '1/2', akh_ab: '0' }, ustad: "📋 D14 takhti (zauja ke saath): haqiqi behan ma'al-ghair → allati bhai mahroom" },
    { id: 'L-10', day: 13, status: 'tajweez', heirs: { ukht_ab: 1, akh_ab: 1 }, expect: { ukht_ab: '1/3', akh_ab: '2/3' }, ustad: '📝 Asaba bil-ghair — masla 3: 1 : 2' },
    { id: 'L-11', day: 14, status: 'ustad', heirs: { bint: 1, ukht_ab: 1, akh_ab: 1 }, expect: { bint: '1/2', ukht_ab: '1/6', akh_ab: '1/3' }, ustad: "📋 D14 sawal: allati bhai ke saath bil-ghair — ma'al-ghair ki zaroorat nahi" },
    { id: 'L-12', day: 13, status: 'tajweez', heirs: { zauj: 1, ukht: 1, ukht_ab: 1 }, expect: { zauj: '3/7', ukht: '3/7', ukht_ab: '1/7' }, ustad: '📝 Nisf + nisf + suddus → 6 awl 7' },
    { id: 'L-13', day: 13, status: 'tajweez', heirs: { umm: 1, ukht: 1, ukht_ab: 1 }, expect: { umm: '1/5', ukht: '3/5', ukht_ab: '1/5' }, ustad: '📝 Maa suddus (2 behnein) · nisf · suddus → 6 radd 5' },
    // ── Day 14 — ustad sahib ki takhti (haqiqi/allati behnon ke masail) ──
    { id: 'K-1', day: 14, status: 'ustad', heirs: { bint: 1, ibn: 1, ukht: 2 }, expect: { bint: '1/3', ibn: '2/3', ukht: '0' }, ustad: '📋 D14 takhti: masla 3 — beti bil-ghair 1 · beta 2 · behnein mahjoob' },
    { id: 'K-2', day: 14, status: 'ustad', heirs: { ukht_ab: 1, ab: 1, ukht_umm: 1 }, expect: { ukht_ab: '0', ab: '1', ukht_umm: '0' }, ustad: '📋 D14 takhti: masla 1 — baap asaba · allati aur akhyafi mahroom' },
    { id: 'K-3', day: 14, status: 'ustad', heirs: { ukht: 2, ukht_ab: 1, jadd: 1 }, expect: { ukht: '0', ukht_ab: '0', jadd: '1' }, ustad: '📋 D14 takhti: masla 1 — jadd asaba · sab behnein mahjoob' },
    { id: 'K-4', day: 14, status: 'ustad', heirs: { zauj: 1, ukht_ab: 2, bint_ibn: 1 }, expect: { zauj: '1/4', ukht_ab: '1/4', bint_ibn: '1/2' }, ustad: "📋 D14 takhti: 4 × 2 = 8 — zauj 2 · allati behnein ma'al-ghair 2 · poti 4" },
    { id: 'K-5', day: 14, status: 'ustad', heirs: { bint: 1, ukht: 2, ukht_ab: 2 }, expect: { bint: '1/2', ukht: '1/2', ukht_ab: '0' }, ustad: "📋 D14 takhti: masla 2 — beti 1 · haqiqi behnein ma'al-ghair 1 · allati mahjoob" },
    { id: 'K-6', day: 14, status: 'ustad', heirs: { ukht: 1, ukht_ab: 1, ukht_umm: 1 }, expect: { ukht: '3/5', ukht_ab: '1/5', ukht_umm: '1/5' }, ustad: '📋 D14 takhti: «6 radd 5» — haqiqi nisf 3 · allati suddus 1 · akhyafi suddus 1' },
    { id: 'K-7', day: 14, status: 'ustad', heirs: { ab: 1, jadd: 1, ibn: 1, ukht: 1, akh_ab: 1 }, expect: { ab: '1/6', jadd: '0', ibn: '5/6', ukht: '0', akh_ab: '0' }, ustad: '📋 D14 takhti: masla 6 — baap suddus 1 · beta 5 · baqi mahjoob' },
    { id: 'K-8', day: 14, status: 'ustad', heirs: { zauja: 1, bint: 1, ukht: 1, akh_ab: 1 }, expect: { zauja: '1/8', bint: '1/2', ukht: '3/8', akh_ab: '0' }, ustad: "📋 D14 takhti: masla 8 — zauja 1 · beti 4 · haqiqi behan ma'al-ghair 3 · allati bhai mahroom" },
    { id: 'K-9', day: 14, status: 'ustad', heirs: { zauj: 1, bint_ibn: 1, ukht_ab: 1 }, expect: { zauj: '1/4', bint_ibn: '1/2', ukht_ab: '1/4' }, ustad: "📋 D14 takhti: masla 4 — zauj 1 · poti 2 · allati behan ma'al-ghair 1" },
    { id: 'K-10', day: 14, status: 'ustad', heirs: { akh: 1, jadd: 1, bint: 1, ukht_ab: 2 }, expect: { akh: '0', jadd: '1/2', bint: '1/2', ukht_ab: '0' }, ustad: '📋 D14 takhti: masla 6 — jadd suddus + asaba 2+1 = 3 · beti 3 · bhai aur allati mahroom' },
    // ── Day 14 — maa ke 3 ahwal / umariyyatain: AI tajweez (misalein agle sabaq mein) ──
    { id: 'U-1', day: 15, status: 'ustad', heirs: { zauj: 1, umm: 1, ab: 1 }, expect: { zauj: '1/2', umm: '1/6', ab: '1/3' }, ustad: "📋 D15 takhti: 6 = 3 · 1 · 2 (zauj nisf · maa sulus ma baqiya ba'd farz ahad-iz-zaujain · baap asaba)" },
    { id: 'U-2', day: 15, status: 'ustad', heirs: { zauja: 1, umm: 1, ab: 1 }, expect: { zauja: '1/4', umm: '1/4', ab: '1/2' }, ustad: "📋 D15 takhti: 4 = 1 · 1 · 2" },
    { id: 'U-3', day: 15, status: 'ustad', heirs: { zauj: 1, umm: 1, jadd: 1 }, expect: { zauj: '1/2', umm: '1/3', jadd: '1/6' }, ustad: "📋 D15 takhti: 6 = 3 · 2 · 1 (dada ke saath maa ko sulus-ul-kul)" },
    { id: 'U-4', day: 14, status: 'tajweez', heirs: { zauj: 1, umm: 1, ab: 1, akh: 2 }, expect: { zauj: '1/2', umm: '1/6', ab: '1/3', akh: '0' }, ustad: '📝 Pehle bhai behan dekho: 2 bhai (mahjoob bhi) → maa suddus · baap baqi' },
    { id: 'U-5', day: 14, status: 'tajweez', heirs: { umm: 1, akh_ab: 1, ukht_umm: 1 }, expect: { umm: '1/6', akh_ab: '2/3', ukht_umm: '1/6' }, ustad: '📝 Mukhtalif qism ke 2 bhai behan → maa suddus · akhyafi suddus · allati bhai asaba' },
    // ── Jaddat (dadi/nani) — ⏳ AI tajweez, Siraji ki ibarat se (sabaq aane par ustad se milana) ──
    { id: 'G-1', day: 15, status: 'ustad', heirs: { jadda_umm: 1, ab: 1 }, expect: { jadda_umm: '1/6', ab: '5/6' }, ustad: "📘 D15 kitab ke zawabit: nani ka waasta maa hai, baap nahi → nani suddus" },
    { id: 'G-2', day: 15, status: 'ustad', heirs: { jadda_ab: 1, ab: 1 }, expect: { jadda_ab: '0', ab: '1' }, ustad: "📘 D15 zabita 2: waasta (baap) ke hote zul-waasta (dadi) mahjoob" },
    { id: 'G-3', day: 15, status: 'ustad', heirs: { jadda_ab: 1, jadda_umm: 1, umm: 1, ab: 1 }, expect: { jadda_ab: '0', jadda_umm: '0', umm: '1/3', ab: '2/3' }, ustad: "📘 D15 zabita 3 (ittihad-e-sabab): maa ke hote saari jaddat mahjoob" },
    { id: 'G-4', day: 15, status: 'ustad', heirs: { jadda_ab: 1, jadda_umm: 1, ibn: 1 }, expect: { jadda_ab: '1/12', jadda_umm: '1/12', ibn: '5/6' }, ustad: "📘 D15 zabita 5: ek darje ki jaddat — ek hi suddus barabar" },
    { id: 'G-5', day: 16, status: 'ustad', heirs: { jadda_ab: 1, jadd: 1 }, expect: { jadda_ab: '1/6', jadd: '5/6' }, ustad: '📘 D16 Siraji: «إلا أم الأب وإن علت فإنها ترث مع الجد» — dada dadi ka waasta nahi, is liye dadi warisa' },
    // ── Nana (ab-ul-umm) — zawil arham (talib-e-ilm ka sawal, 16 Dec) ──
    { id: 'R-1', day: 14, status: 'tajweez', heirs: { ab: 1, ibn: 1, ab_umm: 1 }, expect: { ab: '1/6', ibn: '5/6', ab_umm: '0' }, ustad: '📝 Kitab ka sawal 3: baap suddus 1 · beta asaba 5 · nana zawil arham (jadd-e-fasid) — kuch nahi' },
    { id: 'R-2', day: 14, status: 'tajweez', heirs: { umm: 1, ab_umm: 1 }, expect: { umm: '1', ab_umm: '0' }, ustad: '📝 Maa sulus + radd → sara maal · nana zawil arham' },
    // ── Pardada (ab ab-il-ab) — talib-e-ilm ka sawal 5 ──
    { id: 'R-3', day: 14, status: 'tajweez', heirs: { bint_ibn: 1, ab_umm: 1, ab_ab_ab: 1 }, expect: { bint_ibn: '1/2', ab_umm: '0', ab_ab_ab: '1/2' }, ustad: '📝 Kitab ka sawal 5: poti nisf 3 · pardada suddus + baqi 1+2 = 3 · nana zawil arham' },
    { id: 'R-4', day: 14, status: 'tajweez', heirs: { ab: 1, ab_ab_ab: 1, ibn: 1 }, expect: { ab: '1/6', ab_ab_ab: '0', ibn: '5/6' }, ustad: '📝 Baap ke hote hue pardada mahjoob' },
    { id: 'R-5', day: 14, status: 'tajweez', heirs: { jadd: 1, ab_ab_ab: 1, bint: 1 }, expect: { jadd: '1/2', ab_ab_ab: '0', bint: '1/2' }, ustad: '📝 Dada (qareeb) ke hote hue pardada mahjoob' },
    // ── Day 15 — ustad sahib ki takhti (maa ke ahwal) ──
    { id: 'M-1', day: 15, status: 'ustad', heirs: { zauja: 1, umm: 1, jadd: 1 }, expect: { zauja: '1/4', umm: '1/3', jadd: '5/12' }, ustad: '📋 D15 takhti: 12 = 3 · 4 · 5 (rub\' aur suddus → 12; maa sulus-ul-kul)' },
    { id: 'M-2', day: 15, status: 'ustad', heirs: { umm: 1, bint: 1 }, expect: { umm: '1/4', bint: '3/4' }, ustad: '📋 D15 takhti: «6 radd 4» — maa 1 · beti 3' },
    { id: 'M-3', day: 15, status: 'ustad', heirs: { umm: 1, ab: 1 }, expect: { umm: '1/3', ab: '2/3' }, ustad: '📋 D15 takhti: 3 = maa sulus-ul-kul 1 · baap asaba 2' },
    { id: 'M-4', day: 15, status: 'ustad', heirs: { zauj: 1, umm: 1 }, expect: { zauj: '1/2', umm: '1/2' }, ustad: '📋 D15 takhti: 6 — zauj 3 · maa sulus-ul-kul 2 + radd 1 = 3 (aadha aadha)' },
    { id: 'M-5', day: 15, status: 'ustad', heirs: { umm: 1, ukht: 2, bint_ibn: 1 }, expect: { umm: '1/6', ukht: '1/3', bint_ibn: '1/2' }, ustad: "📋 D15 takhti: 6 = maa suddus 1 · 2 haqiqi behnein ma'al-ghair 2 · poti 3" },
    { id: 'M-6', day: 15, status: 'ustad', heirs: { umm: 1, bint: 1, akh: 1, ab: 1 }, expect: { umm: '1/6', bint: '1/2', akh: '0', ab: '1/3' }, ustad: "📋 D15 takhti: 6 = maa 1 · beti 3 · bhai mahjoob · baap farz ma'a ta'seeb 1+1 = 2" },
    { id: 'M-7', day: 15, status: 'ustad', heirs: { zauj: 1, umm: 1, bint: 1, akh_ab: 1 }, expect: { zauj: '1/4', umm: '1/6', bint: '1/2', akh_ab: '1/12' }, ustad: '📋 D15 takhti: 12 = zauj 3 · maa 2 · beti 6 · allati bhai asaba 1' },
    { id: 'M-8', day: 15, status: 'ustad', heirs: { zauja: 1, umm: 1, ukht: 1, ukht_umm: 1, ab: 1 }, expect: { zauja: '1/4', umm: '1/6', ukht: '0', ukht_umm: '0', ab: '7/12' }, ustad: '📋 D15 takhti: 12 = zauja 3 · maa suddus 2 (2 behnein — khud mahjoob, phir bhi hajb-e-nuqsan) · baap 7' },
    { id: 'M-9', day: 15, status: 'ustad', heirs: { zauja: 1, umm: 1, ab: 1, bint: 1 }, expect: { zauja: '1/8', umm: '1/6', ab: '5/24', bint: '1/2' }, ustad: "📋 D15 takhti: 24 = zauja 3 · maa 4 · baap farz ma'a ta'seeb 4+1 = 5 · beti 12" },
    // ── Day 15 — kitab (safha 56) ki mashq — jaddat ──
    { id: 'Q-1', day: 15, status: 'tajweez', heirs: { bint: 1, umm: 1, jadda_ab: 1, jadda_umm: 1, jadda_umm_umm: 1, jadda_jadd: 1 }, expect: { bint: '3/4', umm: '1/4', jadda_ab: '0', jadda_umm: '0', jadda_umm_umm: '0', jadda_jadd: '0' }, ustad: '📝 Mashq 1: maa ke hote saari jaddat mahjoob · 6 radd 4: beti 3 · maa 1' },
    { id: 'Q-2', day: 15, status: 'tajweez', heirs: { ab: 1, umm: 1, jadda_jadd: 1 }, expect: { ab: '2/3', umm: '1/3', jadda_jadd: '0' }, ustad: '📝 Mashq 2: pardadi mahjoob (maa bhi, baap bhi) · 3: maa 1 · baap 2' },
    { id: 'Q-3', day: 15, status: 'tajweez', heirs: { jadd: 1, jadda_umm: 1, jadda_ab: 1, jadda_jadd: 1, jadda_umm_umm: 1 }, expect: { jadd: '5/6', jadda_umm: '1/12', jadda_ab: '1/12', jadda_jadd: '0', jadda_umm_umm: '0' }, ustad: '📝 Mashq 3: nani + dadi ek suddus (6 × 2 = 12: 1 · 1) · pardadi (dada waasta) aur parnani (nani waasta) mahjoob · dada 10' },
    { id: 'Q-4', day: 15, status: 'tajweez', heirs: { ab: 1, jadda_ab: 1, jadda_umm_umm: 1, ibn: 1 }, expect: { ab: '1/6', jadda_ab: '0', jadda_umm_umm: '0', ibn: '5/6' }, ustad: '📝 Zabita 4: dadi khud mahjoob (baap) — phir bhi parnani ko mahjoob karti hai' },
    // ── Day 16 — asabat bi-nafsihi: darja · qurb · quwwat (ustad sahib ki class ki misalein) ──
    { id: 'E-1', day: 16, status: 'ustad', heirs: { ibn: 1, ibn_ibn: 1, ibn_ibn_ibn: 1 }, expect: { ibn: '1', ibn_ibn: '0', ibn_ibn_ibn: '0' }, ustad: '📘 D16: pehla darja — beta qareeb (koi waasta nahi) → asaba; pota, parpota mahroom' },
    { id: 'E-2', day: 16, status: 'ustad', heirs: { ab: 1, jadd: 1 }, expect: { ab: '1', jadd: '0' }, ustad: '📘 D16: doosra darja — baap qareeb → asaba; dada mahroom' },
    { id: 'E-3', day: 16, status: 'ustad', heirs: { akh: 1, ibn_akh: 1, ibn_ibn_akh: 1 }, expect: { akh: '1', ibn_akh: '0', ibn_ibn_akh: '0' }, ustad: '📘 D16: teesra darja — bhai (1 waasta) · bhateeja (2) · bhai ka pota (3) → bhai asaba' },
    { id: 'E-4', day: 16, status: 'ustad', heirs: { akh: 1, akh_ab: 1 }, expect: { akh: '1', akh_ab: '0' }, ustad: '📘 D16: darja aur qurb barabar → quwwat-e-qarabat: haqiqi bhai (baap + maa) asaba, allati mahroom' },
    { id: 'E-5', day: 16, status: 'ustad', heirs: { akh_ab: 1, ibn_akh: 1 }, expect: { akh_ab: '1', ibn_akh: '0' }, ustad: '📘 D16: allati bhai (1 waasta) haqiqi bhateeje (2 waaste) par muqaddam — pehle qurb, quwwat baad mein' },
    { id: 'E-6', day: 16, status: 'ustad', heirs: { ibn_akh: 1, ibn_akh_ab: 1 }, expect: { ibn_akh: '1', ibn_akh_ab: '0' }, ustad: '📘 D16: haqiqi bhateeja allati bhateeje par muqaddam (quwwat)' },
    { id: 'E-7', day: 16, status: 'ustad', heirs: { amm: 1, amm_ab: 1 }, expect: { amm: '1', amm_ab: '0' }, ustad: '📘 D16: chautha darja — haqiqi chacha allati chacha par muqaddam' },
    { id: 'E-8', day: 16, status: 'ustad', heirs: { akh: 4 }, expect: { akh: '1' }, ustad: '📘 D16: 4 haqiqi bhai — darja, qurb, quwwat sab barabar → chaaron asaba, maal barabar' },
    { id: 'E-9', day: 16, status: 'ustad', heirs: { amm: 1, amma: 1 }, expect: { amm: '1', amma: '0' }, ustad: '📘 D16: chacha asaba · phuphi asaba bil-ghair NAHI (zawil furooz mein nahi) — zawil arham' },
    // ── Day 16 — kitab (safha 63–64) ki mashq — tajweez (ustad sahib ke hal ka intezar) ──
    { id: 'E-10', day: 16, status: 'tajweez', heirs: { ibn: 4 }, expect: { ibn: '1' }, ustad: '📝 Mashq 1: 4 bete — sab asaba, 4 hisse (har ek 1)' },
    { id: 'E-11', day: 16, status: 'tajweez', heirs: { akh: 3 }, expect: { akh: '1' }, ustad: '📝 Mashq 2: 3 bhai — sab asaba, 3 hisse' },
    { id: 'E-12', day: 16, status: 'tajweez', heirs: { ukht: 4, akh: 3 }, expect: { ukht: '2/5', akh: '3/5' }, ustad: '📝 Mashq 3: 4 behnein, 3 bhai (haqiqi maana) — asaba bil-ghair 2:1 → 10: har bhai 2 · har behan 1' },
    { id: 'E-13', day: 16, status: 'tajweez', heirs: { ibn: 1, bint: 1, ibn_ibn: 1, akh: 2 }, expect: { ibn: '2/3', bint: '1/3', ibn_ibn: '0', akh: '0' }, ustad: '📝 Mashq 4: 3 = beta 2 · beti 1 (bil-ghair) · pota aur 2 bhai mahroom' },
    { id: 'E-14', day: 16, status: 'tajweez', heirs: { ibn_ibn_ibn: 1, akh: 1, akh_ab: 1, amm: 1 }, expect: { ibn_ibn_ibn: '1', akh: '0', akh_ab: '0', amm: '0' }, ustad: '📝 Mashq 5: parpota (pehla darja) sara maal · bhai, allati bhai, chacha mahroom' },
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = T; else root.MASAIL_TESTS = T;
})(typeof self !== 'undefined' ? self : this);
