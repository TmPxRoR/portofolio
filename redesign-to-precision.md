# 🎯 MISSION: 100% FIDELITY REDESIGN (EDITORIAL FASHION STYLE)

The current layout is too "standard." We need to shift to a high-end editorial look. Follow these strict visual rules to match the reference images 100%.

## 1. TYPOGRAPHY & HIERARCHY (THE "LOUD" LOOK)
- **Hero Section:** The word "PORTFOLIO" must be massive (text-9xl or more), z-index behind the person. 
- **Font Face:** Use 'Anton' (Uppercase) for all big headers. Use a handwritten script font (e.g., 'Brittany Signature' via Google Fonts) for the word "Creative" or "For your attention".
- **Contrast:** Ensure thin body text (Inter, light 300) contrasts with the ultra-bold headers.

## 2. IMAGE MASKING & COMPOSITION
- **Cutout Effect:** For the Hero and Thank You sections, the person image MUST have no background (PNG) and sit ON TOP of the large background text.
- **Capsule/Oval Masks:** In 'Introduction' and 'Education', don't just use rounded corners. Use `aspect-[9/16]` and `rounded-full` to create vertical pill shapes.
- **Image Content:** Use Unsplash keywords: "High fashion model studio," "Editorial photography," "Minimalist streetwear."

## 3. NAVBAR & INTERACTIVE ELEMENTS
- **Navbar:** Must be ultra-minimalist. Link names in small caps.
- **Toggle Mode:** Use the specific pill-shaped toggle from the reference. Smooth transition between #000 (Dark) and #FFF (Light).
- **Buttons:** "Learn More" buttons must be pill-shaped, solid yellow (#FFB800), with a black arrow icon inside a circle.

## 4. SPECIFIC SECTION FIXES
- **Introduction:** Two vertical pill images on the left, bold text and description on the right. High whitespace.
- **Work Experience/Education:** Use a 3-column grid but with "staggered" heights or unique image placements to avoid looking like a generic grid.
- **Latest Project:** 60/40 split. Use a large vertical image that breaks the grid slightly.

## 5. TECHNICAL REQUIREMENT
- Use Tailwind CSS `group-hover` for image zoom effects.
- Implement Framer Motion for "fade-in-up" staggered animations on every section scroll.
- Ensure the #FFB800 Yellow is used ONLY for highlights, not for large backgrounds.