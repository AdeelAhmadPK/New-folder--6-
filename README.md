# Semantics X - E-E-A-T Audit Dashboard

A modern, production-grade SEO SaaS dashboard built with Next.js, React, and Tailwind CSS. This dashboard provides comprehensive E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) technical audit capabilities.

## Features

- 🎨 **Modern UI/UX** - Clean, professional SaaS design matching SemanticsX
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- 🔍 **E-E-A-T Audit** - Comprehensive website analysis tool
- 🎯 **URL Validation** - Smart URL input validation
- ⚡ **Fast Performance** - Optimized with Next.js 14
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 📊 **Results Dashboard** - Beautiful results visualization

## Tech Stack

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **PostCSS** - CSS processing

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── dashboard/
│   │   └── e-e-a-t-audit/
│   │       └── page.tsx      # E-E-A-T Audit page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   ├── AuditCard.tsx         # Main audit input card
│   ├── AuditResults.tsx      # Results display component
│   ├── EmptyState.tsx        # Empty state component
│   ├── Header.tsx            # Top header bar
│   ├── MobileMenu.tsx        # Mobile navigation menu
│   └── Sidebar.tsx           # Left sidebar navigation
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## Key Components

### Sidebar
- Collapsible navigation sections
- Active state highlighting
- All SEO tool categories

### Header
- Breadcrumb navigation
- Search functionality
- Notification bell

### AuditCard
- Gradient design (blue to purple)
- URL input with validation
- Affiliate Site Mode toggle
- Analyze button with loading state

### AuditResults
- Overall E-E-A-T score visualization
- Breakdown by category (Expertise, Experience, Authoritativeness, Trustworthiness)
- Issues list with severity levels

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```js
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Navigation
Update the `navigation` array in `components/Sidebar.tsx` to add/modify menu items.

## Building for Production

```bash
npm run build
npm start
```

## Next Steps

- [ ] Add backend API integration for real audit analysis
- [ ] Implement E-E-A-T scoring algorithm
- [ ] Add more detailed results breakdown
- [ ] Create additional dashboard pages
- [ ] Add user authentication
- [ ] Implement data persistence

## License

MIT

