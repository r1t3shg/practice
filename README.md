# Kotlin Practice Quiz

A single-page Next.js app with 100 beginner-friendly Kotlin multiple-choice questions.
No auth, no database — everything lives in React state and resets on refresh.

## Quick start (from this folder)

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Setting up from scratch (alternative)

If you'd rather scaffold from a clean Next.js template and copy the source files in:

```bash
# 1. Create the Next.js app
npx create-next-app@latest kotlin-quiz \
  --js --app --tailwind --eslint --src-dir=false --import-alias="@/*"

cd kotlin-quiz

# 2. (Tailwind is already configured by create-next-app when you pass --tailwind.)
#    If you skipped that flag, install Tailwind manually:
# npm install -D tailwindcss postcss autoprefixer
# npx tailwindcss init -p

# 3. Replace / add the files from this project:
#    - app/page.jsx
#    - app/layout.jsx
#    - app/globals.css
#    - data/questions.js
#    - tailwind.config.js   (make sure `content` includes "./data/**/*.{js,jsx}")

# 4. Run the dev server
npm run dev
```

## Folder structure

```
kotlin-practice-quiz/
├── app/
│   ├── layout.jsx        # Root layout + global styles
│   ├── page.jsx          # The entire quiz UI (start / quiz / result)
│   └── globals.css       # Tailwind directives + fade-in animation
├── data/
│   └── questions.js      # All 100 questions + topic list
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
├── jsconfig.json
└── package.json
```

## How it works

- One route only: `app/page.jsx`.
- State is managed entirely with `useState`:
  - `screen` — `"start" | "quiz" | "result"`
  - `currentIndex`, `selectedIndex`, `locked` — current question state
  - `score`, `answers` — running tally + per-topic breakdown
- Picking an answer locks it, colors the chosen option (green if right, red if wrong),
  highlights the correct option in green when you got it wrong, and reveals the explanation
  plus a **Next Question** button.
- After question 100 you see your final score, a friendly message based on tier, a per-topic
  breakdown, and a **Restart Quiz** button.

## Topic coverage

| Range  | Topic         |
| ------ | ------------- |
| 1–15   | Basics        |
| 16–30  | Data Types    |
| 31–40  | Operators     |
| 41–50  | Strings       |
| 51–65  | Control Flow  |
| 66–78  | Functions     |
| 79–88  | Null Safety   |
| 89–100 | Collections   |

Have fun learning Kotlin!
