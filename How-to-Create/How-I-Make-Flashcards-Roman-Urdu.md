---
title: "Main Lecture Notes aur Flashcards Kaise Banata Hoon"
subtitle: "Recorded lecture se le kar share hone wale flashcards aur quiz tak — qadam ba qadam rehnumai"
---

**Tayyar kardah:** مولانا محمد خالد خان (Maulana Muhammad Khalid Khan) · Daura-e-Funoon\
**Live flashcards:** <https://krmaryum.github.io/Daura-e-Funoon/>

> ⚠️ Yeh guide aur is mein bataayi gayi files AI (Claude) ki madad se banayi gayi hain. In mein ghalti ho sakti hai — hamesha kitaab aur ustaad sahib ki recording se tasdeeq kar lein.

## Yeh kya hai?

Har roz class ke baad main ustaad sahib ke lecture se teen cheezein banata hoon:

1. **Mukammal lecture notes** — poora lecture, kuch bhi chhota nahi kiya, tables, naqsha aur khulasa ke saath munazzam.
2. **Flashcards aur Quiz** — ek HTML file jo double-click se khulti hai; card palat kar dohraai karein, ya *Quiz* mode mein MCQ sawal hal karein aur score dekhein.
3. **Public link** — flashcards GitHub Pages par hain, is liye koi bhi apne phone par parh sakta hai.

Har lecture par meri apni mehnat taqreeban 10 minute hoti hai. Neeche diye gaye qadam follow karke koi bhi yahi kar sakta hai.

## Poora tareeqa ek nazar mein

![Lecture se flashcard tak — poora tareeqa](flowchart-ru.png)

## Kya chahiye (sirf ek baar)

| Cheez | Kis liye | Qeemat |
|---|---|---|
| Phone mein **Whisper** transcription app | Bolay gaye Urdu lecture ko text banane ke liye | Free |
| Computer mein **Notepad** | Text ko `.txt` file mein save karne ke liye | Pehle se mojood |
| **Claude** account (claude.ai) | Notes likhta hai aur flashcards banata hai | Free / paid plan |
| **GitHub** account + **Git** | Sirf agar doosron ke liye public link chahiye | Free |
| Har subject ka folder (maslan OneDrive par) | Har din ki files tarteeb se rakhne ke liye | — |

## Qadam 1 — Whisper se lecture ka transcript

- Phone par Whisper app kholein, language **Urdu** chunein.
- Class mein live record karein, ya baad mein recording / audio app ko dein.
- Transcript mukammal hone ka intezar karein. Arabi alfaaz ki ghaltiyon ki fikr na karein — Claude Qadam 5 mein ghalat sune gaye alfaaz theek kar deta hai.

## Qadam 2 — Notepad mein copy karke save karein

- Whisper app mein saara text **select all** karke **copy** karein (zaroorat ho to WhatsApp / email / OneDrive se computer par bhejein).
- **Notepad** kholein, paste karein, phir **File → Save As**.
- Wazeh naam rakhein, maslan `Sarf-Day04.txt`, aur **Encoding: UTF-8** chunein taake Urdu huroof sahi rahein.

## Qadam 3 — File Claude ko dein

- <https://claude.ai> kholein aur chat shuru karein (poore course ke liye **wohi ek chat** istemal karein — Claude aap ka pattern yaad rakhta hai).
- 📎 attach button se `.txt` file lagayein.
- Isi message mein chahein to: ustaad sahib ka diya hua **mashq ka safha** (PDF/photo) aur lecture ka **YouTube link** bhi de dein.

## Qadam 4 — Master prompt (sirf pehli baar)

Bilkul pehli baar file ke saath yeh prompt paste karein. Is se Claude ko pata chalta hai ke kya banana hai. Aap ise waisa hi copy kar sakte hain (naam apna likh lein). Prompt English mein hai kyunke is tarah Claude har hidayat bilkul theek samajhta hai:

```text
I am a student of the Daura-e-Funoon course (Sarf, Nahw, Ilm-ul-Mirath / Siraji). I will upload Urdu lecture transcripts (.txt files made with the Whisper app). For EVERY lecture I send, please do the following:

1. WRITE-UP (full lecture notes)
   - Write the complete lecture in Urdu, in the teacher's own voice and order.
   - Do NOT shorten or summarise. Do not skip any point, example, story or advice the teacher gives.
   - Only correct words that the transcription app clearly misheard (for example Arabic terms written wrongly). Do not change the meaning.
   - Write every Arabic / Farsi word, verse, hadith and example WITH full aaraab (harakaat).
   - Make it polished and structured: headings for each topic, numbered points, and many tables (comparisons, gardaan / conjugation tables, rules with examples, inheritance shares etc.).
   - Add a "Naqsha" (diagram / mind-map image) of the whole lesson.
   - End with a "Khulasa" (short revision summary) and a "Corrections table" listing every word I corrected (wrong word -> correct word -> reason).
   - If I attach an exercise / class-work page, solve it separately in the same file in a table, with the reason ("kyun") for every answer.

2. HEADER OF EVERY FILE
   - Prepared by: مولانا محمد خالد خان
   - Disclaimer: "This file is made with the help of AI, so it might have some errors or mistakes. Please check with the book and the teacher's recording."
   - The YouTube link of the lecture, if I give one.

3. FORMATS
   - The write-up as PDF, DOCX (Word) and Markdown (.md), plus the Naqsha as a PNG image.
   - Right-to-left Urdu layout in all files.

4. FLASHCARDS (from the same lecture)
   - 30-40 question/answer cards covering every important point.
   - A single offline HTML file (dark background) that opens with a double-click: flip cards, next/previous, "I know it / again", shuffle, "only the ones marked again", full list.
   - A QUIZ (MCQ) mode in the same HTML: 4 options per question, green for right / red for wrong, score at the end, "retry only wrong ones".
   - Also a printable PDF of the cards and an Anki import file (.txt).
   - File name for GitHub: <Subject>-DayNN-Flashcards.html (Sarf / Nahaw / Wirasat), e.g. Sarf-Day04-Flashcards.html.

5. DELIVERY
   - Put each day's files in one folder and give me a zip for that day.
   - Give the final hand-off message in Roman Urdu.

Keep this same pattern for every lecture I send from now on. When I only write "This is Day-04 Sarf" (or similar) with a file, follow all of the above.
```

**Doosre lecture se aage** prompt dobara dene ki zaroorat nahi. Bas file lagayein aur mukhtasar likhein, maslan:

> This is Day-04 Sarf. YouTube: https://youtu.be/…

## Qadam 5 — Claude kya wapas deta hai

Har lecture ke liye Claude ek folder (aur us ki zip) deta hai:

| File | Kya hai | Main kaise istemal karta hoon |
|---|---|---|
| `…-Mukammal.pdf` / `.docx` / `.md` | Poore lecture ke munazzam notes | Parhna / print / Word mein edit |
| `…-Naqsha.png` | Poore sabaq ka naqsha | Class se pehle jaldi dohraai |
| `…-Flashcards.html` | Flashcards + Quiz, offline chalti hai | Double-click karke parhna |
| `…-Flashcards.pdf` | Print hone wale cards | Print karke kaat lein, ya phone par |
| `…-Anki.txt` | Anki app ki import file | Phone par spaced-repetition |
| `Day-04.zip` | Upar wali sab files ek zip mein | Ek baar download, subject folder mein unzip |

## Qadam 6a — Save karein aur parhein

- Zip ko subject folder mein unzip karein, maslan `Daura-e-Funoon\Sarf\Day-04\`.
- `…-Flashcards.html` par **double-click** karein — browser mein khul jayegi, internet ki zaroorat nahi.

**Flashcard mode 🗂️**

- Card par tap karein (ya **Space** dabayein) to jawab palat jata hai.
- **✓ Yaad hai** / **✗ Dobara** — har card mark karein; counter hisaab rakhta hai.
- **Tarteeb badlein**, **Sirf "dobara" wale**, **Shuru se**, aur **Sab card fehrist mein** jaldi parhne ke liye.

**Quiz mode 📝 (MCQ)**

- Oopar **📝 Quiz (MCQ)** par tap karein.
- Har sawal ke **4 options**: sahi jawab **hara (green)**, ghalat chunaav **laal (red)** ho jata hai.
- Aakhir mein **score aur %** milta hai, phir **Naya quiz** ya **Sirf ghalat wale** — kamzor points ki mashq ke liye.

## Qadam 6b — Flashcards GitHub par (share karne ke liye)

**Ek baar ka setup** (is course ke liye ho chuka — repo `krmaryum/Daura-e-Funoon`):

1. GitHub par **public** repository banayein.
2. `Quizzes` folder banayein aur har subject ka alag folder: `Sarf`, `Nahaw`, `Wirasat`, har ek mein apni `README.md`.
3. **Settings → Pages →** Source: *Deploy from a branch*, Branch: `main` / root. Site ban jati hai: `https://<username>.github.io/<repo>/`.
4. **Settings → Actions → General → Workflow permissions →** *Read and write*. Is se auto-update script README ki table khud update karta hai.

**Har roz (2 minute)**

1. Naye flashcard ko us ke subject folder mein standard naam se rakhein, maslan `Quizzes/Sarf/Sarf-Day04-Flashcards.html`.
2. Repo folder mein terminal (Git Bash / PowerShell) kholein aur chalayein:

```bash
git pull
git add -A
git commit -m "Add Sarf Day 04 flashcards"
git push
```

3. Taqreeban 1 minute intezar karein. GitHub ka **Action** naya din README table mein khud daal deta hai aur link live ho jata hai:
   `https://krmaryum.github.io/Daura-e-Funoon/Quizzes/Sarf/`

> Hamesha pehle `git pull` karein — auto-update script bhi repo mein commit karta hai, is liye pull karne se "rejected" error nahi aata.

## Qadam 7 — Share karein

- WhatsApp par **subject ka link** bhejein — har naya din wahan khud aa jata hai, is liye saathiyon ko link sirf ek baar chahiye.
- Ya **smart PDF** share karein (ek safha, Sarf, Nahw aur Siraji ke teen clickable cards QR codes ke saath).

| Subject | Link |
|---|---|
| Sarf (صرف) | <https://krmaryum.github.io/Daura-e-Funoon/Quizzes/Sarf/> |
| Nahw (نحو) | <https://krmaryum.github.io/Daura-e-Funoon/Quizzes/Nahaw/> |
| Siraji / Wirasat (سراجی) | <https://krmaryum.github.io/Daura-e-Funoon/Quizzes/Wirasat/> |

## Mashwaray aur aam masail

| Masla | Hal |
|---|---|
| .txt mein Urdu ???? dikhti hai | Notepad mein dobara **Encoding: UTF-8** ke saath save karein |
| Claude ke notes chhote lag rahe hain | Likhein: "Please don't shorten — write the full lecture in the teacher's words" |
| Arabi lafz ghalat hai | Claude ko sahi lafz batayein; woh notes, flashcards aur corrections table update kar dega |
| YouTube link bhool gaye | Baad mein bhejein: "Add this link to Day-03" |
| `git push` rejected | Pehle `git pull`, phir dobara push |
| Naya page 404 dikhata hai | 1–2 minute intezar karke refresh karein |
| Repo mein videos nahi chahiye | `.gitignore` file mein `*.mp4` likh dein |

---

*JazakAllah khair — Allah ise har parhne wale ke liye nafa-bakhsh banaye.*
