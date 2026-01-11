# LetsDoodleTogether - Frontend

A real-time collaborative whiteboard application built with React and Socket.IO.

## ✨ Features

- **🎨 Drawing Tools** - Brush, line, rectangle, circle, arrow, text, and eraser
- **👥 Real-time Collaboration** - See others draw in real-time
- **🖱️ Live Cursors** - Track collaborators' cursor positions
- **🎯 Intuitive UI** - Clean, modern interface with TailwindCSS
- **🔐 Secure Authentication** - JWT-based user authentication
- **📱 Responsive Design** - Works on desktop and mobile devices
- **💾 Auto-save** - All changes are instantly saved to the cloud

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend server running (see backend README)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update `.env` with your backend URL:
```env
VITE_BACKEND_URL=http://localhost:5000
```

4. Start development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## 🎮 Usage

1. **Sign Up / Sign In**: Create an account or log in
2. **Create Board**: Click "New Board" to start drawing
3. **Choose Tools**: Select from brush, shapes, text, and more
4. **Customize**: Change colors and stroke sizes
5. **Share**: Invite others via email to collaborate in real-time
6. **Draw Together**: Watch as everyone's strokes appear instantly!

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Socket.IO Client** - Real-time bidirectional communication
- **Axios** - HTTP client for API requests
- **React Router** - Client-side routing
- **RoughJS** - Hand-drawn style graphics
- **Perfect Freehand** - Smooth drawing paths

## 📁 Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── board/      # Canvas and drawing logic
│   │   ├── toolbar/    # Drawing tool selector
│   │   └── Toolbox/    # Tool options (colors, sizes)
│   ├── pages/          # Page components
│   │   ├── Login.jsx
│   │   ├── SignUp.jsx
│   │   ├── Dashboard.jsx
│   │   └── WhiteBoard.jsx
│   ├── store/          # Context providers
│   │   ├── BoardProvider.jsx
│   │   └── ToolboxProvider.jsx
│   ├── utils/          # Helper functions
│   │   ├── api.js      # API client
│   │   ├── socket.js   # Socket.IO setup
│   │   ├── elements.js # Drawing element utilities
│   │   └── math.js     # Math helpers
│   ├── constants.js    # App constants
│   ├── App.jsx         # Main app component
│   └── main.jsx        # App entry point
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🎨 Available Drawing Tools

- **Brush** - Freehand drawing with smooth curves
- **Line** - Straight lines between two points
- **Rectangle** - Draw rectangles and squares
- **Circle** - Draw circles and ellipses
- **Arrow** - Directional arrows
- **Text** - Add text labels
- **Eraser** - Remove elements

## 🎯 Customization Options

- **Stroke Color** - 8 preset colors
- **Fill Color** - For rectangles and circles
- **Stroke Size** - Adjustable line thickness
- **Tool-specific Options** - Context-sensitive controls

## 🔌 Real-time Features

The app uses Socket.IO for real-time collaboration:

- **Cursor Tracking** - See where others are pointing
- **Drawing Sync** - Strokes appear instantly for all users
- **Presence Indicators** - Know who's online
- **Element Updates** - Live transformations and edits
- **Undo/Redo Sync** - Coordinated action history

## 🚢 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variable:
   - `VITE_BACKEND_URL` = your backend URL
4. Deploy!

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

## 🔐 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| VITE_BACKEND_URL | Backend API URL | http://localhost:5000 |

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

MIT License - use freely for personal or commercial projects!

## 🎉 Acknowledgments

Built with modern web technologies for seamless real-time collaboration.

---

**Start doodling together today! 🎨✨**
