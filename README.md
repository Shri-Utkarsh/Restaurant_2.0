# Rollin - Modern Restaurant Application

A premium, high-performance restaurant frontend application built with React.js, featuring smooth animations, dynamic filtering, and a seamless ordering experience.

## ✨ Key Features

- **🎬 Engaging Intro Animation**: A custom "curtain-raise" splash screen with brand reveal on initial load.
- **🎨 Modern Aesthetics**: Vibrant, food-themed color palette with glassmorphism and soft shadows.
- **📱 Fully Responsive**: Optimized layout for all devices, including mobile-specific UI like the Floating Action Button (FAB) for the cart.
- **🔍 Dynamic Menu Filtering**:
  - Filter by Categories (All, Starters, Main Course, Desserts, Drinks).
  - Special "Popular Dishes" sorting on the Home page (Burgers, Sides, Drinks).
  - Dietary toggle for Vegetarian/Non-Veg options.
- **🛒 Smart Cart System**:
  - Real-time total calculation.
  - Persistent state management using Context API.
  - Mobile-responsive cart drawer.
- **⚡ High Performance**: Built with Vite for lightning-fast HMR and optimized production builds.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📂 Project Structure

```
src/
├── components/      # Reusable UI components (Navbar, FoodCard, IntroAnimation, etc.)
├── context/         # Global state management (CartContext)
├── Pages/           # Route pages (Home, Menu, Cart, Checkout, etc.)
├── services/        # Data services and mock data
├── assets/          # Static assets (images, icons)
└── App.jsx          # Main application entry with routing and layout
```

## � Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd Restaurant_2.0
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```

4.  **Open in Browser**:
    Visit `http://localhost:5173` to view the app.

## 🧩 Usage Guide

1.  **Explore**: The Home page features popular dishes and specials.
2.  **Filter**: Use the Menu page to filter by category or dietary preference.
3.  **Order**: Add items to your cart. The number badge updates instantly.
4.  **Checkout**: Proceed to the simulated checkout flow to complete your order.

---

<p align="center">
  Built with ❤️ for foodies.
</p>
