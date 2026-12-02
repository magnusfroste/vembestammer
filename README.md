# Vem bestämmer?

Skolapp i samhällskunskap åk 7–9: var fattas besluten? Kommun, region, riksdag, regering, EU eller domstol.

Statisk app (index.html, styles.css, app.js, data.js). Allt ritas i kod, rösten är förinspelade mp3 (Shipholms röst omni), ingen talsyntes.

Kör lokalt: `cd public && python3 -m http.server 8080`.
Kontroll: `node verify.cjs`.
Röst: `python3 generate.py && python3 mp3.py` (kräver SHIPHOLM_API_KEY).
