# PodStream - MVP Demo

A modern podcast website built with **Next.js 14**, **React 18**, **TypeScript**, and **Tailwind CSS**.

## 🎯 Features

- ✨ Landing page with featured episodes
- 📻 Episodes index with 20 mocked episodes
- ❓ Interactive FAQ accordion
- 📱 Fully responsive (mobile-first design)
- ♿ Accessible components (keyboard navigation, ARIA labels)
- ⚡ Lightning-fast static site generation
- 🎨 Beautiful modern UI with Tailwind CSS

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Production Build

```bash
# Build for static export
npm run build

# Output files ready for deployment in `out/` directory
```

## 📄 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production (static export) |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Check TypeScript types |
| `npm run test` | Run Jest unit tests |

## 📁 Project Structure

```
src/
├── app/              # Next.js app router pages
│   ├── page.tsx      # Landing page
│   ├── layout.tsx    # Root layout
│   ├── episodes/     # Episodes index page
│   ├── faq/          # FAQ page
│   └── globals.css   # Global styles
├── components/       # React components
│   ├── layout/       # Header, Footer
│   ├── common/       # Button, Card, Grid
│   ├── episode/      # Episode cards
│   └── faq/          # FAQ accordion
├── data/             # Mocked data
│   ├── episodes.ts   # 20 episodes
│   ├── hosts.ts      # Podcast hosts
│   └── faq.ts        # FAQ items
├── lib/              # Utilities
│   ├── constants.ts  # App constants
│   └── utils.ts      # Helper functions
└── types/            # TypeScript interfaces
    └── index.ts      # Type definitions
```

## 🏗️ Tech Stack

- **Framework**: Next.js 14 (Static Site Generation)
- **UI Framework**: React 18
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3
- **Deployment**: Static HTML (Vercel, Netlify, S3)

## 📱 Responsive Design

- **Mobile**: 320px and up
- **Tablet**: 768px and up  
- **Desktop**: 1024px and up

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize the primary purple color and other theme values.

### Content
- Episodes: `src/data/episodes.ts`
- Hosts: `src/data/hosts.ts`
- FAQ: `src/data/faq.ts`

### Navigation
Edit `src/lib/constants.ts` to update navigation items and site metadata.

## 📦 Dependencies

- **React & Next.js**: UI framework
- **Tailwind CSS**: Styling
- **TypeScript**: Type safety

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Push to GitHub
git push origin main

# Vercel auto-deploys on push
```

### Netlify

```bash
# Build
npm run build

# Deploy the `out/` directory
```

### AWS S3 + CloudFront

```bash
npm run build
aws s3 sync out/ s3://your-bucket-name/
```

## 📄 License

MIT License - See LICENSE file for details

## 📧 Contact

Have questions? [Contact us](https://podstream.dev/contact)

---

**Built with ❤️ for the web development community**
