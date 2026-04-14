# DevVerse

DevVerse is a futuristic interactive portfolio for Dev Parth. It combines a Three.js landing experience, gamified navigation, project dashboards, an interactive skill visualization, a playable PyPacman preview, and an OpenAI-powered portfolio chatbot.

## Stack

- React + Vite
- Tailwind CSS
- Three.js with React Three Fiber
- GSAP
- Node.js + Express
- OpenAI API

## Folder Structure

```text
devverse-portfolio/
|-- server/
|   `-- index.js
|-- shared/
|   `-- portfolio.js
|-- src/
|   |-- components/
|   |   |-- AboutBase.jsx
|   |   |-- Chatbot.jsx
|   |   |-- ContactSpace.jsx
|   |   |-- CursorGlow.jsx
|   |   |-- DevVerseScene.jsx
|   |   |-- LevelMap.jsx
|   |   |-- LoadingScreen.jsx
|   |   |-- PacmanCanvas.jsx
|   |   |-- ProjectLab.jsx
|   |   |-- SkillArena.jsx
|   |   `-- SoundToggle.jsx
|   |-- hooks/
|   |   `-- useAudioCue.js
|   |-- App.jsx
|   |-- index.css
|   `-- main.jsx
|-- .env.example
|-- index.html
|-- package.json
|-- postcss.config.js
|-- tailwind.config.js
`-- vite.config.js
```

## Run Locally

Install Node.js 18 or newer if `node --version` and `npm --version` are not available.

```bash
npm install
cp .env.example .env
npm run dev
```

Add a real `OPENAI_API_KEY` to `.env` for live chatbot responses through the OpenAI Responses API. Without a key, the backend returns a useful local portfolio answer so the UI still works during demos.

Frontend: `http://localhost:5173`

Backend: `http://localhost:8787`
