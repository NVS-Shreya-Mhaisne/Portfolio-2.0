# Creative Developer Portfolio 2.0

A premium, interactive personal portfolio website designed with a tactile **scrapbook collage / workspace bulletin board** aesthetic. This portfolio showcases web engineering skills with playful, hand-drawn elements, draggable widgets, customized layouts, and micro-interactions.

---

## ✦ Key Features

### 1. Global Custom `{}` Curly Braces Cursor
- Replaces the default browser pointer on desktop layouts with a custom styled `{ . }` bracket indicator.
- **Pinch on Click**: Braces squeeze together tightly `{}` on mouse down.
- **Expand on Hover**: Braces expand outward to frame hover targets and highlight in theme-matching pink `{   }`.

### 2. Draggable Bulletin Board (Contact Page)
- An interactive corkboard workspace containing draggable components:
  - **Draggable Post-it Form**: A working contact form styled like a sticky note.
  - **Paper Airplane Success Animation**: Submitting the form initiates a flight animation across the screen followed by a handwritten confirmation.
  - **Draggable Lined Index Card**: Styled like a ruled legal pad pinned with a custom vector Pushpin.
  - **Draggable Polaroid Social Card**: Draggable card with custom tape labels linking to GitHub, LinkedIn, and Email.
  - **Secret Drag Easter Eggs**: Dragging the form card to the top-right corner reveals a secret steaming coffee sticker (☕ *"found coffee!"*); dragging the Polaroid card to the bottom-left corner reveals a compiler bug sticker (🐛 *"found bug!"*).

### 3. Dual-View Projects Section
- **Stacked View**: A high-fidelity card-fanning transition sequence powered by GSAP and ScrollTrigger.
- **Grid View (Default)**: An instant scrapbook grid showing all projects at once, optimized for quick scanning.
- Dynamic layout toggle that safely hooks and unhooks ScrollTrigger bindings on the fly.

### 4. Collage Hero Layout (Home Page)
- Floating card tags that stagger in with gentle float and sway motion.
- Drag-and-snap spring mechanics on card tags using Framer Motion.
- Background workspace stickers including a floating pink sticky memo and sketchy pencil graphics.

---

## 🛠️ Tech Stack

- **Framework**: React.js (Vite template)
- **Styling**: Tailwind CSS & Vanilla CSS custom utilities (e.g. `.ruled-paper`, `.tape-effect`)
- **Animations & Physics**: Framer Motion (Spring physics, drag detection, and gesture bindings)
- **Scroll Sequence**: GSAP (GreenSock Animation Platform) & ScrollTrigger
- **Icons**: React Icons / custom inline SVGs

---

## 🚀 Getting Started

To run the project locally on your system:

### 1. Clone the repository
```bash
git clone https://github.com/NVS-Shreya-Mhaisne/Portfolio-2.0.git
cd Portfolio-2.0
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

---

## 📄 License
This project is licensed under the MIT License - feel free to use and modify it for your own personal space!
