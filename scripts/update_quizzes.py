#!/usr/bin/env python3
"""
Quizzes ke README aur index.md khud banata hai.

Kaise kaam karta hai:
- Quizzes/ ke andar har folder (Sarf, Nahaw, Wirasat, ya koi naya) dekhta hai.
- Us folder ki har  *-DayNN-*.html  file ko din ke hisaab se table mein daalta hai.
- Topic file ke andar  <meta name="topic" content="...">  se leta hai
  (na ho to file ka <title>).
- Har folder ka README.md aur index.md dobara likhta hai.
- Main README.md mein  <!-- QUIZZES:START --> ... <!-- QUIZZES:END -->
  ke beech wali table update karta hai.
"""
import os, re, html

USER, REPO = "krmaryum", "Daura-e-Funoon"
PAGES = f"https://{USER}.github.io/{REPO}"
BLOB = f"https://github.com/{USER}/{REPO}/blob/main"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
QDIR = os.path.join(ROOT, "Quizzes")

# Folder ka naam -> table/heading mein dikhne wala naam
TITLES = {
    "Sarf":    ("Al-Sarf Flashcards",                 "Al-Sarf (علم الصرف)"),
    "Nahaw":   ("Al-Nahw (Nahw Mir) Flashcards",      "Al-Nahw — Nahw Mir (علم النحو)"),
    "Wirasat": ("Ilm-ul-Mirath (Siraji) Flashcards",  "Ilm-ul-Mirath — Siraji (علم میراث)"),
}
ORDER = ["Sarf", "Nahaw", "Wirasat"]

# Har subject ka taaruf (ustaad / madrasa) — README ke shuru mein dikhega
INTRO = {
    "Wirasat": """| تعارف | |
|---|---|
| **استاذِ سراجی** | مولانا محمد زہیر روحانی بازی حفظہ اللہ |
| **مدرسہ** | جامعہ محمد موسیٰ روحانی بازی |
| **WhatsApp** | [‎+92-321-844-1681‎](https://wa.me/923218441681) |
""",
    "Sarf": """| تعارف | |
|---|---|
| **استاذِ صرف** | مولانا محمد زہیر روحانی بازی حفظہ اللہ |
| **مدرسہ** | جامعہ محمد موسیٰ روحانی بازی |
| **WhatsApp** | [‎+92-321-844-1681‎](https://wa.me/923218441681) |
""",
    "Nahaw": """| تعارف | |
|---|---|
| **استاذِ نحو** | مولانا محمد یعقوب حفظہ اللہ |
| **مدرسہ** | جامعہ محمد موسیٰ روحانی بازی |
| **WhatsApp** | [‎+92-321-844-1681‎](https://wa.me/923218441681) |
""",
}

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
    extra = extra.strip("-_ ").replace("-Flashcards", "").replace("Flashcards", "")
    extra = extra.strip("-_ ")
    if extra:
        label += " " + extra.replace("-", " ").replace("_", " ")
    return label


def build_folder(name):
    folder = os.path.join(QDIR, name)
    files = []
    for f in os.listdir(folder):
        if not f.lower().endswith(".html") or " " in f:
            continue
        m = DAY_RE.search(f)
        key = (int(m.group(1)) if m else 999, f)
        files.append((key, f, m))
    files.sort()

    title = TITLES.get(name, (f"{name} Flashcards", name))[0]
    url = f"{PAGES}/Quizzes/{name}/"
    rows = []
    for _, f, m in files:
        label = day_label(m.group(1), m.group(2)) if m else f[:-5]
        topic = topic_of(os.path.join(folder, f)).replace("|", "/")
        rows.append(
            f"| {label} | {topic} | Urdu + Arabic | "
            f"[▶️ Open quiz]({url}{f}) | [View file]({BLOB}/Quizzes/{name}/{f}) |"
        )
    next_day = (max([k[0] for k, _, _ in files if k[0] != 999], default=0) + 1)
    prefix = files[0][1].split("-Day")[0] if files else name

    intro = INTRO.get(name, "")
    intro = intro + "\n" if intro else ""
    readme = f"""# {title}

{intro}Click **Open quiz** to use it in your browser (no download needed). It works on phone and computer.

**Online page for this list:** {url}

| Day | Quiz | Language | Open online | File |
|---|---|---|---|---|
{chr(10).join(rows)}

## How it works

- **Open quiz** uses **GitHub Pages**, which turns this repo into a small website, so the quiz really runs.
- **View file** opens the file on GitHub. GitHub only shows the code there, it doesn't run it. To use it offline, click **Download raw file** and open it in your browser.

## Roman Urdu

**Open quiz** par click karein, quiz seedha browser mein khul jayega (download ki zaroorat nahin). Yeh GitHub Pages ki wajah se chalta hai. **View file** GitHub par sirf code dikhata hai; offline istemal ke liye **Download raw file** dabayein aur browser mein kholein.

## Adding a new quiz

1. Put the `.html` file in this folder. Use a name **without spaces**, e.g. `{prefix}-Day{next_day:02d}-Flashcards.html`.
2. Commit and push. This table and the online page update **automatically** in about a minute.

### Naya quiz kaise daalein

1. `.html` file is folder mein rakhein; naam mein **space na ho**, maslan `{prefix}-Day{next_day:02d}-Flashcards.html`.
2. `git add -A` → `git commit -m "..."` → `git push`. Table aur online page **khud** update ho jayenge.

---

[← Daura-e-Funoon index](https://github.com/{USER}/{REPO})
"""
    open(os.path.join(folder, "README.md"), "w", encoding="utf-8").write(readme)
    open(os.path.join(folder, "index.md"), "w", encoding="utf-8").write(
        "---\nlayout: default\n---\n\n{% include_relative README.md %}\n"
    )
    nums = [k[0] for k, _, _ in files if k[0] != 999]
    span = (f"Day {min(nums):02d} – {max(nums):02d}" if len(set(nums)) > 1
            else (f"Day {nums[0]:02d}" if nums else "—"))
    return span


def main():
    if not os.path.isdir(QDIR):
        return
    names = [d for d in os.listdir(QDIR)
             if os.path.isdir(os.path.join(QDIR, d)) and not d.startswith(".")
             and d != "Quizzes"]
    names.sort(key=lambda n: (ORDER.index(n) if n in ORDER else 99, n))
    table = ["| Mazmoon | Din | Open online | Folder |", "|---|---|---|---|"]
    for n in names:
        span = build_folder(n)
        label = TITLES.get(n, (None, n))[1]
        table.append(f"| {label} | {span} | [▶️ Open list]({PAGES}/Quizzes/{n}/) | [Quizzes/{n}](Quizzes/{n}) |")

    readme = os.path.join(ROOT, "README.md")
    if os.path.exists(readme):
        text = open(readme, encoding="utf-8").read()
        block = "<!-- QUIZZES:START -->\n" + "\n".join(table) + "\n<!-- QUIZZES:END -->"
        text = re.sub(r"<!-- QUIZZES:START -->.*?<!-- QUIZZES:END -->", block, text, flags=re.S)
        open(readme, "w", encoding="utf-8").write(text)
    print("Updated:", ", ".join(names))


if __name__ == "__main__":
    main()
