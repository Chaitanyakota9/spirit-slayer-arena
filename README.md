# Spirit Slayer Arena

A fast-paced pixel-art browser game where you defend yourself against spirits in a haunted cave. How long can you survive?

![Spirit Slayer Arena](https://img.shields.io/badge/status-active-brightgreen)
![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-latest-purple)

## 🎮 Quick Start

**Live Demo:** [Play Now](https://spirit-slayer-arena.vercel.app)

### Local Development

```bash
# Clone the repository
git clone git@github.com:Chaitanyakota9/spirit-slayer-arena.git
cd spirit-slayer-arena

# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 🕹️ How to Play

Navigate the dark cave and defend yourself against ghostly spirits!

### Controls
- **W / A / S / D** — Move around the arena
- **Space / Left Click** — Slash attack (damages all spirits nearby)
- **R** — Restart after game over

### Objective
- Start with **100 HP**
- Each spirit defeated grants **+1 score**
- Get hit by a spirit: **−10 HP**
- Survive as long as you can!

## 🎨 Features

- **Pixel-Art Aesthetic** — Crisp, retro graphics
- **Progressive Difficulty** — Spirits spawn faster over time (1.5s → 0.6s)
- **Smooth Animations** — CSS keyframes for black-hole spawns and slash effects
- **Responsive Arena** — Game scales beautifully on any screen size
- **Real-time Score & Health HUD** — Track your progress in the top corners

## 🛠️ Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** Plain CSS with animations
- **Game Loop:** `requestAnimationFrame` for smooth 60 FPS gameplay
- **Deployment:** Vercel

## 📁 Project Structure

```
src/
├── components/
│   ├── Arena.jsx         # Main game arena
│   ├── Player.jsx        # Player character & movement
│   ├── Spirit.jsx        # Enemy spirits
│   ├── Blackhole.jsx     # Portal spawn effect
│   ├── SlashFX.jsx       # Slash attack visual
│   ├── HUD.jsx           # Score & HP display
│   └── GameOver.jsx      # Game over screen
├── hooks/
│   ├── useGameLoop.js    # Main game loop
│   └── useKeyboard.js    # Keyboard input handling
├── utils/
│   ├── geometry.js       # Collision & distance calculations
│   ├── spawn.js          # Spirit spawn logic
│   ├── processImage.js   # Asset preprocessing
│   └── storage.js        # High score persistence
├── App.jsx               # Root component
└── main.jsx              # Entry point
```

## 📊 Gameplay Mechanics

### Spirits
- Spawn in random locations on the cave floor (avoiding bonfire, walls, obstacles)
- Emerge from black-hole portals with animation (invulnerable for ~700ms)
- Drift toward the player at walking speed
- Deal 10 damage on contact, then vanish

### Scoring
- Kill spirits by slashing → +1 point per spirit
- Avoid damage to maintain high streaks
- Final score displayed on game over screen

### Difficulty Scaling
- **0s–30s:** ~1 spirit every 1.5 seconds
- **30s–60s:** Gradual ramp-up
- **60s+:** ~1 spirit every 0.6 seconds
- Continues accelerating until defeat

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from project directory
vercel
```

Vercel will automatically:
- Detect the Vite configuration
- Build the project
- Deploy to a live URL

### Environment
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

## 📝 Development

### Running Tests
```bash
npm run test
```

### Building for Production
```bash
npm run build
```

The optimized build will be in the `dist/` folder.

## 🎯 Design Goals

- **Quick Sessions:** Designed for intense 30-second gameplay
- **Portfolio Piece:** Demonstrates React game development with smooth animations
- **Pixel Art:** Retro aesthetic with modern web technologies
- **No Game Engine:** Pure React + CSS for learning purposes

## 📜 License

MIT

## 👨‍💻 Author

**Chaitanya Kota**  
GitHub: [@Chaitanyakota9](https://github.com/Chaitanyakota9)

---

**Have fun slaying spirits!** 👻⚔️
