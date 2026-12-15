# Amal Chandran — Portfolio v2

Light, editorial portfolio built with **Vite + React + TypeScript**, **Three.js via React Three Fiber/drei**, **Tailwind CSS v4**, **Motion** and **Lenis**. Type: Instrument Serif + Space Grotesk.

- Hero: draggable 3D ring of project cards orbiting the portrait (portrait lives inside the scene, so cards pass in front and behind)
- Footer: instanced dot field that ripples from the pointer
- Stacking service cards, scroll-opening project windows, draggable sticker toolbox, testimonial note stack, café-menu pricing, cursor-following journal previews
- Reduced-motion and no-WebGL fallbacks; 3D pauses when off-screen

```bash
npm install
npm run dev      # local
npm run build    # outputs dist/
```

v1 (static GSAP + Zdog) lives in karthiknair379/amal-portfolio (tag `v1`).
