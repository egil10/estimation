# Estimathon — Blueprint

A reference for how this web app is built: its architecture, styling system, fonts,
colours, routing, and data model. Use it to rebuild or extend the project from scratch.

---

## 1. What it is

A single-page React app that runs an **Estimathon** — an estimation game. The player is
shown trivia/quant questions and, instead of a single answer, submits a **min–max range**.
A range is a **"good interval"** if it contains the true answer. The final score uses the
official Estimathon formula (**lower is better**) and can be saved to a local leaderboard.

Everything runs **client-side**. There is no backend; all state lives in React and
`localStorage`.

---

## 2. Tech stack

| Concern        | Choice                                   |
| -------------- | ---------------------------------------- |
| Framework      | React 18 (`react`, `react-dom`)          |
| Build tool     | Vite 4                                    |
| Routing        | React Router v6 (`react-router-dom`)     |
| Styling        | Tailwind CSS 3 (utility-first)           |
| CSS pipeline   | PostCSS + Autoprefixer                   |
| Deploy         | GitHub Pages via `gh-pages` (`npm run deploy`) |
| Hosting path   | Served under `/estimation/` (see base config) |

### Scripts
```bash
npm run dev      # Vite dev server (HMR)
npm run build    # Production build → dist/
npm run preview  # Preview the production build locally
npm run deploy   # build + publish dist/ to GitHub Pages
```

### Important config
- **`vite.config.js`** — `base: "/estimation/"` so asset URLs resolve on GitHub Pages.
  A `manualChunks` split keeps `react`/`react-dom`/`react-router-dom` in a stable
  `react-vendor` chunk that stays cached across deploys while app code changes.
- **`App.jsx`** — `<Router basename="/estimation">` so client routes match the host path.
  **These two must stay in sync.** If you fork to a different repo/path, update both.

---

## 3. Project structure

```
index.html                 # Entry HTML: favicon, meta, anti-flash theme script
src/
  main.jsx                 # React root (StrictMode) + global CSS import
  index.css                # Tailwind directives + base/global styles
  App.jsx                  # Router, sticky nav, theme toggle, route table
  context/
    ThemeContext.jsx       # Dark/light theme provider (class strategy)
  pages/
    LandingPage.jsx        # Home: intro, "Customize" + "Quick Start"
    GameSettingsPage.jsx   # Choose mode, categories, difficulty, count
    GamePage.jsx           # One-question-at-a-time min/max entry + progress
    ScoringPage.jsx        # Results, per-question breakdown, save to leaderboard
    LeaderboardPage.jsx    # Ranked saved scores (localStorage)
  data/
    questions.json         # 100 questions + categories + difficulties (source of truth)
    questions.js           # Loads JSON + filter/random helper functions
  utils/
    scoring.js             # calculateScore() + checkAnswer()
```

---

## 4. Routing

Defined in `App.jsx`. All routes render inside a shared shell (sticky nav + gradient
background). Router `basename` is `/estimation`.

| Path          | Page                | Purpose                              |
| ------------- | ------------------- | ------------------------------------ |
| `/`           | LandingPage         | Entry point                          |
| `/settings`   | GameSettingsPage    | Configure a custom game              |
| `/game`       | GamePage            | Play through the selected questions  |
| `/scoring`    | ScoringPage         | Show results (needs router `state`)  |
| `/leaderboard`| LeaderboardPage     | Saved scores                         |

Navigation between game → scoring passes data via React Router **location `state`**
(`{ answers, questions }`), not the URL. Refreshing `/scoring` directly redirects to
`/game` because that state is lost.

---

## 5. Data flow & state

There is no global store beyond the theme context. State is local + `localStorage`.

**localStorage keys**
| Key                                | Written by            | Shape |
| ---------------------------------- | --------------------- | ----- |
| `estimathon-theme`                 | ThemeContext          | `boolean` (true = dark) |
| `estimathon-selected-questions`    | Settings / Quick Start | `Question[]` chosen for the next game |
| `estimathon-leaderboard`           | ScoringPage           | `Entry[]` `{ teamName, score, goodIntervals, totalQuestions, date }` |

**Game lifecycle**
1. LandingPage → *Quick Start* writes a fresh random 10 to
   `estimathon-selected-questions`, or *Customize* goes to Settings.
2. GameSettingsPage builds a question set from the chosen mode and writes it to the
   same key, then navigates to `/game`.
3. GamePage reads that key (falls back to a fresh random 10 if absent/invalid),
   collects `{ min, max }` per question, and on finish navigates to `/scoring` with
   `state: { answers, questions }`.
4. ScoringPage scores `answers` **against the questions actually played** (from
   `state.questions`) and optionally appends an entry to the leaderboard.

**Question shape** (`questions.json`)
```json
{
  "id": 1,
  "question": "How many letters are in the English alphabet?",
  "answer": 26,
  "category": "General Knowledge",
  "difficulty": "easy",
  "explanation": "The English alphabet has 26 letters: A-Z."
}
```

---

## 6. Scoring (`src/utils/scoring.js`)

Classic Estimathon formula — **lower is better**:

```
score = (10 + Σ floor(max / min) over good intervals) × 2^(13 − G)
```

where **G** = number of good intervals (ranges that contain the true answer).
- A wider range is "safer" (more likely good) but inflates the `floor(max/min)` term.
- Each additional good interval roughly **halves** the score via the `2^(13 − G)` factor.

`checkAnswer(answer, correctAnswer)` returns `{ isCorrect, message }` for the per-question
results table. The leaderboard ranks **ascending** (lowest score = rank #1).

---

## 7. Styling system

### Approach
Tailwind utility classes inline in JSX. There are **no component CSS files**; the only
hand-written CSS is `src/index.css` (Tailwind directives + a few global resets).

### Theming — class strategy
- `tailwind.config.js` sets `darkMode: 'class'`.
- The `dark` class is toggled on `<html>` (`document.documentElement`) by
  `ThemeContext`.
- Components express both themes inline with Tailwind variants, e.g.
  `bg-white dark:bg-gray-800`. **Avoid** JS `isDarkMode ? 'a' : 'b'` ternaries for
  styling — `dark:` variants are simpler, consistent, and avoid re-render churn.
- **No-flash on load:** an inline script in `index.html` reads `estimathon-theme`
  (or the OS `prefers-color-scheme`) and adds the `dark` class *before first paint*.
- First-run default follows the OS colour scheme; the user's explicit toggle is then
  persisted and wins.

### Colour palette
| Role               | Light                         | Dark                              |
| ------------------ | ----------------------------- | --------------------------------- |
| Page background    | gradient `blue-50 → indigo-100` | gradient `gray-900 → gray-800`  |
| Surface / cards    | `white` + `gray-200` border   | `gray-800` + `gray-700` border    |
| Primary action     | `indigo-600` (hover `700`)    | same                              |
| Primary text/links | `indigo-600`                  | `indigo-400`                      |
| Body text          | `gray-900` / `gray-600`       | `white` / `gray-300`             |
| Success            | `green-600` / `green-50`      | `green-400` / `green-900/20`      |
| Warning (medium)   | `yellow-600` / `yellow-100`   | `yellow-400` / `yellow-900/30`    |
| Danger (hard/clear)| `red-600` / `red-50`          | `red-400` / `red-900/20`          |
| Score banner       | gradient `indigo-500 → purple-600` (white text) |                |
| Difficulty chips   | easy=green, medium=yellow, hard=red |                             |

Accent / brand colour is **indigo** throughout (logo, primary buttons, active nav,
focus rings, progress bar).

### Shape & elevation
- Cards: `rounded-2xl shadow-xl`, generous padding (`p-6 sm:p-8`).
- Buttons: `rounded-lg`/`rounded-md`, `font-bold`, `transition-colors`; primary CTAs
  lift slightly on hover (`hover:-translate-y-0.5 hover:shadow-xl`).
- Pills/chips: `rounded-full text-xs font-medium`.
- Numeric values use `tabular-nums` for stable alignment.

### Typography / fonts
- **No web font is loaded** (zero network cost). The app uses the native system UI
  stack defined in `index.css`:
  `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu',
  'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif`.
- Code uses `source-code-pro, Menlo, Monaco, Consolas, monospace`.
- Scale (Tailwind): page titles `text-4xl`, section headings `text-xl`/`text-2xl`,
  body `text-lg`/`text-sm`. All headings `font-bold`/`font-semibold`.
- Rendering: antialiased + `optimizeLegibility` set globally.

### Motion
Custom keyframes live in `tailwind.config.js` (`fade-in`, `slide-up`, `bounce-in`).
Pages mount with `animate-fade-in`; the progress bar animates width. All motion is
disabled under `prefers-reduced-motion` (handled in `index.css`).

### Layout
- Content is centered with `max-w-*` wrappers (`max-w-2xl`/`4xl`/`6xl`) + `mx-auto`.
- Responsive grids via `grid-cols-1 md:grid-cols-2/3`, `lg:grid-cols-5`.
- Sticky, blurred top nav (`sticky top-0 backdrop-blur`).
- Mobile-first; breakpoints are Tailwind defaults (`sm` 640, `md` 768, `lg` 1024).

### Accessibility / polish (in `index.css`)
- `:focus-visible` ring for keyboard users only.
- `color-scheme` set per theme so native controls (scrollbars, inputs) match.
- Number-input spinners hidden; range slider uses `accent-color` indigo.
- Custom scrollbar styling.
- Buttons carry `aria-label` / `aria-pressed` / `aria-current` where appropriate.
- Keyboard: **Enter** advances a question in-game and submits the save-score form.

---

## 8. Data & content (`src/data`)

- `questions.json` is the single source of truth: `{ questions, categories, difficulties }`.
- `questions.js` re-exports those plus helpers:
  - `getQuestionsByCategory(category)`
  - `getQuestionsByDifficulty(difficulty)`
  - `getRandomQuestions(count)` — shuffle + slice
  - `getQuestionsByCategoryAndDifficulty(category, difficulty, count)`
- To add questions, append objects to `questions.json` (unique `id`, valid `category`
  + `difficulty`). New categories must also be added to the `categories` array.

---

## 9. Performance notes

- **Vendor chunk split** (`manualChunks`) so React/router cache separately from app code.
- **No web fonts / icon libraries** — SVG icons are inline; favicon is an inline data-URI
  SVG (zero extra requests).
- Theme is applied pre-paint to avoid a flash and a second render.
- Theme styling uses CSS `dark:` variants instead of JS branching, so toggling the theme
  is a single class change rather than a re-render of conditional class strings.
- Context value is memoized; `localStorage` is the only persistence (no network).

---

## 10. Rebuilding from scratch — checklist

1. `npm create vite@latest` → React template; add `react-router-dom`.
2. Install Tailwind + PostCSS + Autoprefixer; set `darkMode: 'class'` and the `content`
   globs in `tailwind.config.js`.
3. Add the anti-flash theme script to `index.html` and set `base` in `vite.config.js`.
4. Recreate `ThemeContext` (class strategy, OS default, persisted toggle).
5. Build the shared shell in `App.jsx` (gradient bg + sticky nav + routes).
6. Port `questions.json` + helpers and `scoring.js` (keep "lower is better").
7. Build the five pages using the colour palette + card/button conventions above.
8. Wire game → scoring via router `state`, and persistence via the three localStorage keys.
