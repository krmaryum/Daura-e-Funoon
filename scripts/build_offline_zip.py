"""Nisf-ul-Ilm — offline ZIP banane ka script.
Chalayen (repo ke andar se):   python scripts/build_offline_zip.py
Natija: Nisf-ul-Ilm-Offline.zip (repo ke bahar wale folder mein nahi — isi folder mein; .gitignore *.zip ki wajah se GitHub par nahi jata).
App mein tabdeeli ho to yeh script dobara chalayen, taake ZIP bhi naya ho."""
import base64, os, re, zipfile, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, 'App-Nisf-ul-Ilm')
OUT = os.path.join(ROOT, 'Nisf-ul-Ilm-Offline.zip')
TOP = 'Nisf-ul-Ilm-Offline/'
FILES = ['index.html', 'engine/test.html', 'engine/ahwal.html', 'engine/lughat.html', 'engine/lughat-data.js', 'engine/lughat-data-sarf.js', 'engine/lughat-data-nahw.js', 'engine/faq-data.js', 'engine/lughat-tap.js', 'engine/engine.js', 'engine/i18n.js', 'engine/takhti.js',
         'engine/ahwal.js', 'engine/masail-tests.js', 'media/video-poster.jpg', 'media/video/Nisf-ul-Ilm-Video-v2.mp4',
         'LICENSE.md'] + ['media/icon/' + f for f in sorted(os.listdir(os.path.join(APP, 'media/icon')))]
FONTS = ['JameelNooriNastaleeq.woff', 'AlQalamQuranMajeedWeb.woff']

def fix_html(t):
    # file:// par CSP 'self' scripts rok deti hai, aur manifest/service worker ka kaam nahi — offline copy mein hata do
    t = re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?', '', t)
    t = re.sub(r'<link rel="manifest"[^>]*>\n?', '', t)
    return t

START = """<!DOCTYPE html><html lang="ur" dir="rtl"><head><meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=App-Nisf-ul-Ilm/engine/test.html"><title>Nisf-ul-Ilm</title></head>
<body style="font-family:sans-serif;text-align:center;padding:40px">
<p><a href="App-Nisf-ul-Ilm/engine/test.html">نصف العلم — ایپ کھولیں / App kholein</a></p></body></html>
"""
README = """نصف العلم — میراث آسان (آف لائن کاپی)
جامعہ محمد موسیٰ روحانی بازی — دورۂ فنون 2026

Nisf-ul-Ilm — Meeraas Aasan (offline copy)
====================================================
Kaise chalayen (bina internet):
1. Is ZIP ko "Extract All" / "Unzip" karein (seedha ZIP ke andar se na kholein).
2. "Nisf-ul-Ilm-Offline" folder mein "Shuru-Karein.html" par double-click karein.
   Yeh Chrome / Edge / Firefox mein app khol dega.
3. Poora folder saath rakhein — koi file alag na karein.

Phone (Android) par behtar tareeqa: ek baar internet ke saath yeh link kholein aur
"App install karein" / "Add to Home screen" dabayein — phir app bina internet chalegi:
https://krmaryum.github.io/Daura-e-Funoon/App-Nisf-ul-Ilm/engine/test.html

Yeh taleemi jawab hai, fatwa nahi — amal se pehle mufti sahib se tasdeeq karein.
© 2026 Nisf-ul-Ilm — Muhammad Khalid Khan · Raye: nisfulilm.app [at] gmail.com
Tayyar kardah: Maulana Muhammad Khalid Khan · ZIP banayi: {d}
"""

with zipfile.ZipFile(OUT, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in FILES:
        p = os.path.join(APP, f)
        if not os.path.exists(p):
            print('nahi mili (chhod di):', f); continue
        if f.endswith('.html'):
            z.writestr(TOP + 'App-Nisf-ul-Ilm/' + f, fix_html(open(p, encoding='utf-8').read()))
        else:
            z.write(p, TOP + 'App-Nisf-ul-Ilm/' + f)
    data = {}
    for f in FONTS:
        p = os.path.join(ROOT, 'fonts', f); z.write(p, TOP + 'fonts/' + f)
        data[f] = base64.b64encode(open(p, 'rb').read()).decode()
    z.writestr(TOP + 'fonts/fonts-data.js', 'window.NISF_FONTS=' + repr(data).replace("'", '"') + ';\n')
    z.writestr(TOP + 'Shuru-Karein.html', START)
    z.writestr(TOP + 'PARHEIN.txt', README.format(d=datetime.date.today().isoformat()))
print('ban gayi:', OUT, round(os.path.getsize(OUT) / 1e6, 1), 'MB')
