# 💕 Snake of Love - Romantic Snake Game

A beautifully designed Next.js Snake game with a special romantic surprise at score 38!

## 🎮 Game Features

- **Classic Snake Gameplay**: Familiar mechanics with arrow key controls
- **Custom Visual Elements**: Replace snake head and food with your own images
- **Special Score 38 Surprise**: A romantic PDF letter downloads when reaching score 38
- **Beautiful Design**: Warm, romantic color scheme with smooth animations
- **Score Tracking**: Displays current score, high score, and progress to 50
- **Responsive Design**: Works perfectly on desktop browsers (Chrome, Safari, Firefox, Edge)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed on your computer
- npm or yarn package manager

### Installation

1. **Extract/Clone the project folder**

2. **Install dependencies**
   ```bash
   cd snake-game
   npm install
   ```

3. **Add your custom images and PDF** (see detailed instructions below)

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🌐 Deploy to Vercel (sauragaldonadodemomez.vercel.app)

To host this app publicly at **sauragaldonadodemomez.vercel.app**:

### Option A: Deploy with Vercel CLI

1. **Install Vercel CLI** (if needed) and log in:
   ```bash
   npm i -g vercel
   vercel login
   ```

2. **Deploy from the project folder:**
   ```bash
   cd snake-game
   vercel
   ```

3. **When prompted:**
   - **Set up and deploy?** → Yes
   - **Which scope?** → Your account
   - **Link to existing project?** → No
   - **What’s your project’s name?** → **sauragaldonadodemomez**
   - **In which directory is your code located?** → ./ (press Enter)

4. **Production URL:** After deploy, your site will be at **https://sauragaldonadodemomez.vercel.app**.

5. **Later deployments:** Run `vercel --prod` from the project folder to deploy to production.

### Option B: Deploy with GitHub + Vercel Dashboard

1. Push this project to a GitHub repo.

2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project**.

3. **Import** the GitHub repo.

4. **Project name:** set to **sauragaldonadodemomez** (this gives you sauragaldonadodemomez.vercel.app).

5. **Deploy**; Vercel will build and host the app. Future pushes to the main branch will auto-deploy.

---

## 📸 Adding Your Custom Images

### Required Images:
1. **Girlfriend's Face** (Snake Head) - `girlfriend-face.png`
2. **Your Face** (Food/Target) - `boyfriend-face.png`

### Image Preparation:

1. **Choose your photos**
   - Pick clear, well-lit photos where faces are centered
   - Close-up shots work best

2. **Crop to square** (recommended)
   - Use any photo editor (even Preview on Mac, Paint on Windows)
   - Crop to a perfect square (e.g., 300x300 pixels or larger)
   - Center the face in the square

3. **Save as PNG** (recommended for best quality)
   - Save with transparent background if possible
   - Name exactly as: `girlfriend-face.png` and `boyfriend-face.png`

4. **Add to project**
   - Place both PNG files in the `public/` folder
   - Replace the existing placeholder files

### Image Specifications:
- **Format**: PNG (recommended) or JPG
- **Size**: 200x200 to 500x500 pixels (will be scaled to fit)
- **File Size**: Keep under 1MB for best performance
- **File Names**: MUST be exactly `girlfriend-face.png` and `boyfriend-face.png`

### Quick Image Editing Tips:

**On Mac (using Preview):**
1. Open photo in Preview
2. Tools → Adjust Size → Make it square (e.g., 300x300)
3. Use Selection tool to crop if needed
4. File → Export → Save as PNG

**On Windows (using Paint):**
1. Open photo in Paint
2. Select → Select all
3. Crop to make it square
4. Resize if needed (Resize → Pixels → 300x300)
5. Save as PNG

**Online Tools (easier option):**
- Go to [Canva.com](https://canva.com)
- Create 300x300px design
- Upload your photo
- Center and crop
- Download as PNG

## 📄 Adding Your Romantic Letter PDF

### Creating Your PDF:

**Option 1: Use Microsoft Word/Google Docs**
1. Write your heartfelt letter
2. Add a photo of you both (Insert → Picture)
3. Format nicely with:
   - Romantic fonts (e.g., Playfair Display, Georgia)
   - Personal touches (dates, memories, inside jokes)
   - Love quotes or poems
4. File → Save As → PDF
5. Name it: `romantic-letter.pdf`

**Option 2: Use Canva (Easy & Beautiful)**
1. Go to [Canva.com](https://canva.com)
2. Search for "Love Letter" templates
3. Customize with:
   - Your message
   - Your photos
   - Romantic elements
4. Download as PDF
5. Name it: `romantic-letter.pdf`

**Option 3: Use Adobe Acrobat/Other PDF Tools**
- Create your letter however you like
- Export/Save as PDF
- Name it: `romantic-letter.pdf`

### Letter Content Ideas:
- **Opening**: A sweet greeting
- **Body**: Share memories, express feelings, future hopes
- **Photo Section**: Add 1-3 special photos
- **Closing**: Love declaration, signature
- **Length**: 1-3 pages is perfect

### Adding to Project:
1. Save your PDF as `romantic-letter.pdf`
2. Place it in the `public/` folder
3. Replace the existing placeholder file

**Important**: The filename MUST be exactly `romantic-letter.pdf`

## 🎯 Game Controls

- **Arrow Keys (↑ ↓ ← →)**: Move the snake
- **Spacebar**: Pause/Resume game
- **Click "Play Again"**: Restart after game over

## 🎊 How the Special Surprise Works

1. **Play the game normally** - Guide the snake to eat the food (your face!)
2. **Score increases** with each food eaten
3. **At score 38** - Game pauses automatically
4. **Modal appears** with a download button
5. **Click download** - Your romantic letter PDF downloads
6. **Continue playing** - Click "Continue Playing" to reach score 50!

## 🎨 Customization Guide

### Changing Colors:
Edit `app/globals.css` and modify the CSS variables at the top:
```css
:root {
  --primary-pink: #ff6b9d;      /* Main pink color */
  --secondary-pink: #ffc1d8;    /* Light pink */
  --deep-rose: #c44569;         /* Dark accent */
  --cream: #fff5f7;             /* Background tint */
}
```

### Changing Game Difficulty:
Edit `app/page.tsx` and modify:
```typescript
const GAME_SPEED = 120; // Lower = faster (harder), Higher = slower (easier)
const GRID_SIZE = 20;   // Larger = more space (easier)
```

### Changing Special Score:
Edit `app/page.tsx` and find:
```typescript
if (newScore === 38 && !hasShownModal) {
```
Change `38` to any number you prefer!

### Changing Target Score:
Currently set to 50. Edit in `app/page.tsx` for all references to `50`.

## 🏗️ Project Structure

```
snake-game/
├── app/
│   ├── page.tsx          # Main game component
│   ├── layout.tsx        # App layout
│   └── globals.css       # All styling
├── public/
│   ├── girlfriend-face.png    # Snake head image
│   ├── boyfriend-face.png     # Food image
│   └── romantic-letter.pdf    # Your love letter
├── package.json
├── next.config.js
└── tsconfig.json
```

## 📦 Building for Production

When ready to deploy:

```bash
npm run build
npm start
```

## 🌐 Deployment Options

### Vercel (Recommended - Free & Easy):
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy!

### Netlify:
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Connect repository
4. Deploy!

### Other Options:
- Railway
- Render
- DigitalOcean
- Your own server

## 🎁 Presentation Tips

### Setting Up for Your Girlfriend:
1. **Test everything first** - Make sure all images and PDF work
2. **Clear browser cache** before she plays
3. **Full screen browser** for best experience
4. **Close other tabs** to avoid distractions
5. **Have tissues ready** - for happy tears! 😊

### Making it Extra Special:
- **Set the mood**: Dim lights, maybe some music
- **Be there with her**: Watch her play and react to the surprise
- **Prepare a speech**: Say something when the modal appears
- **Have a backup**: Print the letter too, just in case

## 🐛 Troubleshooting

### Images not showing?
- Check file names are exactly: `girlfriend-face.png` and `boyfriend-face.png`
- Check files are in the `public/` folder
- Try refreshing the page (Cmd+Shift+R or Ctrl+Shift+R)

### PDF not downloading?
- Check file name is exactly: `romantic-letter.pdf`
- Check file is in the `public/` folder
- Try a different browser

### Game too fast/slow?
- Edit `GAME_SPEED` in `app/page.tsx`
- Lower number = faster, Higher number = slower

### Modal not appearing at score 38?
- Check the code in `app/page.tsx`
- Make sure `hasShownModal` state is working
- Try playing in a fresh browser window

## 💡 Tips for Best Experience

1. **Use a good photo** - Clear, well-lit, smiling
2. **Write from the heart** - Be genuine in your letter
3. **Test thoroughly** - Play through to score 38 before showing her
4. **Desktop only** - Game is optimized for desktop browsers
5. **Modern browser** - Chrome, Safari, Firefox, or Edge recommended

## ❤️ Final Notes

This game is a labor of love. The special moment at score 38 is designed to create a memorable, romantic experience. Take your time preparing the images and letter - they're what will make this truly special and unique to your relationship.

Good luck, and may your love story continue to be amazing!

## 📝 License

This is a personal project for romantic purposes. Use it to express your love! ❤️

---

**Need Help?** Check these files:
- Game logic: `app/page.tsx`
- Styling: `app/globals.css`
- Assets: `public/` folder

**Remember**: The magic isn't in the code—it's in the personal touches you add! 💕
# sauragaldonadodemomez
