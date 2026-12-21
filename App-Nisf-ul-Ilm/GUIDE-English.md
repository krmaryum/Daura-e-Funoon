# Building "Nisf-ul-Ilm — Meeraas Aasan"

**A mentor's step-by-step guide: from zero to a published app**

| | |
|---|---|
| **Project** | An Urdu Islamic-inheritance (Meeraas / Siraji, Hanafi) app: Learn · Practice · Calculate · Family Tree |
| **Who this is for** | A complete beginner. No programming experience needed |
| **Time (estimate)** | 1 hour a day, 8–10 weeks, starting after the Meeraas course ends |
| **You need** | A laptop, internet, VS Code (free), Chrome, and your GitHub account (already set up ✓) |
| **Project folder** | `Daura-e-Funoon/App-Nisf-ul-Ilm/` |

> 🎓 **Mentor's note:** Building an app is not magic. It is about doing things **in the right order**, just like solving a Siraji problem: first the rights on the estate, then hajb, then the fixed shares, then the residue. Every lesson below has four parts: **Goal → Understand → Do it → Checklist**.

## Contents

| # | Lesson | Phase | Status |
|---|---|---|---|
| 0 | The 3 parts of every app | Foundation | — |
| 1 | Write the Product Brief | Planning | ✅ Done (`PLAN.md`) |
| 2 | Turn the rules into "if… then…" | Planning | 🔄 Ongoing |
| 3 | Build the answer key first (test cases) | Planning | 🔄 34 problems collected |
| 4 | Sketch the screens | Design | ⏳ |
| 5 | Choose the technology | Design | ⏳ |
| 6 | Set up your tools | Build | ⏳ |
| 7 | HTML, CSS and JavaScript basics | Build | ⏳ |
| 8 | Write the engine (the "brain") | Build | ⏳ |
| 9 | Automated tests | Quality | ⏳ |
| 10 | Connect the screens to the engine | Build | ⏳ |
| 11 | Scholar review | Quality | ⏳ |
| 12 | Release | Publish | ⏳ |
| 13 | Maintenance | Publish | ⏳ |

## Lesson 0 — The 3 parts of every app

**🎯 Goal:** Understand what an app is made of.

| Part | Technical name | What it does | In our app |
|---|---|---|---|
| **Screen** | UI (User Interface) | What the user sees and taps | Heir buttons, result table, family tree |
| **Brain** | Logic / Engine | The actual calculation and decisions | Who is blocked (mahjoob), who gets what share, awl, radd |
| **Data** | Data | Stored information | Lessons, flashcards, practice problems |

**Analogy:** In a madrasa, the **student** (screen) asks a question, the **teacher** (brain) answers using the rules, and the **book** (data) holds the rules.

> ⚠️ **Golden rule:** The screen can be made beautiful later. The brain must have **zero mistakes**, because people's rights depend on it.

✅ **Checklist:** ☐ I can name the 3 parts and explain what each does

## Lesson 1 — Write the Product Brief ✅

**🎯 Goal:** Decide what the app **will** and **will not** do before writing any code.

| Question | Our answer |
|---|---|
| Who is it for? | Madrasa students, teachers, and ordinary Muslims who want to understand inheritance |
| What problem does it solve? | No app found that teaches **in Urdu, in Siraji's order**, with learning, practice and calculation in one place |
| What will it do? | 1. Learn  2. Practice  3. Calculate (step by step)  4. Family tree |
| What will it **not** do? | Give fatwas. For complex cases (pregnancy, missing person…) it will advise asking a mufti |
| How do we measure success? | **100%** of Ustad sahib's solved problems match the app |

> 💡 **Mentor's tip:** The "will NOT do" list is the most important part. Beginners try to build everything and finish nothing. **Start small, finish it, then grow.**

✅ **Checklist:** ☐ One-page brief ☐ "Will not do" list ☐ Success measure — *Done: `PLAN.md`*

## Lesson 2 — Turn the rules into "if… then…" 🔄

**🎯 Goal:** Rewrite the book's rules in a form a computer can follow.

A computer only understands **if … then … else**. Every rule we learn fits this pattern:

| As written in the book | As "if… then…" |
|---|---|
| Husband: 1/2 if no children, 1/4 if children | **if** the deceased (wife) has children **then** husband = 1/4 **else** 1/2 |
| Grandson is blocked by a son | **if** a son is alive **then** grandson = mahjoob |
| One uterine sibling: 1/6; two or more: 1/3 shared equally | **if** kalala **and** count = 1 **then** 1/6; **if** count ≥ 2 **then** 1/3 equally |

**🛠️ Do it:** Write the wife's (zauja) two cases this way. *(Answer: if children then 1/8, else 1/4; several wives share that one portion equally.)*

> 💡 **Mentor's tip:** Write the **source** next to every rule (which lesson, which page). When someone asks "why?", you'll have the answer. Our `Qawaid-Register.md` does exactly this, and it grows with every Meeraas lesson.

✅ **Checklist:** ☐ Every rule in "if… then…" ☐ Source for each rule ☐ Rules not yet studied marked "⏳"

## Lesson 3 — Build the answer key first 🔄

**🎯 Goal:** Collect correct answers **before** writing code.

The golden rule of professional programming: **know the right answer first, then write the code.** This is called **test-driven** thinking. A teacher writes the exam and the answer key first, then checks the students.

| ID | Heirs | Ustad's answer | App's answer | Match? |
|---|---|---|---|---|
| Z-1 | Husband, daughter | (from class) | (from app) | ✓ / ✗ |

**🛠️ Do it:** `Masail-Bank.md` already has Ustad sahib's 34 practice problems. When he solves them in class, fill in the "Ustad's answer" column (or send me the transcript).

> 💡 **Mentor's tip:** Include **easy, hard and unusual** cases. Apps usually fail on the unusual ones (edge cases), such as granddaughters with two daughters.

✅ **Checklist:** ☐ At least 3 problems per chapter ☐ Every answer confirmed by Ustad sahib ☐ Hard cases included

## Lesson 4 — Sketch the screens

**🎯 Goal:** Draw every screen and decide the user's path (**user flow**).

First draw simple boxes on paper. This is called a **wireframe**. Colours come later; first decide what goes where.

```
Home ──► Calculate ──► Deceased (male/female) + estate ──► Pick heirs ──► Result
  │                                                           │
  ├──► Learn (Day 1, 2, 3…)                                   ├─ Each heir's share
  ├──► Practice (flashcards / quiz)                           ├─ Who is blocked, and why
  └──► Family tree                                            └─ Step-by-step solution
```

| Design principle | In our app |
|---|---|
| **RTL** (right-to-left) | Urdu screens flow right to left |
| **Large text** | At least 16–18 px, so elders can read easily |
| **Thumb reach** | Main buttons at the bottom, big and clear |
| **One screen, one job** | Don't cram everything onto one screen |
| **4 languages** | A language switch at the top: Urdu · Roman Urdu · English · Arabic. Urdu and Arabic are RTL, the other two LTR, so every screen must be designed for **both directions** from day one |

**🛠️ Do it:** Draw the "Pick heirs" and "Result" screens on paper, take a photo, and send it to me. I'll turn it into a proper design.

✅ **Checklist:** ☐ Every screen sketched ☐ User flow drawn ☐ Shown to someone else for feedback

## Lesson 5 — Choose the technology

**🎯 Goal:** Pick tools that are neither too hard nor too limited.

| Option | Languages | Pros | Cons |
|---|---|---|---|
| **Web app (PWA)** ⭐ | HTML, CSS, JavaScript | One link works on every phone and computer, installable on phones, easy to learn, **free** hosting on GitHub Pages | Not in the Play Store by itself |
| Android (Flutter) | Dart | Play Store, strong offline support | Longer to learn |
| Android (React Native) | JavaScript | Reuses web JavaScript | Complex setup |

> 🎓 **Decision: start with a PWA.** (1) One language, JavaScript, for everything. (2) Your GitHub is already set up. (3) Later, the same code can be wrapped into an Android app with **Capacitor** or **TWA** and published on the Play Store, with no rewrite.

✅ **Checklist:** ☐ Decision: PWA ☐ I understand why

## Lesson 6 — Set up your tools

| # | Tool | Purpose | How |
|---|---|---|---|
| 1 | **VS Code** | Write code | Free from code.visualstudio.com |
| 2 | **Chrome** | Run the app; press F12 to see errors | Already installed |
| 3 | **Git + GitHub** | Save and version your code | Already set up ✓ |
| 4 | **Live Server** (VS Code extension) | Page refreshes automatically on save | VS Code → Extensions → "Live Server" |

**Folder layout:**

```
App-Nisf-ul-Ilm/
├── index.html      ← screen structure
├── style.css       ← colours and layout
├── engine.js       ← the brain (calculation)
├── app.js          ← connects screens to the brain
├── tests.js        ← automated tests
└── data/           ← lessons, flashcards, problems
```

> 💡 **Mentor's tip:** **Keep the brain (`engine.js`) completely separate from the screens.** This is the single most important professional habit: testing becomes easy, and the same brain can later power the Android app.

✅ **Checklist:** ☐ VS Code installed ☐ Live Server installed ☐ Folder created ☐ First `git push`

## Lesson 7 — HTML, CSS and JavaScript basics

| Language | Analogy | Job |
|---|---|---|
| **HTML** | The building's frame | What things are: headings, buttons, tables |
| **CSS** | Paint and decoration | How they look: colours, fonts, spacing |
| **JavaScript** | Electricity and machinery | What they do: calculate when a button is pressed |

**🛠️ Do it: your first working page (`index.html`):**

```html
<!doctype html>
<html dir="rtl" lang="ur">
<head><meta charset="utf-8"><title>Meeraas Aasan</title></head>
<body>
  <h1>میراث آسان</h1>
  <label><input type="checkbox" id="aulad"> Deceased has children</label>
  <button onclick="hisaab()">Husband's share</button>
  <p id="natija"></p>
  <script>
    function hisaab() {
      const aulad = document.getElementById('aulad').checked;
      const hissa = aulad ? '1/4' : '1/2';
      document.getElementById('natija').textContent = "Husband's share: " + hissa;
    }
  </script>
</body>
</html>
```

**What it does:** When the button is pressed, JavaScript runs the rule "if children then 1/4, else 1/2" and shows the result. **Lesson 2's rule has now become code!**

**📚 Free learning:** MDN Web Docs (developer.mozilla.org) · freeCodeCamp · javascript.info

✅ **Checklist:** ☐ Page opens in Chrome ☐ Button works ☐ I added the wife's rule myself (1/4 or 1/8)

## Lesson 8 — Write the engine (the "brain")

**🎯 Goal:** Write the whole calculation in Siraji's order, as **small functions**, one per step, like chapters in a book.

| Step | Function | Job |
|---|---|---|
| 1 | `baqiMaal()` | Estate − funeral − debts − bequest (max 1/3) |
| 2 | `mahroomNikalo()` | Remove the excluded (killer of the deceased, different religion, slave) |
| 3 | `hajb()` | Remove the blocked (mahjoob), **with the reason** |
| 4 | `furooz()` | Give the fixed-share heirs their shares |
| 5 | `aslMasla()` | Base number; apply **awl** if shares exceed the whole |
| 6 | `asaba()` | Residue to the asaba (2:1 male-female rule) |
| 7 | `radd()` | Return any surplus if there's no asaba (never to spouses) |
| 8 | `tasheeh()` | Remove fractions; final share and amount per heir |

**🛠️ Do it: one piece of `engine.js`:**

```javascript
// Aulad = direct, or through a male (grandson/granddaughter); NOT daughter's children
function auladHai(w) {
  return w.beta + w.beti + w.pota + w.poti > 0;
}

function zaujKaHissa(w) {
  if (!w.zauj) return null;
  return auladHai(w)
    ? { hissa: '1/4', wajah: 'Deceased has children' }
    : { hissa: '1/2', wajah: 'Deceased has no children' };
}
```

> ⭐ **The most important professional point:** Every answer must carry its **reason** (`wajah`). This is what lets the app show a step-by-step solution, and it is what will set our app apart from others.

> ⚠️ **Fractions warning:** Computers say 0.1 + 0.2 = 0.30000000000000004! Keep shares as **fractions (numerator / denominator)**, never decimals, just as Siraji works with asl-e-masla and saham.

✅ **Checklist:** ☐ One function per step ☐ Every result has a reason ☐ Fractions, not decimals ☐ No screen code inside `engine.js`

## Lesson 9 — Automated tests

**🎯 Goal:** Check all 34 problems with one click.

```javascript
// tests.js — each problem: heirs + Ustad sahib's answer
const masail = [
  { id: 'Z-1', w: { zauj: 1, beti: 1 }, jawab: { zauj: '1/4', beti: '1/2' } },
  // … the rest from Masail-Bank.md
];

masail.forEach(m => {
  const app = hisaab(m.w);
  const ok = JSON.stringify(app) === JSON.stringify(m.jawab);
  console.log(m.id, ok ? '✅' : '❌ WRONG');
});
```

| Term | Meaning |
|---|---|
| **Unit test** | Tests one function (e.g. only the husband's share) |
| **Integration test** | Tests a whole problem |
| **Regression test** | After fixing a bug, re-run **all** tests so nothing else breaks |

> 🎓 **Mentor's law:** Do not move on until **34 out of 34** are ✅.

✅ **Checklist:** ☐ All problems in `tests.js` ☐ 100% ✅ ☐ Habit of running tests after every change

## Lesson 10 — Connect the screens to the engine

| Task | Detail |
|---|---|
| Pick-heirs screen | A button and a +/− count for each heir |
| Result | Table: heir · share · saham · amount · **reason** |
| Visuals | Pie chart; blocked heirs shown in grey |
| Learn / Practice | Day 1, 2, 3… notes and flashcards (already made ✓) |
| Languages | `data/lang/ur.json`, `ur-rom.json`, `en.json`, `ar.json`; screens show **keys**, never hard-coded text; switch `dir="rtl"` / `"ltr"` with the language |
| PWA | `manifest.json` + `service-worker.js`, so it installs on phones and works offline |

> 💡 **Mentor's tip:** Test every screen on a **real phone**, not just the computer. Urdu font, button size and RTL problems only show up there.

✅ **Checklist:** ☐ All screens built ☐ Tested on a phone ☐ Works offline ☐ "Not a fatwa" shown on every result

## Lesson 11 — Scholar review (cannot be skipped)

| # | Step |
|---|---|
| 1 | Give Ustad sahib / a mufti the app link |
| 2 | They try **new** problems that were not in our tests |
| 3 | Note each correction → fix it → add it as a test → re-run all tests |
| 4 | Get written permission to name them as reviewers in the app |

✅ **Checklist:** ☐ At least one scholar reviewed it ☐ All corrections done ☐ Written permission

## Lesson 12 — Release

| Stage | What | Cost |
|---|---|---|
| **1. Beta** | Only 10–15 classmates; a feedback form | Free |
| **2. Web release** | GitHub Pages, so the link works for everyone | Free |
| **3. Play Store** | Google Play developer account; icon, screenshots, description, **privacy policy** | $25 once |
| **4. iPhone (optional)** | Apple Developer Program | Yearly fee |

> ⚠️ **Responsibility:** The store listing and every result must say clearly: *"This is an educational aid, not a fatwa. Consult a mufti before any actual division."*

✅ **Checklist:** ☐ Beta feedback ☐ Live on GitHub Pages ☐ Privacy policy ☐ (later) Play Store

## Lesson 13 — Maintenance

| Habit | Why |
|---|---|
| A **version number** for every change (1.0, 1.1…) | Know what changed and when |
| A user feedback form | Real problems come from real users |
| Run **all tests** after every change | Old features stay working |
| New chapters (zawil arham, munasakha, pregnancy, missing person…) | The app grows with the course |

## Appendix A — Glossary

| Term | Meaning |
|---|---|
| UI | The screen / user interface |
| Engine / Logic | The calculation system ("brain") |
| Function | One reusable piece of work (one rule) |
| Variable | A named box that holds a value |
| if / else | If / otherwise |
| Test case | A practice problem + its correct answer |
| Bug / Debug | A mistake / finding and fixing it |
| Deploy / Release | Getting the app to users |
| PWA | A web app that can be installed on a phone |
| RTL | Right-to-left writing |
| Repo / Commit / Push | Project folder on GitHub / save a change / send it to GitHub |

## Appendix B — 7 mistakes to avoid

| # | Mistake | Do this instead |
|---|---|---|
| 1 | Jumping straight into code | Brief → rules → tests first |
| 2 | Building everything at once | Finish one small part, then the next |
| 3 | Mixing brain and screen code | Keep `engine.js` separate |
| 4 | Calculating in decimals | Use fractions |
| 5 | Testing only easy problems | Include hard and unusual ones |
| 6 | Checking only on a computer | Test on a real phone |
| 7 | Releasing without scholar review | Lesson 11 is mandatory |

> 🎓 **A final word from your mentor:** A little every day, like reciting the gardans from the start each day. One hour daily with consistency, and in two months, in sha Allah, your own app will be in people's hands. *"Learn the fara'id, for it is half of knowledge."* Spreading this knowledge is itself a sadaqah jariyah.

<div class="kk-md-footer" align="right">Academic supervision: Maulana Muhammad Zuhair Rohani Bazi (hafizahullah ta’ala) · Prepared by: Muhammad Khalid Khan</div>
