# Eyra - AI Companion MVP

Eyra is a full-stack AI companion web app designed as a smart emotional friend. It adapts responses by user mood and selected age persona.

## Folder Structure

```text
Eyra/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BackgroundScene.jsx
│   │   │   ├── ChatBubble.jsx
│   │   │   └── VoiceControls.jsx
│   │   ├── lib/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── chatRoutes.js
│   │   │   ├── moodRoutes.js
│   │   │   ├── reportRoutes.js
│   │   │   └── voiceRoutes.js
│   │   ├── services/
│   │   │   ├── chatService.js
│   │   │   ├── languageService.js
│   │   │   ├── moodService.js
│   │   │   ├── promptService.js
│   │   │   └── reportService.js
│   │   ├── utils/
│   │   │   └── sessionStore.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
├── package.json
└── README.md
```

## Features Implemented

- Real-time-like chat UI with modern dark theme.
- Session-based message handling on client.
- Mood detection API (`happy`, `sad`, `stressed`, `lonely`, `confused`, `neutral`).
- Age-aware Eyra personality engine:
  - 16-18: student-style emotional context.
  - 20-25: college/professional life stress context.
- Language handling with automatic detection helper and support for Hinglish/Hindi/English.
- Voice mode with Web Speech API (speech-to-text + text-to-speech), 5-minute timer, and auto-stop.
- Report generation endpoint returning ZIP with:
  - `eyra-report.pdf` (mood summary, reasons, suggestions)
  - `eyra-report.pptx` (4-slide structured summary)
- Lightweight animated floating background effect for depth without heavy rendering.

## API Endpoints

- `POST /api/chat`
- `POST /api/mood-analysis`
- `POST /api/generate-report`
- `POST /api/voice/start`
- `GET /api/voice/status/:id`

## Local Setup (Step-by-Step)

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set backend environment variables**

   ```bash
   cp server/.env.example server/.env
   ```

3. **Update environment variables in `server/.env`**

   ```env
   PORT=3001
   OPENAI_API_KEY=your_openai_api_key_here
   OPENAI_MODEL=gpt-4o-mini
   ```

   > If no API key is set, Eyra uses a friendly fallback reply engine.

4. **Run frontend + backend with one command**

   ```bash
   npm run dev
   ```

5. **Open app**

   - Frontend: http://localhost:5173
   - Backend health: http://localhost:3001/api/health

## Notes

- Voice mode requires browser support for Web Speech API (recommended: Chrome).
- Report download creates a ZIP containing both PDF and PPT.
- This MVP keeps architecture modular and easy to extend.
