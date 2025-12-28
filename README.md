# 🌸 Anime Girl Dungeon

A kawaii dungeon crawler game built with Phaser 3 and Vite. Navigate through procedurally generated dungeons as an adorable anime girl, defeat broccoli and carrot enemies, and level up your character!

## ✨ Features

- 🎮 **Procedural Dungeon Generation** - Binary Space Partitioning (BSP) algorithm creates unique layouts
- 💕 **Kawaii Visual Style** - Pastel colors with adorable character design
- 🎲 **Grid-Based Movement** - Strategic turn-based gameplay
- 🌫️ **Fog of War System** - Explore the dungeon and reveal the map
- ⚔️ **Combat System** - Battle against cute vegetable enemies
- 📈 **Level Progression** - Gain experience and become stronger
- 📱 **Mobile Friendly** - Touch controls and responsive design
- 🚀 **Single File Build** - Offline playable with vite-plugin-singlefile

## 🛠️ Technical Stack

- **Phaser 3.87.0** - Game framework
- **Vite 5.0.0** - Build tool and dev server
- **vite-plugin-singlefile** - Bundle everything into one HTML file
- **Node.js** - Runtime environment
- **GitHub Actions** - Automated deployment

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/anime-girl-dungeon.git
cd anime-girl-dungeon

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
# Build single file for deployment
npm run build

# Preview production build
npm run preview
```

The built file will be in `dist/index.html` - a single HTML file that contains everything!

## 🎮 How to Play

### Controls
- **Arrow Keys** or **WASD** - Move character
- **Touch** - Tap directional areas (mobile)

### Gameplay
1. **Explore** the dungeon and reveal the map
2. **Battle** enemies by moving into them
3. **Level up** by defeating enemies
4. **Clear** the dungeon to win!

### Strategy Tips
- Plan your moves carefully - it's turn-based!
- Monitor your HP and retreat if needed
- Gain experience to become stronger
- Explore thoroughly to find all enemies

## 🏗️ Project Structure

```
anime-girl-dungeon/
├── src/
│   ├── main.js              # Game initialization
│   ├── scenes/
│   │   └── MainScene.js     # Main game scene
│   ├── entities/
│   │   └── Player.js        # Player character class
│   └── utils/
│       └── dungeonGenerator.js  # BSP dungeon generation
├── index.html               # Entry point
├── package.json             # Dependencies and scripts
├── vite.config.js          # Build configuration
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Pages deployment
└── README.md
```

## 🎨 Visual Design

### Color Palette (Kawaii Theme)
- **Lavender** (#E6E6FA) - Walls
- **Mint Green** (#98FB98) - Floors  
- **Baby Pink** (#FFB6C1) - Player
- **Pastel Colors** - UI elements

### Character Design
- **Player**: Pink circle with big kawaii eyes
- **Enemies**: Vegetable emojis (🥦 Broccoli, 🥕 Carrot)
- **Animations**: Bounce effects, blinking, happy expressions

## 🧠 Algorithm Details

### Binary Space Partitioning (BSP)
The dungeon generation uses a recursive BSP algorithm:

1. **Split** the dungeon area into smaller rectangles
2. **Create** rooms within each leaf node
3. **Connect** rooms with corridors
4. **Place** player and enemies in separate rooms

### Fog of War
- **Visited tiles** are permanently revealed
- **Current visibility** limited to radius around player
- **Unvisited areas** remain completely dark

## 📱 Mobile Support

The game is fully optimized for mobile devices:
- Touch controls for movement
- Responsive scaling
- Single-file build for easy sharing
- Works offline after initial load

## 🚀 Deployment

### GitHub Pages
The project includes GitHub Actions workflow for automatic deployment:

1. Push to `main` branch
2. GitHub Actions builds the project
3. Automatically deploys to GitHub Pages
4. Your game is live at `https://yourusername.github.io/anime-girl-dungeon/`

### Manual Deployment
```bash
npm run build
cp dist/index.html /path/to/your/web/server/
```

## 🎯 Future Enhancements

- [ ] Sound effects and background music
- [ ] More enemy types and variations
- [ ] Items and power-ups
- [ ] Multiple dungeon levels
- [ ] Save/load game state
- [ ] Character customization
- [ ] Achievement system

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Phaser.js community for the amazing game framework
- Vite team for the fast build tool
- Anime culture for the kawaii inspiration

---

Made with 💕 by a Senior Game Engine Developer

*"Nyaa! Let's explore the dungeon together!"* 🌸