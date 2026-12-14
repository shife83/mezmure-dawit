# መዝሙረ ዳዊት (Mezmure Dawit)

A lightweight Progressive Web App (PWA) for playing **Ge'ez (ግእዝ) Mezmure Dawit** daily readings and setting scheduled prayer alarms (**የጸሎት ሰዓት ማንቂያ**).

## Structure

```text
mezmure-dawit/
├── index.html
├── manifest.json
├── sw.js
├── README.md
├── .gitignore
└── audio/
    ├── monday.mp3
    ├── tuesday.mp3
    ├── wednesday.mp3
    ├── thursday.mp3
    ├── friday.mp3
    ├── saturday.mp3
    └── sunday.mp3
```

## Run & Push

```bash
python -m http.server 8080
```

Open `http://localhost:8080` to test, or push to GitHub:

```bash
git add .
git commit -m "Update Mezmure Dawit PWA"
git push -u origin main
```

On Android, allow notifications and set **Battery > Unrestricted** so prayer alarms stay reliable.
