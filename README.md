# Kotlin Practice

A LeetCode-style practice app for Kotlin. Write your solution in an in-browser code
editor, hit **Run Tests**, and watch hidden test cases tell you if your function is
correct. Code is compiled and executed on JetBrains' public Kotlin Playground servers.

20 progressively harder problems (Medium → Hard) covering control flow, strings,
collections, loops, and a few classic interview-style puzzles.

No accounts, no database — everything lives in React state and resets on page refresh.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000.

> First-time only: if you didn't run `npm install` after pulling, do that first — this
> version adds the Monaco editor as a dependency.

## How it works

- **Editor**: Monaco (the editor that powers VS Code), loaded client-side via
  `@monaco-editor/react`.
- **Runner**: a thin Next.js Route Handler at `app/api/run/route.js` POSTs the user's
  code to JetBrains' public Kotlin compiler API
  (`https://api.kotlinlang.org/api/<version>/compiler/run`). Doing this server-side
  avoids CORS issues.
- **Run** sends your code as-is — useful for experimenting with your own `main()`.
- **Run Tests** appends a shared `check` / `summary` helper plus a per-problem test
  driver that calls your function with hidden test cases and prints `PASS` / `FAIL`.
  When every test passes, the problem is marked solved for the session.

## Folder structure

```
practice/
├── app/
│   ├── api/
│   │   └── run/
│   │       └── route.js     # Proxies code to JetBrains Kotlin compiler API
│   ├── layout.jsx           # Root layout
│   ├── page.jsx             # Start screen + problem solving UI
│   └── globals.css          # Tailwind + fade-in animation
├── data/
│   └── problems.js          # 20 problems with starter code + hidden tests
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
├── jsconfig.json
└── package.json
```

## Problem set

20 problems, roughly in increasing difficulty. A handful of classic puzzles
(Two Sum, Caesar Cipher, Balanced Brackets, Roman to Integer, Run-Length Encoding,
First Non-Repeating Character, Anagram Check, …) sit alongside core Kotlin practice
(palindrome check, FizzBuzz, fib, GCD, word frequency).

Each problem provides:
- A short problem statement
- A few visible example calls
- A function stub (signature only — fill in the body)
- Hidden test cases that the **Run Tests** button checks

## Customising

- **Kotlin version**: tweak `KOTLIN_VERSION` in `app/api/run/route.js` if you want a
  newer/older Kotlin runtime. The JetBrains service hosts many versions.
- **Add your own problems**: append entries to `data/problems.js` following the same
  shape `{ id, title, difficulty, topic, description, examples, starterCode, testCode }`.
  `testCode` is appended inside a generated `fun main() { ... }`, after `TEST_HELPERS`.

## Notes

- No `.env` is required for development.
- The compiler service is public and unauthenticated; please be a polite citizen and
  don't spam it.
- This is a learning tool — there's no rate limiting, no auth, no persistence.
