# Elite Cuts - Luxury Barbershop Website

A premium barbershop website with immersive 3D interactions, smooth animations, and a luxury design inspired by high-end grooming brands.

## 🚀 Features

### Core Features
- **Browse Services** - View all available grooming services with pricing
- **Explore Barbers** - Meet the expert barbers with ratings and specialties
- **3D Hairstyle Preview** - Interactive 3D head model with switchable hairstyles
- **AI Style Recommendations** - Get personalized hairstyle suggestions
- **Book Appointments** - Multi-step booking flow with calendar
- **Barber Availability** - View available time slots for each barber
- **User Authentication** - Register, login, and manage profile
- **My Bookings** - View and manage your appointments

### Design Features
- 🌙 **Dark Theme** - Elegant dark mode design
- 🔮 **Glassmorphism** - Modern glass-effect cards
- ✨ **Neon Accents** - Gold/amber accent highlights
- 🎭 **3D Hover Effects** - Interactive tilt animations
- 🌊 **Smooth Animations** - GSAP & Framer Motion powered
- 📱 **Fully Responsive** - Works on all devices

## 🛠️ Tech Stack

- **React 18** - UI Framework
- **Vite** - Build Tool
- **TailwindCSS** - Styling
- **Framer Motion** - Page transitions & animations
- **GSAP** - Hero animations & scroll effects
- **Three.js / React Three Fiber** - 3D hairstyle preview
- **React Router** - Navigation
- **Context API** - State management
- **Local Storage** - Data persistence

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Footer, Sidebar
│   ├── common/          # Button, Input, Modal, Loader
│   ├── salon/           # ServiceCard, BarberCard, BookingForm, Calendar
│   ├── preview/         # HairStyle3DViewer, HairStyleSelector
│   └── animations/      # PageTransition, ScrollReveal, Hover3D, etc.
├── pages/               # Home, Services, Barbers, HairPreview, Booking, etc.
├── context/             # AuthContext, BookingContext
├── hooks/               # useLocalStorage, useBookings, useAuth
├── routes/              # AppRoutes
└── utils/               # dateHelpers, localStorageHelpers, animationHelpers
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd luxury-barbershop
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📱 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero, services, barbers |
| Services | `/services` | All services with filtering |
| Barbers | `/barbers` | All barbers with profiles |
| 3D Preview | `/hair-preview` | Interactive hairstyle preview |
| Booking | `/booking` | Multi-step booking flow |
| My Bookings | `/my-bookings` | User's appointments (protected) |
| Profile | `/profile` | User profile management (protected) |
| Login | `/login` | User authentication |
| Register | `/register` | New user registration |

## 💾 Local Storage

All data is persisted in Local Storage:

- `elitecuts_user` - Current logged-in user
- `elitecuts_users` - Registered users list
- `elitecuts_bookings` - All bookings

## 🎨 Design System

### Colors
- **Primary**: Gold/Amber (#f59e0b)
- **Dark**: Navy/Slate (#0f172a - #020617)
- **Accents**: Neon gold glow effects

### Typography
- **Display**: Playfair Display (headings)
- **Body**: Inter (content)

### Components
- Glassmorphism cards with backdrop blur
- Neon glow buttons
- 3D tilt hover effects
- Floating animations

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📄 License

This project is for demonstration purposes.

---

Built with ❤️ using React, TailwindCSS, and Three.js
