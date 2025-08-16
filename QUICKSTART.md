# Quick Start Guide 🚀

## Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Your Browser
Navigate to `http://localhost:5173`

## Deploy to GitHub Pages

### Option 1: Automatic Deployment
```bash
npm run deploy
```

### Option 2: Manual Deployment
1. Build the project: `npm run build`
2. Push the `dist` folder to the `gh-pages` branch
3. Enable GitHub Pages in repository settings

## Features Overview

✅ **Landing Page** - Welcome screen with game instructions  
✅ **Game Page** - 10 estimation questions with min/max inputs  
✅ **Scoring Page** - Results with correct answers and final score  
✅ **Leaderboard** - Save and view team scores  
✅ **Responsive Design** - Works on desktop and mobile  
✅ **GitHub Pages Ready** - Deploy with one command  

## Game Flow

1. **Start** → Click "Start Game" on landing page
2. **Play** → Answer 10 questions with min/max intervals
3. **Score** → View results and see which intervals were correct
4. **Save** → Enter team name to save score to leaderboard
5. **Compete** → View leaderboard and try to beat your score!

## Scoring Formula

```
(10 + Σ floor(max/min) for good intervals) × 2^(13 - # of good intervals)
```

A "good interval" contains the true answer.

---

**Ready to play? Run `npm run dev` and start estimating!** 🎯
