# "Nisf-ul-Ilm — Meeraas Aasan" App Banana

**Ek mentor ki rehnumai mein, qadam ba qadam: sifar se publish hone wali app tak**

| | |
|---|---|
| **Project** | Urdu mein Islami wirasat (Meeraas / Siraji, Hanafi) ki app: Seekho · Mashq · Hisaab · Shajra |
| **Kis ke liye** | Bilkul naye seekhne wale ke liye. Programming ka tajurba zaroori nahi |
| **Waqt (andaaza)** | Roz 1 ghanta, 8–10 hafte. Meeraas ka course khatam hone ke baad shuru |
| **Zaroorat** | Laptop, internet, VS Code (muft), Chrome, aur aapka GitHub account (pehle se tayyar ✓) |
| **Project folder** | `Daura-e-Funoon/App-Nisf-ul-Ilm/` |

> 🎓 **Mentor ki baat:** App banana jadoo nahi, **tarteeb** ka kaam hai, bilkul jaise Siraji ka masla hal karne ki tarteeb hai: pehle huqooq-e-tarka, phir hajb, phir furooz, phir asaba. Har sabaq ke 4 hisse hain: **Maqsad → Samajh → Kar ke dekho → Checklist**.

## Fehrist

| # | Sabaq | Marhala | Status |
|---|---|---|---|
| 0 | Har app ke 3 hisse | Bunyad | — |
| 1 | Product Brief likhna | Planning | ✅ Ho gaya (`PLAN.md`) |
| 2 | Qawaid ko "agar… to…" mein likhna | Planning | 🔄 Jari |
| 3 | Pehle jawabon ki kaapi (test cases) | Planning | 🔄 34 masail jama |
| 4 | Screens ka khaka | Design | ⏳ |
| 5 | Technology chunna | Design | ⏳ |
| 6 | Tools tayyar karna | Banana | ⏳ |
| 7 | HTML, CSS, JavaScript ki bunyad | Banana | ⏳ |
| 8 | Engine (dimagh) likhna | Banana | ⏳ |
| 9 | Khud ba khud test | Mayaar | ⏳ |
| 10 | Screens ko engine se jodna | Banana | ⏳ |
| 11 | Ulama se jaanch | Mayaar | ⏳ |
| 12 | Release | Ishaat | ⏳ |
| 13 | Dekh bhaal | Ishaat | ⏳ |

## Sabaq 0 — Har app ke 3 hisse

**🎯 Maqsad:** Samajhna ke app andar se kin hisson se banti hai.

| Hissa | Technical naam | Kya karta hai | Hamari app mein |
|---|---|---|---|
| **Screen** | UI (User Interface) | Jo user dekhta aur dabata hai | Waris ke buttons, natija ka table, shajra |
| **Dimagh** | Logic / Engine | Asal hisaab aur faislay | Kaun mahjoob, kis ko kitna hissa, awl, radd |
| **Data** | Data | Mehfooz maloomat | Sabaq, flashcards, masail |

**Misaal:** Madrase mein **talib-e-ilm** (screen) sawal poochta hai, **ustad** (dimagh) qawaid ke mutabiq jawab deta hai, aur **kitab** (data) mein qawaid likhe hote hain.

> ⚠️ **Sunehri usool:** Screen baad mein khoobsurat ho sakti hai, lekin dimagh mein **ek ghalti bhi qabool nahi**, kyunke yahan logon ke huqooq ka maamla hai.

✅ **Checklist:** ☐ Main teeno hisson ke naam aur kaam bata sakta hoon

## Sabaq 1 — Product Brief likhna ✅

**🎯 Maqsad:** Code likhne se pehle tay karna ke app kya **karegi** aur kya **nahi** karegi.

| Sawal | Hamara jawab |
|---|---|
| Kis ke liye? | Madaris ke talaba, asatiza, aur aam Musalman jo tarke ki taqseem samajhna chahein |
| Kaun sa masla hal karti hai? | Aisi koi app nahi mili jo **Urdu mein, Siraji ki tarteeb par** seekhna, mashq aur hisaab ek jagah de |
| Kya karegi? | 1. Seekho  2. Mashq  3. Hisaab (qadam ba qadam)  4. Shajra |
| Kya **nahi** karegi? | Fatwa nahi degi. Pecheeda soorton (hamal, mafqood…) mein mufti sahib se rujoo ka kahegi |
| Kamyabi ka paimana? | Ustad sahib ke hal kiye hue **100%** masail app se milein |

> 💡 **Mentor ka mashwara:** "Kya nahi karegi" wala hissa sab se ahem hai. Naye log sab kuch daalna chahte hain aur kuch bhi mukammal nahi hota. **Chhota shuru karo, mukammal karo, phir barhao.**

✅ **Checklist:** ☐ Ek safhe ka Brief ☐ "Nahi karegi" ki list ☐ Kamyabi ka paimana — *Ho gaya: `PLAN.md`*

## Sabaq 2 — Qawaid ko "agar… to…" mein likhna 🔄

**🎯 Maqsad:** Kitab ke qawaid ko aisi shakal mein likhna jo computer samajh sake.

Computer sirf ek cheez samajhta hai: **agar (if) … to (then) … warna (else)**. Har shar'i qaida isi saanche mein dhal sakta hai:

| Kitab ki zaban | "Agar… to…" ki zaban |
|---|---|
| Zauj ko aulad na ho to nisf, aulad ho to rubu | **agar** mayyit (biwi) ki aulad hai **to** khawand = 1/4 **warna** 1/2 |
| Bete ke hote pota mahjoob | **agar** beta zinda hai **to** pota = mahjoob |
| Akhyafi ek ho to suddus, zyada hon to sulus | **agar** kalala **aur** tadaad = 1 **to** 1/6; **agar** tadaad ≥ 2 **to** 1/3 barabar |

**🛠️ Kar ke dekho:** Biwi (zauja) ke dono ahwal isi tarah likhein. *(Jawab: agar aulad hai to 1/8 warna 1/4; kai biwiyan hon to yehi hissa barabar taqseem.)*

> 💡 **Mentor ka mashwara:** Har qaide ke saath us ka **maakhaz** likhein (kaun sa sabaq, kaun sa safha). Kal koi poochhe "yeh kyun?" to jawab tayyar ho. Hamari `Qawaid-Register.md` yehi karti hai, aur har Meeraas sabaq ke saath barhti hai.

✅ **Checklist:** ☐ Har qaida "agar… to…" mein ☐ Har qaide ka maakhaz ☐ Jo abhi nahi parha us par "⏳"

## Sabaq 3 — Pehle jawabon ki kaapi 🔄

**🎯 Maqsad:** Code likhne se **pehle** sahi jawab jama karna.

Professional programming ka sunehri usool: **pehle sahi jawab maloom ho, phir code likho.** Isay **test-driven** soch kehte hain. Jaise ustad pehle parcha aur jawabon ki kaapi (answer key) banata hai, phir talaba ko jaanchta hai.

| ID | Waris | Ustad ka hal | App ka hal | Match? |
|---|---|---|---|---|
| Z-1 | Khawand, beti | (class se) | (app se) | ✓ / ✗ |

**🛠️ Kar ke dekho:** `Masail-Bank.md` mein Ustad sahib ke 34 masail pehle se hain. Jab woh class mein hal karayein to "Ustad ka hal" ka khana bharte jayein (ya transcript mujhe bhej dein).

> 💡 **Mentor ka mashwara:** Test mein **aasan, mushkil aur ajeeb** teeno qisam ke masail rakhein. Apps aam taur par ajeeb soorton (edge cases) mein ghalti karti hain, jaise do betiyon ke saath potiyan.

✅ **Checklist:** ☐ Har baab ke kam az kam 3 masail ☐ Har jawab Ustad sahib se tasdeeq shuda ☐ Mushkil soorten shamil

## Sabaq 4 — Screens ka khaka

**🎯 Maqsad:** Har screen ka khaka banana aur user ka raasta (**user flow**) tay karna.

Pehle kaagaz par saada dabbe banayein. Isay **wireframe** kehte hain. Rang baad mein; pehle yeh ke kya cheez kahan hai.

```
Home ──► Hisaab ──► Mayyit (mard/aurat) + tarka ──► Waris chuno ──► Natija
  │                                                     │
  ├──► Seekho (Day 1, 2, 3…)                            ├─ Har waris ka hissa
  ├──► Mashq (flashcards / quiz)                        ├─ Kaun mahjoob, kyun
  └──► Shajra                                           └─ Qadam ba qadam hal
```

| Design ka usool | Hamari app mein |
|---|---|
| **RTL** (daayein se baayein) | Urdu screens daayein se baayein |
| **Bada font** | Kam az kam 16–18 px, taake buzurg bhi aasani se parh sakein |
| **Angoothe ki pahunch** | Ahem buttons neeche, bade aur wazeh |
| **Ek screen, ek kaam** | Ek hi screen par sab kuch na thoonsein |
| **4 zabanein** | Upar language button: Urdu · Roman Urdu · English · Arabic. Urdu aur Arabic RTL, baqi do LTR — is liye har screen pehle din se **dono dishaon** ke liye design ho |

**🛠️ Kar ke dekho:** Kaagaz par "Waris chuno" aur "Natija" ki do screens banayein, photo khench kar mujhe bhejein. Main use design mein badal dunga.

✅ **Checklist:** ☐ Har screen ka khaka ☐ User flow ☐ Kisi aur ko dikha kar rai li

## Sabaq 5 — Technology chunna

**🎯 Maqsad:** Aise tools chunna jo na bahut mushkil hon na bahut mehdood.

| Raasta | Zabanen | Faida | Nuqsan |
|---|---|---|---|
| **Web app (PWA)** ⭐ | HTML, CSS, JavaScript | Ek link se har phone aur computer par, phone par install bhi, seekhna aasan, GitHub Pages par **muft** | Play Store par khud nahi aati |
| Android (Flutter) | Dart | Play Store, mazboot offline | Seekhne mein zyada waqt |
| Android (React Native) | JavaScript | Web wali JavaScript kaam aati hai | Setup pecheeda |

> 🎓 **Faisla: pehle PWA.** (1) Ek hi zaban, JavaScript, se sab kuch. (2) Aapka GitHub pehle se tayyar hai. (3) Baad mein isi code ko **Capacitor** ya **TWA** se Android app mein lapet kar Play Store par daal sakte hain, dobara likhna nahi padega.

✅ **Checklist:** ☐ Faisla: PWA ☐ Wajah samajh aa gayi

## Sabaq 6 — Tools tayyar karna

| # | Tool | Kaam | Kaise |
|---|---|---|---|
| 1 | **VS Code** | Code likhna | code.visualstudio.com se muft |
| 2 | **Chrome** | App chala kar dekhna; F12 se ghaltiyan dekhna | Pehle se maujood |
| 3 | **Git + GitHub** | Code ki hifazat aur tareekh | Pehle se tayyar ✓ |
| 4 | **Live Server** (VS Code extension) | Save karte hi page khud refresh | VS Code → Extensions → "Live Server" |

**Folder ki tarteeb:**

```
App-Nisf-ul-Ilm/
├── index.html      ← screen ka dhancha
├── style.css       ← rang aur layout
├── engine.js       ← dimagh (hisaab)
├── app.js          ← screens ko dimagh se jodta hai
├── tests.js        ← khud ba khud test
└── data/           ← sabaq, flashcards, masail
```

> 💡 **Mentor ka mashwara:** **Dimagh (`engine.js`) ko screens se bilkul alag rakhein.** Yeh sab se ahem professional aadat hai: testing aasan hoti hai, aur kal Android app mein wahi dimagh kaam aayega.

✅ **Checklist:** ☐ VS Code install ☐ Live Server ☐ Folder bana ☐ Pehli dafa `git push`

## Sabaq 7 — HTML, CSS aur JavaScript ki bunyad

| Zaban | Tashbeeh | Kaam |
|---|---|---|
| **HTML** | Imarat ka dhancha | Kya cheez hai: heading, button, table |
| **CSS** | Rang o roghan | Kaisi dikhe: rang, font, jagah |
| **JavaScript** | Bijli aur machinery | Kya kare: button dabane par hisaab |

**🛠️ Kar ke dekho: aapka pehla chalne wala page (`index.html`):**

```html
<!doctype html>
<html dir="rtl" lang="ur">
<head><meta charset="utf-8"><title>Meeraas Aasan</title></head>
<body>
  <h1>میراث آسان</h1>
  <label><input type="checkbox" id="aulad"> Mayyit ki aulad hai</label>
  <button onclick="hisaab()">Khawand ka hissa</button>
  <p id="natija"></p>
  <script>
    function hisaab() {
      const aulad = document.getElementById('aulad').checked;
      const hissa = aulad ? '1/4' : '1/2';
      document.getElementById('natija').textContent = 'Khawand ka hissa: ' + hissa;
    }
  </script>
</body>
</html>
```

**Yeh kya kar raha hai?** Button dabane par JavaScript "agar aulad hai to 1/4 warna 1/2" wala qaida chala kar jawab dikhati hai. **Sabaq 2 ka qaida ab code ban gaya!**

**📚 Muft seekhne ke liye:** MDN Web Docs (developer.mozilla.org) · freeCodeCamp · javascript.info

✅ **Checklist:** ☐ Page Chrome mein khula ☐ Button kaam karta hai ☐ Biwi ka qaida khud joda (1/4 ya 1/8)

## Sabaq 8 — Engine (dimagh) likhna

**🎯 Maqsad:** Poora hisaab Siraji ki tarteeb par **chhote functions** mein likhna, har qadam ka alag function, jaise kitab mein har baab alag.

| Qadam | Function | Kaam |
|---|---|---|
| 1 | `baqiMaal()` | Tarka − tajheez − karz − wasiyyat (max 1/3) |
| 2 | `mahroomNikalo()` | Qatil, ikhtilaf-e-deen, ghulam nikalo |
| 3 | `hajb()` | Mahjoob nikalo, **wajah ke saath** |
| 4 | `furooz()` | Zawil furooz ko hisse |
| 5 | `aslMasla()` | Asl-e-masla; zaroorat ho to **awl** |
| 6 | `asaba()` | Baqi maal asaba ko (2:1 wala qaida) |
| 7 | `radd()` | Kuch bache aur asaba na ho to radd (zaujain par nahi) |
| 8 | `tasheeh()` | Kasr khatam karna; har waris ka aakhri hissa aur raqam |

**🛠️ Kar ke dekho: `engine.js` ka ek tukda:**

```javascript
// Aulad = bila wasta, ya muzakkar ke wasta se (pota/poti); nawasa/nawasi NAHI
function auladHai(w) {
  return w.beta + w.beti + w.pota + w.poti > 0;
}

function zaujKaHissa(w) {
  if (!w.zauj) return null;
  return auladHai(w)
    ? { hissa: '1/4', wajah: 'Mayyit ki aulad maujood hai' }
    : { hissa: '1/2', wajah: 'Mayyit ki aulad nahi' };
}
```

> ⭐ **Sab se ahem professional nukta:** Har jawab ke saath us ki **wajah** (`wajah`) bhi wapas karein. Isi se app qadam ba qadam hal dikhayegi, aur yehi hamari app ko baqi apps se mumtaz karega.

> ⚠️ **Kasr ki ehtiyat:** Computer 0.1 + 0.2 ko 0.30000000000000004 batata hai! Hisson ko **kasr (numerator / denominator)** mein rakhein, decimal mein kabhi nahi, bilkul jaise Siraji mein asl-e-masla aur saham se hisaab hota hai.

✅ **Checklist:** ☐ Har qadam alag function ☐ Har natije ke saath wajah ☐ Kasr mein hisaab ☐ `engine.js` mein screen ka koi code nahi

## Sabaq 9 — Khud ba khud test

**🎯 Maqsad:** Ek button daba kar saare 34 masail check karna.

```javascript
// tests.js — har masla: waris + Ustad sahib ka jawab
const masail = [
  { id: 'Z-1', w: { zauj: 1, beti: 1 }, jawab: { zauj: '1/4', beti: '1/2' } },
  // … baqi Masail-Bank.md se
];

masail.forEach(m => {
  const app = hisaab(m.w);
  const sahi = JSON.stringify(app) === JSON.stringify(m.jawab);
  console.log(m.id, sahi ? '✅' : '❌ GHALAT');
});
```

| Istilah | Matlab |
|---|---|
| **Unit test** | Ek function ki jaanch (jaise sirf khawand ka hissa) |
| **Integration test** | Poore masle ki jaanch |
| **Regression test** | Ek ghalti theek karne ke baad **saare** test dobara, taake nayi ghalti paida na ho |

> 🎓 **Mentor ka qanoon:** Jab tak **34 mein se 34** ✅ na hon, agle sabaq par nahi jana.

✅ **Checklist:** ☐ Saare masail `tests.js` mein ☐ 100% ✅ ☐ Har tabdeeli ke baad test chalane ki aadat

## Sabaq 10 — Screens ko engine se jodna

| Kaam | Tafseel |
|---|---|
| Waris chuno ki screen | Har waris ka button aur +/− tadaad |
| Natija | Table: waris · hissa · saham · raqam · **wajah** |
| Basri | Pie chart; mahjoob waris grey rang mein |
| Seekho / Mashq | Day 1, 2, 3… ke notes aur flashcards (pehle se tayyar ✓) |
| Zabanein | `data/lang/ur.json`, `ur-rom.json`, `en.json`, `ar.json`; screen par sirf **keys**, seedha likha text nahi; zaban ke saath `dir="rtl"` / `"ltr"` badlein |
| PWA | `manifest.json` + `service-worker.js`, taake phone par install ho aur offline chale |

> 💡 **Mentor ka mashwara:** Har screen **asli phone** par check karein, sirf computer par nahi. Urdu font, button ka size aur RTL ki ghaltiyan phone par hi nazar aati hain.

✅ **Checklist:** ☐ Saari screens ☐ Phone par jaanch ☐ Offline chalti hai ☐ Har natije par "Fatwa nahi"

## Sabaq 11 — Ulama se jaanch (chhoda nahi ja sakta)

| # | Qadam |
|---|---|
| 1 | Ustad sahib / mufti sahib ko app ka link dein |
| 2 | Woh **naye** masail daal kar dekhein jo hamare test mein nahi the |
| 3 | Har aitraz likhein → theek karein → test mein shamil karein → saare test dobara |
| 4 | App mein un ka naam (bataur jaanch kunanda) likhne ki tehreeri ijazat lein |

✅ **Checklist:** ☐ Kam az kam ek aalim ki jaanch ☐ Saare aitraz hal ☐ Tehreeri ijazat

## Sabaq 12 — Release

| Marhala | Kya | Kharch |
|---|---|---|
| **1. Beta** | Sirf class ke 10–15 talaba; rai ka form | Muft |
| **2. Web release** | GitHub Pages, taake link har kisi ke liye chale | Muft |
| **3. Play Store** | Google Play developer account; icon, screenshots, tafseel, **privacy policy** | $25 aik baar |
| **4. iPhone (ikhtiyari)** | Apple Developer Program | Saalana fees |

> ⚠️ **Zimmedari:** Store ki tafseel aur har natije par saaf likha ho: *"Yeh taleemi madad hai, fatwa nahi. Amli taqseem se pehle mufti sahib se rujoo karein."*

✅ **Checklist:** ☐ Beta rai ☐ GitHub Pages par live ☐ Privacy policy ☐ (baad mein) Play Store

## Sabaq 13 — Dekh bhaal

| Aadat | Kyun |
|---|---|
| Har tabdeeli ka **version number** (1.0, 1.1…) | Kaun si tabdeeli kab aayi, maloom rahe |
| Users ki rai ka form | Asal masail wahin se milte hain |
| Har tabdeeli ke baad **saare test** | Purani cheez na toote |
| Naye abwab (zawil arham, munasakha, hamal, mafqood…) | App course ke saath barhti rahe |

## Zameema A — Istilahat

| Istilah | Matlab |
|---|---|
| UI | Screen / user ka rabta |
| Engine / Logic | Hisaab ka nizam ("dimagh") |
| Function | Kaam ka ek tukda (ek qaida) |
| Variable | Naam wala dabba jis mein qeemat rakhi jaye |
| if / else | Agar / warna |
| Test case | Mashq ka masla + us ka sahi jawab |
| Bug / Debug | Ghalti / ghalti dhoondna aur theek karna |
| Deploy / Release | App ko logon tak pahunchana |
| PWA | Web app jo phone par install ho sake |
| RTL | Daayein se baayein likhai |
| Repo / Commit / Push | GitHub par project ka folder / tabdeeli save karna / GitHub par bhejna |

## Zameema B — 7 ghaltiyan jin se bachna hai

| # | Ghalti | Sahi tareeqa |
|---|---|---|
| 1 | Seedha code likhna shuru kar dena | Pehle Brief → qawaid → test |
| 2 | Ek saath sab kuch banana | Ek chhota hissa mukammal, phir agla |
| 3 | Dimagh aur screen ka code mila dena | `engine.js` alag |
| 4 | Decimal mein hisaab | Kasr mein |
| 5 | Sirf aasan masail se jaanch | Mushkil aur ajeeb bhi |
| 6 | Sirf computer par dekhna | Asli phone par jaanch |
| 7 | Ulama ki jaanch ke baghair release | Sabaq 11 laazmi |

> 🎓 **Mentor ki aakhri baat:** Har din thoda, jaise gardanen roz shuru se dohrai jaati hain. Roz 1 ghanta, mustaqil mizaji ke saath, aur in sha Allah 2 mahinon mein aapki apni app logon ke haath mein hogi. *"Tallamul faraid fa innaha nisful ilm" — fara'iz seekho, kyunke yeh aadha ilm hai.* Is ilm ko aam karna khud ek sadqa-e-jariya hai.

<div class="kk-md-footer" align="right">Zer-e-nigrani: Maulana Muhammad Zuhair Rohani Bazi (hafizahullah ta’ala) · Tarteeb o tayyari: Muhammad Khalid Khan</div>
