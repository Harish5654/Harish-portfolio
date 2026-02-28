# Harish C — Portfolio (Vite + React + Tailwind)

Run locally:

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

Notes:
- Tailwind CSS needs to be installed and built by Vite.
- Replace placeholder project links and `resume.pdf` with real files.
# Harish C - Professional Portfolio Website

A stunning, modern single-page portfolio website for Harish C, a B.E CSE student and aspiring software developer. Built with HTML5, CSS3, and Vanilla JavaScript featuring a dark futuristic theme with glassmorphism UI, animated particles, and smooth scrolling interactions.

## 🎨 Features

### Design & Aesthetics
- **Dark Futuristic Theme**: Deep navy to black gradient background (#050a1a → #0a0f2e)
- **Blue Flame Cyber Theme**: Electric blue, ice blue, and neon cyan accent colors
- **Glassmorphism UI**: Frosted glass cards with backdrop blur effects
- **Animated Particle Background**: Dynamic particle system with connection lines
- **Glow Effects**: Neon glow effects on hover for buttons and cards
- **Gradient Text**: Eye-catching gradient headings
- **Noise Overlay**: Subtle grain texture for depth

### Sections
1. **Hero Section**: Full-screen introduction with CTA buttons and scroll indicator
2. **About Section**: Personal introduction with profile image and soft skills
3. **Education Section**: Timeline-style education history
4. **Projects Section**: Showcase of featured projects with tags and action buttons
5. **Skills Section**: Glowing skill pills with interactive hover effects
6. **Contact Section**: Contact form and information with social links
7. **Responsive Navigation**: Sticky navbar with active section highlighting
8. **Footer**: Copyright and download resume button

### Interactions
- ✨ Smooth scrolling navigation
- 🔄 Scroll reveal animations (fade + slide)
- 🌟 Hover glow effects on all interactive elements
- 📱 Fully responsive for mobile, tablet, and desktop
- ⚡ Smooth transitions and animations
- 🎯 Active navigation highlighting
- 📧 Contact form with email integration
- 📄 One-click resume download

## 📋 Project Structure

```
harish-portfolio/
├── index.html          # Main HTML structure
├── styles.css          # Complete styling with animations
├── script.js           # Interactive features and animations
└── README.md           # Documentation
```

## 🚀 Getting Started

### Installation
1. Clone or extract the portfolio files to a directory
2. No dependencies or build process required - it's pure HTML, CSS, and JavaScript

### Running Locally
Simply open `index.html` in your web browser:
- **Double-click** the file, or
- Right-click → **Open with** → Choose your browser, or
- Use a local server (recommended):

```bash
# Using Python (if installed)
python -m http.server 8000

# Using Node.js (if installed)
npx http-server

# Using Live Server VS Code extension
Right-click index.html → Open with Live Server
```

Then navigate to `http://localhost:8000` (or the port shown in your terminal)

## 🎯 Key Technologies

- **HTML5**: Semantic markup structure
- **CSS3**: 
  - Flexbox and CSS Grid layouts
  - CSS animations and transitions
  - Backdrop filters for glassmorphism
  - Gradient backgrounds and text
  - Media queries for responsiveness
- **JavaScript (Vanilla)**:
  - Canvas for particle animation
  - Intersection Observer for scroll reveal
  - Event handling and DOM manipulation
  - Form handling and email integration

## 📱 Responsive Design

The website is fully responsive with breakpoints for:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: 480px and below

Mobile features include:
- Hamburger menu for navigation
- Optimized touch interactions
- Stack layouts for better readability
- Adjusted font sizes and spacing

## 🎨 Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Electric Blue | #00a8ff | Primary accent, buttons |
| Ice Blue | #7df9ff | Secondary accent, text |
| Cobalt | #0047ab | Gradients, depth |
| Neon Cyan | #00ffff | Hover states, highlights |
| Dark BG | #050a1a | Primary background |
| Dark BG Light | #0a0f2e | Secondary background |

## 🔤 Typography

- **Headings**: Orbitron, Rajdhani (fallback: monospace)
- **Body**: DM Sans, Outfit (fallback: sans-serif)
- **Font Weights**: 400, 500, 600, 700, 900

## ⚙️ Customization

### Update Personal Information
Edit the following in `index.html`:
- Name and title
- Location
- Email address
- Phone number
- LinkedIn profile URL
- Professional summary
- Education details
- Project information
- Skills

### Modify Colors
Update CSS variables in `styles.css`:
```css
:root {
    --primary-blue: #00a8ff;
    --ice-blue: #7df9ff;
    --cobalt: #0047ab;
    --neon-cyan: #00ffff;
    /* ... other colors */
}
```

### Adjust Particle Animation
In `script.js`, modify the `ParticleAnimation` class:
```javascript
this.particleCount = 50;  // Number of particles
particle.speedX = (Math.random() - 0.5) * 0.5;  // Speed
```

### Change Section Content
All content is in `index.html`. Simply edit the text within each section.

## 📝 Resume Download

The resume download button generates a text file with all important information. To customize:
1. Edit the `resumeContent` string in `script.js` (ResumeDownload class)
2. Or replace with a PDF file and update the download logic

## ✅ Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

*Note: Older browsers may not support backdrop-filter or CSS Grid*

## 🔧 Performance Tips

- The particle animation uses `requestAnimationFrame` for smooth 60fps performance
- CSS animations use GPU acceleration
- Images are loaded with lazy loading support
- Scroll events are throttled to prevent excessive calculations

## 🌟 Features Breakdown

### Particle Background Animation
- 50 animated particles with random blue shades
- Particles connect when within 100px of each other
- Smooth movement with boundary wrapping
- Responsive to window resizing

### Scroll Reveal
- Elements fade and slide up when scrolling into view
- Uses Intersection Observer API for performance
- Configurable threshold and root margin

### Navigation
- Smooth scrolling to sections
- Active link highlighting based on scroll position
- Mobile hamburger menu
- Sticky navbar with blur effect

### Forms
- Email form opens default mail client
- Form validation
- Success notification

## 📄 License

This portfolio is created for personal use. Feel free to customize and use it as your own.

## 📧 Contact

For questions or support with this portfolio:
- Email: harishchinnaraj2003@gmail.com
- Phone: +91 9344174752
- LinkedIn: linkedin.com/in/harish-c-90a002237

## 🎯 Future Enhancements

Potential improvements for future versions:
- Add more projects with descriptions
- Implement blog section
- Add dark/light theme toggle
- Integrate with backend for form submission
- Add animation for skills bar
- Add testimonials section
- PDF resume generation
- Project filtering and sorting

## 💡 Tips for Best Experience

1. **Best Viewed On**: Modern browsers with hardware acceleration
2. **Recommended Screen Size**: 1920x1080 or larger for desktop
3. **Mobile Optimization**: Tested and optimized for mobile viewing
4. **Internet Connection**: Not required (fully client-side)
5. **Accessibility**: Works with keyboard navigation

---

Made with ❤️ and code | 2026
