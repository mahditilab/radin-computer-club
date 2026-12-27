# کلاس کامپیوتر رادین · Radin's Computer Club

A 40-session course in Persian that teaches a 9-year-old computer basics, game-making in Scratch, simple electric circuits, AI, and money.

**Live site:** https://mahditilab.github.io/radin-computer-club/

## The course

- Each session is 30 minutes, twice a week. The child uses the keyboard and mouse; the parent only guides.
- Every session has a page with: a goal, a 30-minute plan, pictures, interactive labs, key words, homework, and a short post to share in the family's Bale group.
- Sessions 9–40 also have:
  - a step-by-step guide with a checkbox for each step
  - an «اگر کار نکرد» (if it doesn't work) troubleshooting list
  - questions for the end of the session

| Part | Sessions |
|---|---|
| مبانی کامپیوتر: computer basics | 1–4 |
| اینترنت: the internet | 5–6 |
| مثل کامپیوتر فکر کن: think like a computer | 7–8 |
| بازی‌سازی با اسکرچ: making games in Scratch | 9–20 |
| برق و مدار: electricity and circuits | 21–26 |
| هوش مصنوعی: artificial intelligence | 27–34 |
| پول و اقتصاد: money and economy | 35–40 |

The labs need no installation and work in any browser. They include mouse practice, training a tiny AI, a lemonade stand, a savings calculator, a circuit simulator, an on-screen Windows keyboard with English and Persian labels, typing practice, sorting games, and a pretend browser and pop-up.

## How it's built

A static site with no frameworks:

- `build.py` holds all the content and generates `index.html` and `session-1.html` … `session-40.html`.
- `style.css` holds the styles. The pages are right-to-left, use the Vazirmatn font, and support dark mode.
- `app.js` holds the interactive labs, in plain JavaScript.

```bash
python3 build.py                 # regenerate the pages
python3 -m http.server 8766      # preview at http://localhost:8766
```

GitHub Pages publishes the `main` branch, so pushing a change is enough to publish it.
