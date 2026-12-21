# Security — Nisf-ul-Ilm

**Jamia Muhammad Musa Ruhani Bazi — Daura-e-Funoon 2026**

## App ki hifazat (19 Dec 2026)
- Yeh app sirf ek static website hai (GitHub Pages, HTTPS). Is ka koi server, database ya login nahi hai.
- Aap ki koi maloomat kahin nahi bheji jati. Zaban aur aakhri masla sirf aap ke apne browser mein (localStorage) rehte hain. «Naya sawal» dabane se masla mit jata hai.
- Har safhe par **Content-Security-Policy** lagi hai. Is ki wajah se sirf app ki apni files chalti hain. Bahar ki koi script, font ya form nahi chalta. Sirf YouTube (nocookie) ki video chal sakti hai.
- Link (`?m=…`, `?w=…`) aur browser mein mehfooz maloomat ki har cheez check ki jati hai. Sirf pehchane hue waris aur hadd ke andar tadad qubool hoti hai. Ghalat ya chhed-chhaad wala link kuch nahi bigaar sakta.
- Bahar ke links par `rel="noopener"` laga hai.

## Masla report karein
Agar aap ko app mein koi security ki kamzori nazar aaye, to baraye meharbani public issue mein na likhein. Do mein se koi bhi raasta chunein:
1. **GitHub par chupke se:** [Report a vulnerability](https://github.com/krmaryum/Daura-e-Funoon/security/advisories/new). Yeh report sirf repo ke maalik ko nazar aati hai.
2. **Email:** nisfulilm.app [at] gmail.com

## GitHub repo ki hifazat
- Maalik ke account par 2FA hai, aur site par HTTPS lazmi hai.
- `main` branch ki hifazat chalu hai: na mitaya ja sakta hai, na force push ho sakta hai.
- Secret scanning aur push protection chalu hain, aur private vulnerability reporting bhi.

---
Academic supervision: Maulana Muhammad Zuhair Rohani Bazi (hafizahullah ta’ala) · Prepared by: Muhammad Khalid Khan
