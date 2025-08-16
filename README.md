# Estimathon MVP 🚀

A minimal but fully functional Estimathon web app built with React, Vite, and TailwindCSS. Test your estimation skills with 10 challenging questions and compete on the leaderboard!

## Features

- **10 Sample Questions**: Diverse estimation challenges covering various topics
- **Interval-based Answers**: Provide min/max values for each question
- **Accurate Scoring**: Implements the official Estimathon scoring formula
- **Progress Tracking**: Visual progress bar and question navigation
- **Detailed Results**: See which intervals were good/bad with correct answers
- **Local Leaderboard**: Save scores with team names (stored in localStorage)
- **Responsive Design**: Works perfectly on desktop and mobile
- **GitHub Pages Ready**: Configured for easy deployment

## Scoring Formula

The app uses the official Estimathon scoring formula:

```
(10 + Σ floor(max/min) for good intervals) × 2^(13 - # of good intervals)
```

Where a "good interval" is one that contains the true answer.

## Questions Included

1. How many piano keys are on a standard piano? (88)
2. How many countries are there in the world? (195)
3. How many minutes are there in a week? (10,080)
4. What is the height (in meters) of Mount Everest? (8,848)
5. In what year did the French Revolution begin? (1789)
6. How many bones are in the adult human body? (206)
7. How many elements are there in the periodic table? (118)
8. Distance (in km) from Earth to the Moon? (384,400)
9. How many squares are there on a chessboard? (64)
10. Population of Norway (2025 estimate)? (5,400,000)

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **LocalStorage** - Persistent leaderboard data

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd estimation
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment to GitHub Pages

This project is configured for GitHub Pages deployment with the base path set to `/estimation/`.

### Automatic Deployment

1. Push your code to GitHub
2. Install gh-pages globally (if not already installed):
```bash
npm install -g gh-pages
```

3. Deploy to GitHub Pages:
```bash
npm run deploy
```

### Manual Deployment

1. Build the project:
```bash
npm run build
```

2. Push the `dist` folder contents to the `gh-pages` branch of your repository

3. Enable GitHub Pages in your repository settings:
   - Go to Settings → Pages
   - Set source to "Deploy from a branch"
   - Select the `gh-pages` branch
   - Set folder to `/ (root)`

## Project Structure

```
src/
├── components/          # Reusable components
├── pages/              # Page components
│   ├── LandingPage.jsx
│   ├── GamePage.jsx
│   ├── ScoringPage.jsx
│   └── LeaderboardPage.jsx
├── data/               # Static data
│   └── questions.js
├── utils/              # Utility functions
│   └── scoring.js
├── App.jsx             # Main app component
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## Customization

### Adding New Questions

Edit `src/data/questions.js` to add or modify questions:

```javascript
{
  id: 11,
  question: "Your new question here?",
  answer: 12345
}
```

### Modifying the Scoring Formula

Edit `src/utils/scoring.js` to adjust the scoring algorithm.

### Styling Changes

The app uses TailwindCSS classes. Modify the components or extend the Tailwind config in `tailwind.config.js`.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Inspired by the Estimathon game format
- Built with modern web technologies for optimal performance
- Designed for easy deployment and customization

---

**Ready to test your estimation skills? Start playing now!** 🎯