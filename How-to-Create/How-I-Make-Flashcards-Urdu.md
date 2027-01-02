---
title: "میں لیکچر نوٹس اور فلیش کارڈز کیسے بناتا ہوں"
subtitle: "ریکارڈ شدہ لیکچر سے لے کر شیئر ہونے والے فلیش کارڈز اور کوئز تک — قدم بہ قدم رہنمائی"
---

**تیار کردہ:** مولانا محمد خالد خان · دورۂ فنون\
**آن لائن فلیش کارڈز:** <https://krmaryum.github.io/Daura-e-Funoon/>

> ⚠️ یہ رہنمائی اور اس میں بیان کردہ فائلیں AI (Claude) کی مدد سے تیار کی گئی ہیں۔ ان میں غلطی ہو سکتی ہے — ہمیشہ کتاب اور استاد صاحب کی ریکارڈنگ سے تصدیق کر لیں۔

## یہ کیا ہے؟

ہر روز کلاس کے بعد میں استاد صاحب کے لیکچر سے تین چیزیں بناتا ہوں:

1. **مکمل لیکچر نوٹس** — پورا لیکچر، کچھ بھی مختصر نہیں کیا، جدولوں، نقشے اور خلاصے کے ساتھ منظم۔
2. **فلیش کارڈز اور کوئز** — ایک HTML فائل جو ڈبل کلک سے کھلتی ہے؛ کارڈ پلٹ کر دہرائی کریں، یا *کوئز* موڈ میں کثیر الانتخابی (MCQ) سوال حل کریں اور نمبر دیکھیں۔
3. **عوامی لنک** — فلیش کارڈز GitHub Pages پر ہیں، اس لیے کوئی بھی اپنے فون پر پڑھ سکتا ہے۔

ہر لیکچر پر میری اپنی محنت تقریباً دس منٹ ہوتی ہے۔ نیچے دیے گئے قدموں پر چل کر کوئی بھی یہی کر سکتا ہے۔

## پورا طریقہ ایک نظر میں

![لیکچر سے فلیش کارڈ تک — پورا طریقہ](flowchart-ur.png)

## کیا چاہیے (صرف ایک بار)

| چیز | کس لیے | قیمت |
|---|---|---|
| فون میں **Whisper** ٹرانسکرپشن ایپ | بولے گئے اردو لیکچر کو تحریر میں بدلنے کے لیے | مفت |
| کمپیوٹر میں **نوٹ پیڈ (Notepad)** | متن کو ‎`.txt` فائل میں محفوظ کرنے کے لیے | پہلے سے موجود |
| **Claude** اکاؤنٹ (claude.ai) | نوٹس لکھتا ہے اور فلیش کارڈز بناتا ہے | مفت / پیڈ پلان |
| **GitHub** اکاؤنٹ اور **Git** | صرف اگر دوسروں کے لیے عوامی لنک چاہیے | مفت |
| ہر مضمون کا فولڈر (مثلاً OneDrive پر) | ہر دن کی فائلیں ترتیب سے رکھنے کے لیے | — |

## قدم ۱ — Whisper سے لیکچر کا ٹرانسکرپٹ

- فون پر Whisper ایپ کھولیں، زبان **اردو** منتخب کریں۔
- کلاس میں براہِ راست ریکارڈ کریں، یا بعد میں ریکارڈنگ / آڈیو ایپ کو دیں۔
- ٹرانسکرپٹ مکمل ہونے کا انتظار کریں۔ عربی الفاظ کی غلطیوں کی فکر نہ کریں — Claude قدم ۵ میں غلط سنے گئے الفاظ درست کر دیتا ہے۔

## قدم ۲ — نوٹ پیڈ میں کاپی کر کے محفوظ کریں

- Whisper ایپ میں سارا متن **سلیکٹ آل** کر کے **کاپی** کریں (ضرورت ہو تو واٹس ایپ / ای میل / OneDrive سے کمپیوٹر پر بھیجیں)۔
- **نوٹ پیڈ** کھولیں، پیسٹ کریں، پھر **File ← Save As**۔
- واضح نام رکھیں، مثلاً ‎`Sarf-Day04.txt`، اور **Encoding: UTF-8** منتخب کریں تاکہ اردو حروف درست رہیں۔

## قدم ۳ — فائل Claude کو دیں

- <https://claude.ai> کھولیں اور چیٹ شروع کریں (پورے کورس کے لیے **وہی ایک چیٹ** استعمال کریں — Claude آپ کا انداز یاد رکھتا ہے)۔
- 📎 اٹیچ بٹن سے ‎`.txt` فائل لگائیں۔
- اسی پیغام میں چاہیں تو استاد صاحب کا دیا ہوا **مشق کا صفحہ** (PDF / تصویر) اور لیکچر کا **یوٹیوب لنک** بھی دے دیں۔

## قدم ۴ — ماسٹر پرامپٹ (صرف پہلی بار)

بالکل پہلی بار فائل کے ساتھ یہ پرامپٹ پیسٹ کریں۔ اس سے Claude کو معلوم ہوتا ہے کہ کیا بنانا ہے۔ آپ اسے ویسا ہی کاپی کر سکتے ہیں (نام اپنا لکھ لیں)۔ پرامپٹ انگریزی میں ہے کیونکہ اس طرح Claude ہر ہدایت بالکل ٹھیک سمجھتا ہے:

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

**دوسرے لیکچر سے آگے** پرامپٹ دوبارہ دینے کی ضرورت نہیں۔ بس فائل لگائیں اور مختصر لکھیں، مثلاً:

> This is Day-04 Sarf. YouTube: https://youtu.be/…

## قدم ۵ — Claude کیا واپس دیتا ہے

ہر لیکچر کے لیے Claude ایک فولڈر (اور اس کی زِپ) دیتا ہے:

| فائل | کیا ہے | میں کیسے استعمال کرتا ہوں |
|---|---|---|
| ‎`…-Mukammal.pdf / .docx / .md` | پورے لیکچر کے منظم نوٹس | پڑھنا / پرنٹ / ورڈ میں ترمیم |
| ‎`…-Naqsha.png` | پورے سبق کا نقشہ | کلاس سے پہلے جلدی دہرائی |
| ‎`…-Flashcards.html` | فلیش کارڈز + کوئز، بغیر انٹرنیٹ چلتی ہے | ڈبل کلک کر کے پڑھنا |
| ‎`…-Flashcards.pdf` | پرنٹ ہونے والے کارڈ | پرنٹ کر کے کاٹ لیں، یا فون پر |
| ‎`…-Anki.txt` | Anki ایپ کی امپورٹ فائل | فون پر وقفے وقفے سے دہرائی |
| ‎`Day-04.zip` | اوپر والی سب فائلیں ایک زِپ میں | ایک بار ڈاؤن لوڈ، مضمون کے فولڈر میں ان زِپ |

## قدم ۶ (الف) — محفوظ کریں اور پڑھیں

- زِپ کو مضمون کے فولڈر میں ان زِپ کریں، مثلاً ‎`Daura-e-Funoon\Sarf\Day-04\`۔
- ‎`…-Flashcards.html` پر **ڈبل کلک** کریں — براؤزر میں کھل جائے گی، انٹرنیٹ کی ضرورت نہیں۔

**فلیش کارڈ موڈ 🗂️**

- کارڈ پر ٹیپ کریں (یا **Space** دبائیں) تو جواب پلٹ جاتا ہے۔
- **✓ یاد ہے** / **✗ دوبارہ** — ہر کارڈ نشان زد کریں؛ کاؤنٹر حساب رکھتا ہے۔
- **ترتیب بدلیں**، **صرف «دوبارہ» والے**، **شروع سے**، اور **سب کارڈ فہرست میں** جلدی پڑھنے کے لیے۔

**کوئز موڈ 📝 (MCQ)**

- اوپر **📝 کوئز (MCQ)** پر ٹیپ کریں۔
- ہر سوال کے **چار جواب**: صحیح جواب **سبز**، غلط انتخاب **سرخ** ہو جاتا ہے۔
- آخر میں **نمبر اور فیصد** ملتا ہے، پھر **نیا کوئز** یا **صرف غلط والے** — کمزور نکات کی مشق کے لیے۔

## قدم ۶ (ب) — فلیش کارڈز GitHub پر (شیئر کرنے کے لیے)

**ایک بار کا سیٹ اپ** (اس کورس کے لیے ہو چکا — ریپو ‎`krmaryum/Daura-e-Funoon`):

1. GitHub پر **پبلک** ریپوزیٹری بنائیں۔
2. ‎`Quizzes` فولڈر بنائیں اور ہر مضمون کا الگ فولڈر: ‎`Sarf`، ‎`Nahaw`، ‎`Wirasat` — ہر ایک میں اپنی ‎`README.md`۔
3. **Settings ← Pages ←** Source: *Deploy from a branch*، Branch: ‎`main` / root۔ ویب سائٹ بن جاتی ہے: ‎`https://<username>.github.io/<repo>/`
4. **Settings ← Actions ← General ← Workflow permissions ←** *Read and write*۔ اس سے خودکار اسکرپٹ README کی جدول خود اپڈیٹ کرتا ہے۔

**ہر روز (دو منٹ)**

1. نئے فلیش کارڈ کو اس کے مضمون کے فولڈر میں معیاری نام سے رکھیں، مثلاً ‎`Quizzes/Sarf/Sarf-Day04-Flashcards.html`۔
2. ریپو فولڈر میں ٹرمینل (Git Bash / PowerShell) کھولیں اور یہ چلائیں:

```bash
git pull
git add -A
git commit -m "Add Sarf Day 04 flashcards"
git push
```

3. تقریباً ایک منٹ انتظار کریں۔ GitHub کا **Action** نیا دن README کی جدول میں خود ڈال دیتا ہے اور لنک فعال ہو جاتا ہے:
   <https://krmaryum.github.io/Daura-e-Funoon/Quizzes/Sarf/>

> ہمیشہ پہلے ‎`git pull` کریں — خودکار اسکرپٹ بھی ریپو میں کمٹ کرتا ہے، اس لیے پُل کرنے سے "rejected" کی خرابی نہیں آتی۔

## قدم ۷ — شیئر کریں

- واٹس ایپ پر **مضمون کا لنک** بھیجیں — ہر نیا دن وہاں خود آ جاتا ہے، اس لیے ساتھیوں کو لنک صرف ایک بار چاہیے۔
- یا **سمارٹ PDF** شیئر کریں (ایک صفحہ، صرف، نحو اور سراجی کے تین کلک ہونے والے کارڈ، QR کوڈ کے ساتھ)۔

| مضمون | لنک |
|---|---|
| صرف | <https://krmaryum.github.io/Daura-e-Funoon/Quizzes/Sarf/> |
| نحو | <https://krmaryum.github.io/Daura-e-Funoon/Quizzes/Nahaw/> |
| سراجی / وراثت | <https://krmaryum.github.io/Daura-e-Funoon/Quizzes/Wirasat/> |

## مشورے اور عام مسائل

| مسئلہ | حل |
|---|---|
| ‎.txt میں اردو ???? دکھتی ہے | نوٹ پیڈ میں دوبارہ **Encoding: UTF-8** کے ساتھ محفوظ کریں |
| Claude کے نوٹس مختصر لگ رہے ہیں | لکھیں: "Please don't shorten — write the full lecture in the teacher's words" |
| عربی لفظ غلط ہے | Claude کو صحیح لفظ بتائیں؛ وہ نوٹس، فلیش کارڈز اور تصحیح کی جدول اپڈیٹ کر دے گا |
| یوٹیوب لنک بھول گئے | بعد میں بھیجیں: "Add this link to Day-03" |
| ‎`git push` رد ہو گیا | پہلے ‎`git pull`، پھر دوبارہ push |
| نیا صفحہ 404 دکھاتا ہے | ایک دو منٹ انتظار کر کے ریفریش کریں |
| ریپو میں ویڈیوز نہیں چاہییں | ‎`.gitignore` فائل میں ‎`*.mp4` لکھ دیں |

---

*جزاک اللہ خیر — اللہ تعالیٰ اسے ہر پڑھنے والے کے لیے نفع بخش بنائے۔*
