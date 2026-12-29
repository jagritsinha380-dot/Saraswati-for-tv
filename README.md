# Saraswati for TV — Update v25

## What's Fixed
1. **Doubt Session Fixed (`doubt-solver.js` + `api-config.js`)**
   - Cloudflare Worker `/ai` proxy ke saath multi-schema JSON parser + timeout fix.
   - Smart Offline Doubt Solver backup (offline/network error par bhi Physics/Chemistry/Maths/Biology doubts ka instant step-by-step jawab).
   - Broken LaTeX (`$5.43\text{ cm}$`) cleaner + Fire TV Voice Input (`🎤 Speak`) button.

2. **Subject-Only View & Smooth Animation (`app.js` + `styles.css`)**
   - Ab **Physics** kholne par side mein Chemistry ka koi clutter nahi dikhta — **sirf Physics** ka clean full-width header aur neeche **line-by-line saare chapters** smooth staggered animation ke saath aate hain.

3. **Full Syllabus Exam Engine + Official Patterns for Classes 6–12 (`exam-patterns.js` + `exam-questions.js`)**
   - Ab sirf 2 question nahi — har exam mein **13 se 34+ questions** (MCQs + Very Short + Short + Long/Derivation) poore syllabus se aate hain.
   - **Classes 6–12** ke sabhi 5 Exam Types included:
     - Unit Test (Periodic Assessment)
     - Half-Yearly (अर्धवार्षिक)
     - Pre-Board (प्री-बोर्ड)
     - Annual Exam (वार्षिक)
     - Board Exam (UPMSP / CBSE Blueprint)
   - Official Section A–E Blueprint card, Timer, Question Palette, Auto-grading for MCQs, Self-score + Model Answer for Descriptive, aur Grade Report Card.

## Deploy to GitHub Pages
1. Is ZIP ko extract karein.
2. Saari files (`index.html`, `styles.css`, `app.js`, `api-config.js`, `syllabus-data.js`, `exam-patterns.js`, `exam-questions.js`, `doubt-solver.js`) apne GitHub repo `jagritsinha380-dot/Saraswati-for-tv` mein upload/commit karein.
3. GitHub Pages automatically live ho jayega (`https://jagritsinha380-dot.github.io/Saraswati-for-tv/`).
