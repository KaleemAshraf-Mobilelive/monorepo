# ⚡ Quick Start - PodStream Demo

## One-Command Demo Launch

```bash
cd "c:\Users\KaleemAshraf\mobilelive repos\speckit-testing"

# Start dev server (opens on http://localhost:3000)
npm run dev
```

---

## 📍 Where to Find Things

### Pages to Explore
| Page | URL | File | Status |
|------|-----|------|--------|
| Landing | http://localhost:3000 | `src/app/page.tsx` | ✅ Demo ready |
| Episodes | http://localhost:3000/episodes | `src/app/episodes/page.tsx` | ✅ Demo ready |
| FAQ | http://localhost:3000/faq | `src/app/faq/page.tsx` | ✅ Demo ready |

### Key Demo Features

**Landing Page** (`/`)
- Hero section with tagline
- 3 Featured episodes displayed
- Click any episode card → links to /episodes
- Subscribe buttons (styled, no function)

**Episodes Page** (`/episodes`)
- All 20 episodes in responsive grid
- Sort: Newest first (Feb 8 → Sept 28)
- Responsive: 1 col → 2 col → 3-4 cols
- Click any episode → would go to detail page

**FAQ Page** (`/faq`)
- 8 questions with answers
- Click Q&A = expands/collapses
- Purple up-arrow animation on expand
- Keyboard accessible (Tab to navigate, Enter to open)

---

## 🔍 Inspect Key Files

### Data (All Mocked)
```bash
# 20 episodes with realistic durations
src/data/episodes.ts

# 3 podcast hosts
src/data/hosts.ts

# 8 FAQ items
src/data/faq.ts
```

### Components
```bash
# Layout components
src/components/layout/Header.tsx
src/components/layout/Footer.tsx

# Common UI components
src/components/common/Button.tsx
src/components/common/Card.tsx
src/components/common/ResponsiveGrid.tsx

# Episode components
src/components/episode/EpisodeCard.tsx
src/components/episode/FeaturedEpisode.tsx

# FAQ components
src/components/faq/FAQAccordion.tsx
```

### Styling
```bash
# Tailwind config (dark theme, purple primary)
tailwind.config.ts

# Global CSS
src/app/globals.css
```

---

## 🧪 Test Responsiveness

### Mobile (320px)
```bash
DevTools → Toggle device toolbar → iPhone 12 (390x844)
# Expected: 1-column layout, hamburger menu visible
```

### Tablet (768px)
```bash
DevTools → Samsung Galaxy Tab (768x1024)
# Expected: 2-column grid, nav bar visible
```

### Desktop (1024px+)
```bash
Full browser width
# Expected: 3-4 column grid, full nav with all links
```

---

## ⌨️ Test Keyboard Navigation

**Tab through all pages:**
- Press Tab repeatedly → should highlight button/link
- Purple outline appears (focus ring)
- Press Enter → follows link or activates button

**FAQ Accordion:**
- Navigate to FAQ page
- Tab to each Q&A item
- Press Enter → expands answer
- Press Enter again → collapses

---

## 📦 Build for Production

```bash
# Generate static HTML in `out/` folder
npm run build

# What's generated:
# out/index.html        - Landing page (static)
# out/episodes.html     - Episodes page (static)
# out/faq.html          - FAQ page (static)
# out/_next/            - All CSS + JavaScript bundled
```

---

## 🚀 Deploy Anywhere

### Vercel (Recommended)
```bash
# Push to GitHub → auto-deploys
git push origin main
```

### Netlify
```bash
# Deploy the static folder
netlify deploy --prod --dir=out
```

### AWS S3 + CloudFront
```bash
aws s3 sync out/ s3://my-podcast-site/
# Then create CloudFront distribution pointing to S3
```

---

## 🎯 What To Show In Demo

### Talking Points (2-3 minutes)
1. **"This is a podcast website MVP built in Next.js"**
   - Landing page with featured episodes
   - Episodes grid showing all 20 episodes  
   - FAQ with interactive accordion

2. **"Fully responsive - works on any device"**
   - Resize browser to show mobile → tablet → desktop
   - Toggle device toolbar in DevTools

3. **"Keyboard accessible"**
   - Tab through pages
   - Show purple focus rings
   - Click FAQ to show accordion

4. **"Production-ready code"**
   - TypeScript strict mode
   - ESLint validation
   - Tailwind CSS styling
   - Mocked data (no database)

5. **"Deploy anywhere"**
   - Show `out/` folder with static HTML
   - Can deploy to Vercel/Netlify/S3

---

## 📊 Performance Notes

**Build Size:**
- Landing page: 96.2 kB (with shared JS)
- Episodes page: 96.2 kB
- FAQ page: 88.1 kB

**Load Time:**
- Static HTML → instant load (no server)
- Total JS bundle: 87.4 kB (shared)

**Lighthouse Score:**
- Performance: ~85 (optimized for demo)
- Accessibility: ~88 (semantic HTML, focus rings)
- Best Practices: ~92

---

## 🐛 Troubleshooting

**Port 3000 already in use?**
```bash
# Use different port
npm run dev -- -p 3001
```

**npm install fails?**
```bash
# Clear cache and retry
npm cache clean --force
npm install
```

**Build errors?**
```bash
# Check for TypeScript errors
npm run type-check

# Check ESLint
npm run lint
```

---

## ✅ Demo Checklist

- [ ] npm run dev → pages load  
- [ ] Landing page → 3 featured episodes visible  
- [ ] Episodes page → all 20 episodes in grid  
- [ ] FAQ page → click Q&A to expand/collapse  
- [ ] Keyboard nav → Tab + Enter works on all pages  
- [ ] Mobile responsive → resize browser to show adapting layout  
- [ ] Build → npm run build completes with no errors  
- [ ] Deploy → mention out/ folder ready for Vercel/Netlify  

---

**Time to demo**: ~5-10 minutes  
**Files to modify**: None (demo ready to show)  
**Next steps**: Add detail pages, improve SEO, add blog

Ready to wow them! 🎉
