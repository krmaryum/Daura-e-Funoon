---
title: "How I Make My Lecture Notes & Flashcards"
subtitle: "From a recorded lecture to shareable flashcards and quizzes — a step-by-step guide"
---

**Prepared by:** مولانا محمد خالد خان (Maulana Muhammad Khalid Khan) · Daura-e-Funoon\
**Live flashcards:** <https://krmaryum.github.io/Daura-e-Funoon/>

> ⚠️ This guide and the files it describes are made with the help of AI (Claude). They may contain errors — always check against the book and the teacher's recording.

## What this is

Every day after class I turn the teacher's lecture into three things:

1. **Complete lecture notes** — the whole lecture, nothing shortened, neatly structured with tables, a diagram (*naqsha*) and a summary (*khulasa*).
2. **Flashcards with a quiz** — one HTML file you open with a double-click; flip cards to revise, or switch to *Quiz* mode for multiple-choice questions with a score.
3. **A public link** — the flashcards are on GitHub Pages, so anyone can study on their phone.

It takes about 10 minutes of my own work per lecture. Anyone can do the same by following the steps below.

## The whole flow at a glance

![From lecture to flashcards — the whole flow](flowchart-en.png)

## What you need (one time)

| Item | Why | Cost |
|---|---|---|
| A phone with the **Whisper** transcription app | Turns the spoken Urdu lecture into text | Free |
| A computer with **Notepad** | To save the text as a `.txt` file | Built in |
| A **Claude** account (claude.ai) | Writes the notes and makes the flashcards | Free / paid plan |
| A **GitHub** account + **Git** installed | Only if you want public links for others | Free |
| A folder per subject (e.g. on OneDrive) | To keep each day's files in order | — |

## Step 1 — Transcribe the lecture with Whisper

- Open the Whisper app on your phone, choose **Urdu** as the language.
- Either record the lecture live in class, or give the app the recording / audio afterwards.
- Wait until the transcript is finished. Don't worry about mistakes in Arabic words — Claude will fix misheard words in Step 5.

## Step 2 — Copy into Notepad and save

- In the Whisper app, **select all** text and **copy** it (send it to your computer by WhatsApp / email / OneDrive if needed).
- Open **Notepad**, paste, then **File → Save As**.
- Name it clearly, for example `Sarf-Day04.txt`, and set **Encoding: UTF-8** so the Urdu letters are kept.

## Step 3 — Give the file to Claude

- Open <https://claude.ai> and start a chat (keep using the **same chat** for the whole course — Claude then remembers your pattern).
- Click the 📎 attach button and add the `.txt` file.
- Optional extras in the same message: the **exercise page** (PDF/photo) the teacher gave, and the **YouTube link** of the lecture.

## Step 4 — The master prompt (first time only)

The very first time, paste this prompt together with the file. It tells Claude exactly what to make. You can copy it as it is (change the name to your own):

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

**From the second lecture onwards** you don't need the prompt again. Just attach the file and write something short, like:

> This is Day-04 Sarf. YouTube: https://youtu.be/…

## Step 5 — What Claude gives back

For every lecture Claude returns one folder (and a zip of it):

| File | What it is | How I use it |
|---|---|---|
| `…-Mukammal.pdf` / `.docx` / `.md` | The full lecture notes, polished and structured | Read / print / edit in Word |
| `…-Naqsha.png` | Diagram of the whole lesson | Quick revision before class |
| `…-Flashcards.html` | Flashcards + Quiz, works offline | Double-click to study |
| `…-Flashcards.pdf` | Printable cards | Print and cut, or read on phone |
| `…-Anki.txt` | Import file for the Anki app | Spaced-repetition on phone |
| `Day-04.zip` | Everything above in one zip | Download once, unzip into the subject folder |

## Step 6a — Save and study

- Unzip into your subject folder, e.g. `Daura-e-Funoon\Sarf\Day-04\`.
- **Double-click** the `…-Flashcards.html` file — it opens in your browser, no internet needed.

**Flashcard mode 🗂️**

- Tap the card (or press **Space**) to see the answer.
- **✓ I know it** / **✗ Again** — mark each card; the counter keeps score.
- **Shuffle**, **Only "again" cards**, **Start over**, and **All cards as a list** for quick reading.

**Quiz mode 📝 (MCQ)**

- Tap **📝 Quiz (MCQ)** at the top.
- Each question has **4 options**: the right answer turns **green**, a wrong pick turns **red**.
- At the end you get your **score and %**, then **New quiz** or **Only the wrong ones** to practise your weak points.

## Step 6b — Put the flashcards on GitHub (for sharing)

**One-time setup** (already done for this course — repo `krmaryum/Daura-e-Funoon`):

1. Create a **public** repository on GitHub.
2. Add a `Quizzes` folder with one folder per subject: `Sarf`, `Nahaw`, `Wirasat`, each with its own `README.md`.
3. **Settings → Pages →** Source: *Deploy from a branch*, Branch: `main` / root. Your site becomes `https://<username>.github.io/<repo>/`.
4. **Settings → Actions → General → Workflow permissions →** *Read and write*. This lets the auto-update script refresh the README tables by itself.

**Every day (2 minutes)**

1. Copy the new flashcard file into its subject folder, with the standard name, e.g. `Quizzes/Sarf/Sarf-Day04-Flashcards.html`.
2. Open a terminal (Git Bash / PowerShell) in the repo folder and run:

```bash
git pull
git add -A
git commit -m "Add Sarf Day 04 flashcards"
git push
```

3. Wait about 1 minute. GitHub's **Action** adds the new day to the README table automatically, and the link goes live:
   `https://krmaryum.github.io/Daura-e-Funoon/Quizzes/Sarf/`

> Always run `git pull` first — the auto-update script also commits to the repo, so pulling avoids "rejected" errors.

## Step 7 — Share

- Send the **subject link** on WhatsApp — every new day appears there automatically, so classmates only need the link once.
- Or share the **smart PDF** (one page, three clickable cards with QR codes for Sarf, Nahw and Siraji).

| Subject | Link |
|---|---|
| Sarf (صرف) | <https://krmaryum.github.io/Daura-e-Funoon/Quizzes/Sarf/> |
| Nahw (نحو) | <https://krmaryum.github.io/Daura-e-Funoon/Quizzes/Nahaw/> |
| Siraji / Wirasat (سراجی) | <https://krmaryum.github.io/Daura-e-Funoon/Quizzes/Wirasat/> |

## Tips and common problems

| Problem | Fix |
|---|---|
| Urdu shows as ???? in the .txt | Save again in Notepad with **Encoding: UTF-8** |
| Claude's notes look shortened | Reply: "Please don't shorten — write the full lecture in the teacher's words" |
| Wrong Arabic word | Tell Claude the correct word; it updates the notes, flashcards and corrections table |
| Forgot the YouTube link | Send it later: "Add this link to Day-03" |
| `git push` rejected | Run `git pull` first, then push again |
| New page shows 404 | Wait 1–2 minutes and refresh (Pages takes a moment to publish) |
| Don't want videos in the repo | Add `*.mp4` to the `.gitignore` file |

---

*JazakAllah khair — may Allah make this beneficial for everyone who studies with it.*
