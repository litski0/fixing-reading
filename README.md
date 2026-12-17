# Fixing Reading

A minimalist, distraction-free web app designed to break **first-letter guessing** and **context guessing** in beginning readers by teaching **left-to-right phonetic decoding**.

Zero frameworks, zero build step, zero external CDNs — pure HTML5, CSS3, and ES6 JavaScript (`index.html`, `style.css`, `app.js`). Designed **mobile-first** for parent–child tablet/phone sessions, with full **laptop keyboard support**.

---

## What Problem Does It Solve?

Many beginning readers develop a habit of **partial-cue guessing**—looking only at the first letter and overall shape (reading *what* as *where*, *this* as *that*, *was* as *saw*) or relying on pictures and sentence context instead of reading all the sounds in a word.

**Fixing Reading** stops guessing across three focused modes:

1. **Step-by-Step (Slider Reveal Mode)**
   - Hides the word and reveals one grapheme/sound chunk at a time from left to right (`wh` → `a` → `t`).
   - **Hint End (`H`)** highlights middle/ending chunks to pull eyes away from the first letter.
   - **Hide Again (`R`)** resets the word mask to start over.

2. **Quick Words (Minimal Pair Drill Mode)**
   - Drills confusable minimal pairs (*what/where/when*, *cap/cape*, *cat/cap/cab*, *bad/dad/dog*) in randomized order with no back-to-back repeats.

3. **Story Time (Decodable Story Mode)**
   - **Anti-Context Spotlight:** Upcoming words remain completely hidden until the active word is cleared.
   - **Break Word (`C`):** Masks any word in place and steps through its phonetic chunks left to right without leaving the story.
   - **Delayed Payoff:** Story rewards appear only after the final word on each page is cleared.

---

## Parent-Friendly Features

- **Adaptive Error Queue:** Words marked **Guessed (`2` / `↓`)** automatically return 2–3 cards later and are saved to `localStorage` for **Practice Missed Words Only**.
- **Hindi & English Parent Guide (`?`):** Includes plain-language instructions and built-in **हिंदी / English** audio explanations (`🔊`).
- **Voice Navigation (`🎙️`):** Optional Hindi/English voice commands (*"अगला / Next"*, *"सही / Good"*, *"गलत / Miss"*, *"तोड़ो / Break"*, *"हिंट / Hint"*, *"फिर से / Reset"*) on supported browsers over `https://` or `http://localhost`.
- **Easy Library Expansion:**
  - Paste comma-separated words in **Settings → Add Your Own Words** and click **Auto-Split** (or write hyphenated chunks like `wh-e-re`).
  - Write simple stories and click **Auto-Mark Phonics** (or use `[b-i-g]` bracket syntax).
  - Export/Import full `.json` word and story packs in **Settings → Expand / Backup Library (JSON)**.

---

## Keyboard Shortcuts (Laptop / Desktop)

| Key | Action |
| --- | --- |
| `Space` / `→` | Reveal next sound or advance |
| `1` / `↑` | Mark **Read Well** |
| `2` / `↓` | Mark **Guessed / Missed** |
| `H` | Highlight ending sounds (Step-by-Step) |
| `R` | Hide word again |
| `C` | Break current word into sounds (Story Time) |

---

## Run Locally & Host for Free (GitHub Pages)

### Run Locally
```bash
python3 -m http.server 8765
```
Then open `http://localhost:8765`.

### Host on GitHub Pages (\$0, Auto-HTTPS)
1. Create a public repository on GitHub (for example, `fixing-reading`).
2. Push this project to `main`:
   ```bash
   git remote add origin https://github.com/<your-username>/fixing-reading.git
   git push -u origin main
   ```
3. In your GitHub repo, go to **Settings → Pages → Build and deployment → Deploy from a branch**, select **`main`** and **`/(root)`**, and click **Save**.
4. Your site will be live at `https://<your-username>.github.io/fixing-reading/`. Every future `git push` updates it automatically.
