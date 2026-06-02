# ⚡ Varun U. — Premium Semiconductor & Embedded Systems Engineering Portfolio

A world-class, premium, single-page portfolio website designed for a future semiconductor engineer, embedded systems developer, and deep-tech founder. Inspired by clean, state-of-the-art styling from Apple, Stripe, Linear, and NVIDIA Research.

---

## 🎨 Theme & Visual Architecture

Unlike typical dark "hacker" or neon developer templates, this portfolio is built with a **Bright Premium Technology** theme:
- **Core Background**: Warm White (`#FAFAFA`)
- **Card Surfaces**: Pure White (`#FFFFFF`) with precise microstrip-inspired dividers (`rgba(229,231,235,0.7)`)
- **Accents**: Electric Blue (`#2563EB`) representing active signal channels and Sky Blue (`#38BDF8`) for charge gates
- **Typography**: `Outfit` (Headings) for geometric circular layouts and `Inter` (Body) for crisp legibility

---

## 🚀 Key Interactive Systems (Vanilla JS Canvas Engines)

1. **Interactive Wafer Simulator (Hero Widget)**:
   - Dynamic 2D canvas drawing concentric silicon wafer grid structures and junction nodes.
   - Flowing logic charge carriers (cyan/blue electrons) traversing junctions and routing around grid intersections.
   - Hardware-accelerated 3D parallax depth shifting dynamically based on cursor coordinates.
   
2. **Unified "Signal Pulse" PCB Trace Engine**:
   - A full-body background `<canvas>` that automatically reads relative positions of core sections (**Hero ➔ Experience ➔ Research ➔ Projects ➔ Skills**).
   - Draws realistic 45-degree chamfered PCB traces connecting them all.
   - Moves glowing signal pulses along these traces to illustrate a cohesive "engineering journey."
   - Throttled using `requestAnimationFrame` and `IntersectionObserver` to execute only within active viewports (maintaining a **Lighthouse 95+** performance rating).

3. **Oscilloscope Waveform Renders (Featured Projects)**:
   - Renders animated wave systems in project headers: Combined Sinusoids (DOA Signal), High-Frequency transitions (Adaptive Energy), Square Steps (FPGA Voting registers), biological ECG spikes (Patient Cardiac monitoring), and Sawtooths.

4. **Interactive Neural Mesh (Contact Section)**:
   - A generative point network that creates visual interconnect lines when nodes float close to one another, dispersing on cursor hover to mimic active system buses.

5. **Self-Drawing Timeline & Chip Blueprint Selector**:
   - Vertical timeline microstrip tracks that draw their own length on scroll.
   - A skills dashboard representing physical "Chip architecture blocks" that sweep progress indicators when clicked.

---

## 📁 Repository Structure

- `index.html`: Core structural markup, SEO tags, responsive viewports, and inline SVG physical schematics (GaN HEMT field plate cross-sections and securing comparator networks).
- `style.css`: Design tokens, layout grids, animations, glassmorphic headers, and media breakpoints.
- `app.js`: Wafer simulators, background signal traces, timelines, card tilt matrices, and magnetic CTA hooks.
- `.gitignore`: Configured to exclude system/IDE temporary files from tracking.

---

## 💻 Running Locally

Since this site is built purely on lightweight, static standards, you do not need to install complex dependencies:

### Quick Run
Simply double-click `index.html` to open the portfolio immediately in any web browser.

### Development Server (Recommended)
Launch a local development server for instant hot-reloads:

**Python**:
```bash
python -m http.server 8000
```
Open `http://localhost:8000` in your web browser.

**Node.js (Browser-Sync)**:
```bash
npx browser-sync start --server --files "*.html, *.css, *.js"
```

---

## ⚡ Deployment using Vercel

This portfolio is fully optimized for instant deployments on **Vercel**:
1. Push this code repository to GitHub (e.g., as `varun-portfolio`).
2. Go to [Vercel Dashboard](https://vercel.com) and click **Add New ➔ Project**.
3. Import the `varun-portfolio` repository.
4. Keep standard configurations (Framework Preset: **Other**, Build/Output: default root `./`).
5. Click **Deploy**. Vercel will compile and host the static portfolio on a global edge CDN with automatic SSL encryption.
