# ParidhiOS — Interactive Portfolio & Knowledge Network

A clean, distraction-free OS-inspired portfolio for **Paridhi Gupta** (B.Tech CSE, NIT Delhi), featuring:
- **Dual Navigation:** Classic Desktop Icons + Center Portfolio Card + Interactive **React Flow Knowledge Network**.
- **Dark & Light Mode Toggle:** Switch effortlessly from the bottom Taskbar (`Dark` / `Light`).
- **Neon Afterglow Cursor Trail:** Smooth fading neon tail effect while navigating (toggleable via **Glow Trail** in the Taskbar).
- **Embedded Project Links:** Direct access to GitHub repos and the deployed **Sanskriti Setu** live app (`https://sanskriti-setu-h5hi.onrender.com`).

---

## How to Add Your Profile Picture

1. Place your photo file (for example, `paridhi.jpg` or `me.png`) inside the `public/` folder:
   ```
   paridhi-os-portfolio/public/paridhi.jpg
   ```
2. Open `src/data/portfolioData.js` and find the `📸 ADD YOUR PROFILE PICTURE HERE` comment inside `PROFILE`.
3. Update `avatarPath`:
   ```js
   avatarPath: '/paridhi.jpg',
   ```
   *(Make sure to keep the leading `/`.)*

---

## Run Locally & Deploy on Vercel

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Push to GitHub and import into [vercel.com](https://vercel.com) — `vercel.json` automatically configures Vite and SPA routing.
