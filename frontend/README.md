# QuestWell Frontend

A community-focused platform connecting Quest Creators with Quest Takers, featuring AI-powered mental wellness support.

## 🌟 Key Features

- **Quest Marketplace**: Browse and post tasks with payment tracking
- **AI Therapist**: 24/7 emotional support and motivation
- **Progress Dashboard**: Track earnings, completed quests, and growth
- **Community-Focused**: Warm, supportive design for struggling individuals
- **Mobile-First**: Fully responsive across all devices

## 🛠️ Tech Stack

- **React 18** with **TypeScript**
- **Tailwind CSS** for styling
- **React Router v6** for navigation
- **Lucide React** for icons
- **Recharts** for data visualization
- **Vite** for blazing-fast development

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── common/         # UI components (Button, Input, Card)
│   ├── layout/         # Layout components (Header, Footer)
│   └── features/       # Feature components (QuestCard, ChatMessage)
├── pages/              # Page components (11 pages)
├── hooks/              # Custom React hooks
├── context/            # React Context providers
├── types/              # TypeScript type definitions
├── utils/              # Utility functions and constants
└── styles/             # Global styles
```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎨 Design Philosophy

QuestWell is **NOT** like corporate platforms (Upwork, Fiverr). It's designed for:

- Unemployed graduates seeking income and motivation
- NGO workers organizing community projects
- Students earning through digital tasks

**Core Differences:**

- Warm, hopeful colors (purple/pink gradients)
- Community-focused language ("Quests" not "jobs")
- AI mental health support front and center
- Encouraging, empathetic tone throughout

## 📱 Pages

1. **Landing** - Introduction and signup CTA
2. **Signup Choice** - Choose role (Quest Taker/Creator)
3. **Signup** - Role-specific registration form
4. **Login** - User authentication
5. **Browse Quests** - Search and filter available quests
6. **Quest Detail** - Detailed quest view with apply button
7. **Create Quest** - Multi-step quest posting form
8. **AI Chat** - 24/7 AI therapist conversation
9. **Dashboard** - Earnings, stats, and charts
10. **Profile** - User profile with completed work
11. **Settings** - Account and notification preferences

## 🎯 Target Users (Personas)

- **Karma** (23, unemployed): Needs income + motivation
- **Sonam** (29, NGO worker): Organizing volunteers
- **Tashi** (20, student): Earning through digital tasks

## 🔗 Backend Integration

Currently using mock data. Backend API endpoints will be:

- `/api/auth` - Authentication
- `/api/quests` - Quest CRUD operations
- `/api/users` - User profiles
- `/api/chat` - AI chat integration
- `/api/payments` - Payment tracking

## 📄 License

Private - QuestWell Platform © 2026
