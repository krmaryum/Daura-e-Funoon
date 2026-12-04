#!/usr/bin/env python3
"""
Quizzes ke README aur index.md khud banata hai — Urdu aur English dono ke liye.

Kaise kaam karta hai:
- Quizzes/ (Urdu) aur English/Quizzes/ (English) ke andar har folder
  (Sarf, Nahaw, Wirasat, ya koi naya) dekhta hai.
- Us folder ki har  *-DayNN-*.html  file ko din ke hisaab se table mein daalta hai.
- Topic file ke andar  <meta name="topic" content="...">  se leta hai
  (na ho to file ka <title>).
- Har folder ka README.md aur index.md dobara likhta hai.
- Main README.md mein  <!-- QUIZZES:START --> ... <!-- QUIZZES:END -->  aur
  English/README.md mein wahi block, plus  <!-- NOTES:START --> ... <!-- NOTES:END -->
  (English notes ke PDF links) update karta hai.
"""
import os, re, html

USER, REPO = "krmaryum", "Daura-e-Funoon"
PAGES = f"https://{USER}.github.io/{REPO}"
BLOB = f"https://github.com/{USER}/{REPO}/blob/main"
TREE = f"https://github.com/{USER}/{REPO}/tree/main"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORDER = ["Sarf", "Nahaw", "Wirasat"]

INTRO_UR = {
    "Wirasat": ("استاذِ سراجی", "مولانا محمد زہیر روحانی بازی حفظہ اللہ"),
    "Sarf": ("استاذِ صرف", "مولانا محمد زہیر روحانی بازی حفظہ اللہ"),
    "Nahaw": ("استاذِ نحو", "مولانا محمد یعقوب حفظہ اللہ"),
}
INTRO_EN = {
    "Wirasat": ("Teacher (Siraji)", "Maulana Muhammad Zuhair Rohani Bazi *hafizahullah*"),
    "Sarf": ("Teacher (Sarf)", "Maulana Muhammad Zuhair Rohani Bazi *hafizahullah*"),
    "Nahaw": ("Teacher (Nahw)", "Maulana Muhammad Ya'qub *hafizahullah*"),
}


def intro_table(lang, name):
    if lang == "ur":
        if name not in INTRO_UR:
            return ""
        t, n = INTRO_UR[name]
        return (f"| تعارف | |\n|---|---|\n| **{t}** | {n} |\n"
                "| **مدرسہ** | جامعہ محمد موسیٰ روحانی بازی |\n"
                "| **WhatsApp** | [‎+92-321-844-1681‎](https://wa.me/923218441681) |\n\n")
    if name not in INTRO_EN:
        return ""
    t, n = INTRO_EN[name]
    return (f"| Introduction | |\n|---|---|\n| **{t}** | {n} |\n"
            "| **Madrasa** | Jamia Muhammad Musa Rohani Bazi |\n"
            "| **WhatsApp** | [+92-321-844-1681](https://wa.me/923218441681) |\n\n")


SETS = [
    {   # Urdu
        "lang": "ur", "qdir": "Quizzes", "readme": "README.md",
        "language": "Urdu + Arabic",
        "titles": {
            "Sarf":    ("Al-Sarf Flashcards",                 "Al-Sarf (علم الصرف)"),
            "Nahaw":   ("Al-Nahw (Nahw Mir) Flashcards",      "Al-Nahw — Nahw Mir (علم النحو)"),
            "Wirasat": ("Ilm-ul-Mirath (Siraji) Flashcards",  "Ilm-ul-Mirath — Siraji (علم میراث)"),
        },
        "table_head": "| Mazmoon | Din | Open online | Folder |",
        "back": f"[← Daura-e-Funoon index](https://github.com/{USER}/{REPO})",
    },
    {   # English
        "lang": "en", "qdir": "English/Quizzes", "readme": "English/README.md",
        "language": "English + Arabic",
        "titles": {
            "Sarf":    ("Al-Sarf Flashcards — English",                "Al-Sarf (Arabic Morphology)"),
            "Nahaw":   ("Al-Nahw (Nahw Mir) Flashcards — English",     "Al-Nahw — Nahw Mir (Arabic Syntax)"),
            "Wirasat": ("Ilm-ul-Mirath (Siraji) Flashcards — English", "Ilm-ul-Mirath — Siraji (Islamic Inheritance)"),
        },
        "table_head": "| Subject | Days | Open online | Folder |",
        "back": f"[← English edition index]({TREE}/English) · [← Daura-e-Funoon index](https://github.com/{USER}/{REPO})",
    },
]

DAY_RE = re.compile(r"Day[-_]?(\d+)(.*?)\.html$", re.I)


def topic_of(path):
    try:
        text = open(path, encoding="utf-8", errors="ignore").read(20000)
    except OSError:
        return ""
    m = re.search(r'<meta\s+name=["\']topic["\']\s+content=["\']([^"\']+)', text, re.I)
    if not m:
        m = re.search(r"<title>(.*?)</title>", text, re.I | re.S)
    return html.unescape(m.group(1).strip()) if m else ""


def day_label(num, extra):
    label = f"Day {int(num):02d}"
    extra = re.sub(r"[-_]?(EN[-_])?Flashcards", "", extra, flags=re.I).strip("-_ ")
    if extra and extra.upper() != "EN":
        label += " " + extra.replace("-", " ").replace("_", " ")
    return label


def build_folder(S, name):
    qrel = S["qdir"]
    folder = os.path.join(ROOT, qrel, name)
    files = []
    for f in os.listdir(folder):
        if not f.lower().endswith(".html") or " " in f:
            continue
        m = DAY_RE.search(f)
        files.append(((int(m.group(1)) if m else 999, f), f, m))
    files.sort()

    title = S["titles"].get(name, (f"{name} Flashcards", name))[0]
    url = f"{PAGES}/{qrel}/{name}/"
    rows = []
    for _, f, m in files:
        label = day_label(m.group(1), m.group(2)) if m else f[:-5]
        topic = topic_of(os.path.join(folder, f)).replace("|", "/")
        rows.append(f"| {label} | {topic} | {S['language']} | "
                    f"[▶️ Open quiz]({url}{f}) | [View file]({BLOB}/{qrel}/{name}/{f}) |")
    nums = [k[0] for k, _, _ in files if k[0] != 999]
    next_day = max(nums, default=0) + 1
    prefix = files[0][1].split("-Day")[0] if files else name
    suffix = "-EN-Flashcards.html" if S["lang"] == "en" else "-Flashcards.html"
    example = f"{prefix}-Day{next_day:02d}{suffix}"

    roman = "" if S["lang"] == "en" else f"""
## Roman Urdu

**Open quiz** par click karein, quiz seedha browser mein khul jayega (download ki zaroorat nahin). Yeh GitHub Pages ki wajah se chalta hai. **View file** GitHub par sirf code dikhata hai; offline istemal ke liye **Download raw file** dabayein aur browser mein kholein.
"""
    roman_add = "" if S["lang"] == "en" else f"""
### Naya quiz kaise daalein

1. `.html` file is folder mein rakhein; naam mein **space na ho**, maslan `{example}`.
2. `git add -A` → `git commit -m "..."` → `git push`. Table aur online page **khud** update ho jayenge.
"""
    readme = f"""# {title}

{intro_table(S['lang'], name)}Click **Open quiz** to use it in your browser (no download needed). It works on phone and computer.

**Online page for this list:** {url}

| Day | Quiz | Language | Open online | File |
|---|---|---|---|---|
{chr(10).join(rows)}

## How it works

- **Open quiz** uses **GitHub Pages**, which turns this repo into a small website, so the quiz really runs.
- **View file** opens the file on GitHub. GitHub only shows the code there, it doesn't run it. To use it offline, click **Download raw file** and open it in your browser.
{roman}
## Adding a new quiz

1. Put the `.html` file in this folder. Use a name **without spaces**, e.g. `{example}`.
2. Commit and push. This table and the online page update **automatically** in about a minute.
{roman_add}
---

{S['back']}
"""
    open(os.path.join(folder, "README.md"), "w", encoding="utf-8").write(readme)
    open(os.path.join(folder, "index.md"), "w", encoding="utf-8").write(
        "---\nlayout: default\n---\n\n{% include_relative README.md %}\n")
    if len(set(nums)) > 1:
        return f"Day {min(nums):02d} – {max(nums):02d}"
    return f"Day {nums[0]:02d}" if nums else "—"


def replace_block(path, tag, lines):
    if not os.path.exists(path):
        return
    text = open(path, encoding="utf-8").read()
    block = f"<!-- {tag}:START -->\n" + "\n".join(lines) + f"\n<!-- {tag}:END -->"
    text = re.sub(rf"<!-- {tag}:START -->.*?<!-- {tag}:END -->", lambda _: block, text, flags=re.S)
    open(path, "w", encoding="utf-8").write(text)


# English notes: subject -> folder under English/
NOTE_DIRS = [
    ("Al-Sarf", "English/Arabic-Grammar/Sarf"),
    ("Al-Nahw — Nahw Mir", "English/Arabic-Grammar/Nahaw"),
    ("Ilm-ul-Mirath — Siraji", "English/Wirasat"),
]


def notes_table():
    by_day = {}
    for subj, rel in NOTE_DIRS:
        base = os.path.join(ROOT, rel)
        if not os.path.isdir(base):
            continue
        for d in sorted(os.listdir(base)):
            m = re.match(r"day-(\d+)", d)
            p = os.path.join(base, d)
            if not m or not os.path.isdir(p):
                continue
            pdfs = sorted(f for f in os.listdir(p) if f.endswith("-EN.pdf"))
            if pdfs:
                by_day.setdefault(int(m.group(1)), {})[subj] = (f"{rel}/{d}", pdfs[0])
    subjects = [s for s, _ in NOTE_DIRS]
    lines = ["| Day | " + " | ".join(subjects) + " |", "|---|" + "---|" * len(subjects)]
    for day in sorted(by_day):
        cells = []
        for s in subjects:
            if s in by_day[day]:
                folder, pdf = by_day[day][s]
                cells.append(f"[📄 Notes]({BLOB}/{folder}/{pdf}) · [📁 Folder]({TREE}/{folder})")
            else:
                cells.append("—")
        lines.append(f"| Day {day:02d} | " + " | ".join(cells) + " |")
    return lines


def main():
    for S in SETS:
        qdir = os.path.join(ROOT, S["qdir"])
        if not os.path.isdir(qdir):
            continue
        names = [d for d in os.listdir(qdir)
                 if os.path.isdir(os.path.join(qdir, d)) and not d.startswith(".")]
        names.sort(key=lambda n: (ORDER.index(n) if n in ORDER else 99, n))
        table = [S["table_head"], "|---|---|---|---|"]
        for n in names:
            span = build_folder(S, n)
            label = S["titles"].get(n, (None, n))[1]
            link = f"{S['qdir']}/{n}"
            rel = link[len("English/"):] if S["lang"] == "en" else link
            table.append(f"| {label} | {span} | [▶️ Open list]({PAGES}/{link}/) | [{link}]({rel}) |")
        replace_block(os.path.join(ROOT, S["readme"]), "QUIZZES", table)
        print("Updated", S["qdir"], ":", ", ".join(names))
    en = os.path.join(ROOT, "English", "README.md")
    replace_block(en, "NOTES", notes_table())
    idx = os.path.join(ROOT, "English", "index.md")
    if os.path.exists(en) and not os.path.exists(idx):
        open(idx, "w", encoding="utf-8").write(
            "---\nlayout: default\n---\n\n{% include_relative README.md %}\n")


if __name__ == "__main__":
    main()
