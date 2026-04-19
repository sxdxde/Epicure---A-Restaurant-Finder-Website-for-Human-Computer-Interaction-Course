# 🍽️ Epicure — A Restaurant Finder Website

> *"Where Every Meal Becomes a Memory"*

A sophisticated restaurant discovery and booking web application built as part of an **end-semester Human-Computer Interaction (HCI) course project**. Epicure applies rigorous HCI principles at every level of design — from affordance and Gestalt psychology to universal design and Cialdini's persuasion framework.

---

## 📸 Preview

| Landing Page | Search & Discover | Restaurant Detail |
|---|---|---|
| Interactive 3D Globe Hero | Real-time cuisine filters | Tabs, carousel, reservation wizard |

---

## 🧠 HCI Principles Implemented

Epicure comprehensively covers the full breadth of HCI theory from the course:

| Framework | Principles Applied |
|---|---|
| **Shneiderman's 8 Golden Rules** | S1–S8 (Consistency, Shortcuts, Feedback, Closure, Reversal, Error Prevention, Locus of Control, STM Reduction) |
| **Nielsen's 10 Heuristics** | N1–N10 (Visibility, Real-world match, User control, Consistency, Error prevention, Recognition, Flexibility, Minimalism, Recovery, Documentation) |
| **Norman's 6 Design Principles** | Visibility, Feedback, Constraints, Mapping, Consistency, Affordance |
| **Gestalt Psychology** | Common Region, Proximity, Similarity, Figure/Ground, Continuity, Closure, Common Fate, Symmetry |
| **Universal Design** | All 7 principles — Equitable Use, Flexibility, Simplicity, Perceptible Info, Tolerance for Error, Low Effort, Size & Space |
| **Design Laws** | Fitts', Hick's, Miller's 7±2, Primacy/Recency, Zipf, Jakob's, Tesler's, Raskin's 3 Laws, Pareto, Power Law of Practice |
| **Cialdini's Persuasion** | Social Proof, Authority, Scarcity, Commitment, Liking, Reciprocity |
| **Web Usability (Krug)** | All 10 principles — Don't Make Me Think, White Space, Feature Exposure, Conventions, etc. |
| **Interaction Styles** | Command Language (shortcuts), Form Fill-In, Menu Selection, Direct Manipulation, Natural Language (chatbot) |
| **User Support** | Wizards, Context-sensitive help, Adaptive help, Multi-mode documentation |
| **Psychology** | Aesthetic Usability Effect, Von Restorff, Visceral Reactions, Dual-Coding, Mental Models, Skeuomorphism, Color Psychology |

---

## ✨ Key Features

### 🌍 Interactive Globe Navigation
- Rotating 3D globe with clickable city markers
- Clicking a city (e.g. Dubai) filters results to that region's cuisine
- City provenance banner with one-click filter clear

### 🔍 Smart Search & Discovery
- Real-time cuisine, price, and rating filters
- Grid / List view toggle
- Progressive disclosure: 6 cards initially → "Discover More" reveals rest with blurred ghost preview (Hick's Law)

### 🍴 Restaurant Detail Pages
- Hero image carousel with left/right navigation
- Tab navigation: Overview, Menu, Reviews, Hours
- Open/Closed indicator (green/red dot)
- Scarcity badges: "Only 3 tables left tonight"

### 📅 Reservation Wizard
- 3-step wizard: Party Size → Date & Time → Confirmation
- Back navigation on every step (S5 Reversal)
- Clear step indicator (N1 Visibility of System Status)

### 💳 Deals & Claim Deal Modal
- Flash, Weekend, Lunch, Members deal categories
- Claim Deal modal with form validation
- Unique claim code generated on success (S4 Closure)

### ❤️ Favourites System
- One-click heart toggle on cards and detail pages
- Persisted to `localStorage` — survives page refresh
- Navbar badge with count updates instantly

### ✍️ Authenticated Reviews
- Write a Review panel (visible only when signed in)
- Interactive star picker with hover preview
- 1000-character limit with live counter
- Minimum 20-character validation

### 👤 User Session Management
- Sign In via Email + visible password, Google OAuth, or Phone OTP
- `sessionStorage`-based session (clears on tab close)
- Navbar dynamically replaces "Sign In" with user avatar + name
- User dropdown: Saved Restaurants, Sign Out

### 🔤 Global Font Size Controls
- A− / A+ buttons in the navbar
- Adjusts root `font-size` from 14px to 24px (1px steps)
- Persisted in `sessionStorage` — survives navigation

### ⌨️ Keyboard Shortcut System
- Press `?` anywhere for the shortcut overlay
- `/` focuses search; `g d` goes to Deals; `g f` to Favourites; `Esc` closes modals
- Fully customizable — shortcuts saved to `localStorage`

### 🤖 Chatbot Assistant
- Rule-based NL chatbot in bottom-right corner
- Always available, never intrusive (SP3 Unobtrusiveness)
- Graceful fallback to Docs page

### 📚 Help & Documentation Page
- Task-based documentation (not system-architecture-based)
- Getting Started guide for new users
- Full feature reference for advanced users

### 🌐 Accessibility (Universal Design)
- Skip navigation link (`sr-only focus:not-sr-only`)
- All icon buttons have `aria-label`
- `aria-live="polite"` on result count
- `role="tab"`, `role="tablist"`, `role="tabpanel"` on restaurant tabs
- Alt text on all images
- Keyboard focusable all interactive elements
- Color is never the sole differentiator

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **TypeScript** | Type safety |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Utility-first styling |
| **React Router v6** | Client-side routing |
| **Lucide React** | Icon library |
| **Three.js / React-Three-Fiber** | 3D interactive globe |
| **localStorage** | Favourites persistence |
| **sessionStorage** | User session + font size preference |

---

## 📁 Project Structure

```
RestaurantFinderApp/
├── src/
│   ├── components/
│   │   ├── auth/           # AuthModal (email/Google/phone sign-in)
│   │   ├── layout/         # Navbar, Footer
│   │   ├── restaurant/     # ReservationWizard, ClaimDealModal
│   │   ├── search/         # RestaurantCard, FilterBar, ShowMoreGrid
│   │   └── ui/             # Button, Badge, StarRating, Toast
│   ├── context/
│   │   ├── FavouritesContext.tsx   # localStorage-backed favourites
│   │   ├── UserSessionContext.tsx  # sessionStorage-backed auth
│   │   └── ToastContext.tsx        # Global toast notifications
│   ├── data/
│   │   ├── restaurants.ts  # 12 restaurant records with full data
│   │   └── cities.ts       # Globe city → cuisine type mapping
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   ├── SearchPage.tsx
│   │   ├── RestaurantPage.tsx
│   │   ├── DealsPage.tsx
│   │   ├── ReviewsPage.tsx
│   │   ├── AwardsPage.tsx
│   │   ├── FavouritesPage.tsx
│   │   └── DocsPage.tsx
│   ├── types/              # TypeScript interfaces
│   └── App.tsx             # Routes + context providers
├── epicure_hci_report.tex  # Full HCI report (LaTeX source)
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/sxdxde/Epicure---A-Restaurant-Finder-Website-for-Human-Computer-Interaction-Course.git

# Navigate to the app directory
cd "Epicure---A-Restaurant-Finder-Website-for-Human-Computer-Interaction-Course/RestaurantFinderApp"

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

---

## 📄 HCI Report

The full LaTeX source for the HCI design report is available at [`epicure_hci_report.tex`](./epicure_hci_report.tex).

To compile to PDF:
1. Upload to [Overleaf](https://overleaf.com) (recommended — all packages pre-installed)
2. Or compile locally: `pdflatex epicure_hci_report.tex` (requires full TeX Live)

The report covers:
- Every HCI principle mapped to a specific, unique Epicure feature
- 16:9 screenshot placeholders for each major section
- Full compliance checklist (Phase 1–10)
- Case study connections to famous real-world examples
- Visual design analysis

---

## 📋 Design Checklist Compliance

- ✅ All 8 Shneiderman Golden Rules
- ✅ All 10 Nielsen Heuristics
- ✅ All 6 Norman Design Principles
- ✅ All 8 Gestalt Principles
- ✅ All 7 Universal Design Principles
- ✅ All 10 Design Laws (L1–L10)
- ✅ All 6 Cialdini Persuasion Principles
- ✅ All 5 Interaction Styles
- ✅ All 10 Web Usability Guidelines
- ✅ All 6 User Support approaches

---

## 👤 Author

**Sudarshan Sudhakar**  
End-Semester Human-Computer Interaction Project  

---

## 📜 License

This project is submitted as academic coursework. All restaurant data is fictional and generated for demonstration purposes.
# Epicure---A-Restaurant-Finder-Website-for-Human-Computer-Interaction-Course
