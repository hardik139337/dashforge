# DashForge - Premium Admin Dashboard Template

A production-ready, beautifully designed admin dashboard template built with **Next.js 15**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Features

- **Modern Tech Stack** - Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4
- **Dashboard Overview** - Stat cards with trend indicators, revenue bar chart, recent orders table, top products list
- **Users Management** - Searchable, filterable user table with pagination and action buttons
- **Settings Page** - Profile editor, notification preferences with toggle switches, security section with 2FA
- **Authentication Pages** - Professional login and register pages with social auth buttons
- **Collapsible Sidebar** - Dark sidebar with smooth collapse animation, responsive on mobile
- **Header Bar** - Search, notification dropdown, user avatar dropdown menu
- **Responsive Design** - Fully responsive from mobile to desktop
- **Clean Code** - Well-structured, TypeScript-first, easy to customize and extend
- **Zero External Dependencies** - No UI library bloat. Only React, Next.js, and Tailwind CSS

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | `/dashboard` | Overview with stats, charts, tables |
| Users | `/dashboard/users` | User management with search, filters, pagination |
| Settings | `/dashboard/settings` | Profile, notifications, security settings |
| Login | `/login` | Email/password login with social auth |
| Register | `/register` | Account creation with validation |

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/hardik139337/dashforge.git

# Navigate to the project directory
cd dashforge

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
dashforge/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout
│   │   ├── globals.css             # Global styles + Tailwind
│   │   ├── page.tsx                # Redirect to /dashboard
│   │   ├── login/page.tsx          # Login page
│   │   ├── register/page.tsx       # Register page
│   │   └── dashboard/
│   │       ├── layout.tsx          # Dashboard shell (sidebar + header)
│   │       ├── page.tsx            # Dashboard overview
│   │       ├── users/page.tsx      # Users management
│   │       └── settings/page.tsx   # Settings page
│   ├── components/
│   │   ├── Sidebar.tsx             # Collapsible sidebar navigation
│   │   ├── Header.tsx              # Top header bar
│   │   └── StatusBadge.tsx         # Reusable status badge
│   └── lib/
│       └── data.ts                 # Mock data
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

## Customization

### Colors

The primary color scheme uses Indigo. You can customize it in `src/app/globals.css` by modifying the `@theme` block:

```css
@theme {
  --color-primary-500: #6366f1;
  --color-primary-600: #4f46e5;
  /* ... */
}
```

### Adding Pages

1. Create a new folder under `src/app/dashboard/`
2. Add a `page.tsx` file
3. Add a nav item in `src/components/Sidebar.tsx`

## Pricing

**$99 one-time purchase** - No subscriptions, no hidden fees.

Includes:
- Full source code with TypeScript
- All pages and components shown in the demo
- Lifetime access to updates
- Use in unlimited personal and commercial projects

## License

Commercial license. Purchase required for use in production projects.

---

Built with care by [Hardik Patoliya](https://github.com/hardik139337).
