# 🚀 MASTER PROMPT: High-Fidelity Portfolio One-Day Build

# Project Role: Senior Frontend Developer & UI Specialist
Task: Create a high-fidelity 1-page portfolio based on provided reference images.

## 🎯 MISSION
Build a pixel-perfect, 1-page scrolling portfolio based on the **10 attached reference images**. The result must be professional, high-end editorial style, and 100% "Non-AI-Able" in terms of design quality.

## YOU MUST KNOW
Look at the 10 attached images. They represent the exact sequence from top to bottom. Follow the layout, spacing (white space), and image-clipping (capsules/ovals) 100% accurately.

## 🛠 TECH STACK & SETUP (TERMINAL FIRST)
You have full control over the terminal. Please execute these steps sequentially:
1. **Initialize:** `npm create vite@latest . -- --template react` (JSX only).
2. **Install Deps:** `npm install`.
3. **Tailwind v4:** `npm install tailwindcss @tailwindcss/vite`.
4. **Vite Config:** Configure `vite.config.js` to use the `@tailwindcss/vite` plugin.
5. **Project Structure:**
   - `src/components/` -> Modular components for each section (Navbar, Hero, Intro, etc.).
   - `src/constants/index.js` -> Store all text content and Unsplash image URLs here for easy editing.
   - `src/index.css` -> Global styles and Tailwind @theme.

## 🎨 DESIGN SYSTEM (INDEX.CSS)
Use Tailwind v4 `@theme` variables:
- **Background:** `#000000` (Pure Black). Support Light Mode via `.light` class (#FFFFFF).
- **Primary Accent:** `#FFB800` (Vivid Yellow/Amber).
- **Typography:** - Headings: Use 'Anton' or 'Bebas Neue' (Uppercase, Bold, Condensed).
  - Body: 'Inter' or 'Montserrat'.
- **Scroll:** Enable `scroll-behavior: smooth`.

## 📸 IMAGE & VISUAL INSTRUCTIONS
- **Image Source:** Use high-quality Unsplash URLs (keywords: fashion, editorial, studio, creative).
- **Reference Reading:** IMPORTANT. Look at the 10 attached images. They represent the exact sequence from top to bottom. Follow the layout, spacing (white space), and image-clipping (capsules/ovals) 100% accurately.
- **Capsule Shapes:** For sections 3 and 5, use `rounded-full` with specific aspect ratios (e.g., `aspect-[9/16]`) to mimic the oval/pill look.

## 🧩 SECTION BLUEPRINT (10 SECTIONS)
1. **Navbar (Fixed):** Sticky top, transparent/blur background. Include **Dark/Light Mode Toggle** on the right.
2. **Hero:** Huge background text, center cutout image, script font accent.
3. **Intro:** Split layout with double vertical images (rounded corners).
4. **Introduction:** Left-side capsule images, right-side text description.
5. **About Me:** Large header, left text, portrait on right.
6. **Education:** Horizontal pill-shaped image top-right, 3-column timeline bottom.
7. **Work Experience:** Clean text grid with studio/fashion images on the right.
8. **Project Portfolio:** 3-column horizontal gallery (rounded-xl).
9. **Latest Project:** Featured large section (60/40 split).
10. **Get In Touch:** 4-grid contact info with yellow icons.
11. **Thank You:** Bold finale layout mirroring the Hero vibe.

## ⚡ EXECUTION PROTOCOL
1. Start by setting up the environment via terminal.
2. Create the `index.css` with the custom theme and font imports.
3. Build the `constants/index.js` first so the content is organized.
4. Develop components one by one, ensuring each matches the reference image perfectly.
5. Ensure the Dark Mode toggle works by toggling the `.light` class on the `<html>` element.
6. Final Review: Check responsiveness and spacing consistency.