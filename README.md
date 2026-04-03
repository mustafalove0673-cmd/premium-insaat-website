# Premium İnşaat - Ultra Modern Construction Company Website

A premium, visually-stunning Next.js website for a construction company with advanced animations, cyber effects, and enhanced user experience.

## 🚀 Features

- **Modern Design**: Editorial + Glassmorphism style with dark theme
- **Advanced Animations**: 
  - Cyber rain background effect
  - Torch/flame animations
  - Floating particles and sparkles
  - Light orbs and scanning effects
  - Parallax scrolling
- **Interactive Components**:
  - Full-screen hero with animated trust indicators
  - Rich services section with hover effects
  - Advanced projects showcase with auto-play slider
  - Small square testimonial cards
  - Dynamic stats display
- **Responsive Design**: Mobile-first approach with sticky footer
- **Performance**: Optimized with Next.js 16 and Turbopack
- **SEO**: Schema.org JSON-LD, Open Graph, Twitter Cards

## 🛠️ Tech Stack

- **Framework**: Next.js 16.1.3 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: shadcn/ui (New York style)

## 📦 Installation

```bash
# Install dependencies
bun install

# Run development server
bun run dev

# Build for production
bun run build

# Start production server
bun run start
```

## 📁 Project Structure

```
my-project/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main page with all sections
│   │   ├── layout.tsx        # Root layout
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   └── ui/               # shadcn/ui components
│   └── lib/
│       └── db.ts             # Database client
├── public/
│   └── images/
│       └── projects/         # Project images
├── prisma/
│   └── schema.prisma         # Database schema
└── package.json
```

## 🎨 Key Sections

1. **Hero Section**: Full-screen with parallax, torch animation, and trust indicators
2. **About Section**: Simple, clean design with large numbers
3. **Services Section**: Rich content with 4 service cards and hover effects
4. **Projects Showcase**: Advanced slider with lights, scanning effects, and auto-play
5. **Stats Section**: Dynamic layout with progress bars
6. **Testimonials**: Small square cards at bottom
7. **Contact Section**: Form with WhatsApp integration
8. **Footer**: Complete footer with links and info

## 🔧 Deployment

### Vercel (Recommended)

1. Push this code to GitHub
2. Import repository in Vercel
3. Configure build settings:
   - **Build Command**: `bun run build`
   - **Output Directory**: `.next`
   - **Install Command**: `bun install`
4. Deploy!

### Environment Variables

No environment variables required for basic functionality.

## 📱 Contact Features

- WhatsApp integration for direct messaging
- Phone number clicking
- Contact form with WhatsApp redirect

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

© 2025 Premium İnşaat. All rights reserved.

---

Built with ❤️ using Next.js, Tailwind CSS, and Framer Motion
