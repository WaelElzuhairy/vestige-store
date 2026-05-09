# Vestige — Curated Essentials

A fully responsive frontend e-commerce store built with React, Vite, and Tailwind CSS. Features a clean editorial aesthetic inspired by luxury fashion retail, with a complete shopping flow from product discovery to order confirmation.

## Features

- **6 pages**: Home, Products, Product Detail, Cart, Checkout, Order Success
- **14 products** across 4 categories: Electronics, Clothing, Accessories, Home
- **Cart management** via React Context API with localStorage persistence
- **Filtering & sorting**: search by name, filter by category, sort by price
- **Fully responsive** — mobile hamburger menu, stacked layouts, adaptive grids
- **Checkout flow** — shipping + payment form UI, order confirmation page

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx         # Sticky nav with live cart badge
│   ├── ProductCard.jsx    # Reusable product card with hover effects
│   └── Footer.jsx         # Dark footer with 4-column links
├── pages/
│   ├── Home.jsx           # Hero, featured products, categories
│   ├── Products.jsx       # Grid with filters, sort, search
│   ├── ProductDetail.jsx  # Image, info, qty stepper, related products
│   ├── Cart.jsx           # Item list, qty controls, order summary
│   ├── Checkout.jsx       # Shipping & payment form
│   └── OrderSuccess.jsx   # Confirmation with unique order ID
├── context/
│   └── CartContext.jsx    # Global cart state + localStorage sync
├── data/
│   └── products.js        # 14 mock products with Unsplash images
├── App.jsx                # React Router v6 routes
└── main.jsx               # App entry point
```

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v3**
- **React Router v6**
- **React Context API** for cart state
- **Unsplash** for product images (no API key needed)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)
