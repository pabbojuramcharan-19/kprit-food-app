# FreshCart — Quick Commerce Grocery Application

A responsive React + Vite grocery storefront inspired by modern quick-commerce experiences. It includes Home, Veg Products, Non-Veg Products and About Us pages.

## Requirements
- Node.js 18+ (Node.js 20+ recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```

## Features
- React Router navigation across all four pages
- Responsive desktop, tablet and mobile layouts
- Product catalogue with individual grocery image URLs
- Product search from the navigation bar and product listing pages
- Category filters and price/name sorting
- Add to cart, quantity updates, remove item and subtotal/delivery total
- Cart persistence using LocalStorage
- Cart drawer, empty state and add-to-cart toast
- Contact form required-field and email validation (demo-only; no server submission)
- Image alt text, lazy loading and graceful image fallback
- Reusable components and centralized product data

## Project structure
```text
freshcart/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── CartDrawer.jsx
    │   ├── Footer.jsx
    │   ├── Navbar.jsx
    │   ├── ProductCard.jsx
    │   ├── ProductGrid.jsx
    │   ├── ShopPage.jsx
    │   └── Toast.jsx
    ├── context/
    │   └── CartContext.jsx
    ├── data/
    │   └── products.js
    ├── pages/
    │   ├── AboutUs.jsx
    │   ├── Home.jsx
    │   ├── NonVegProducts.jsx
    │   └── VegProducts.jsx
    └── styles/
        └── global.css
```

## Image note
Product and category photos use direct Unsplash image URLs. External image URLs require internet access and are subject to provider availability and licensing/hotlinking terms. The product cards show a fallback if an image fails to load. Before commercial launch, review each image's licence and preferably download appropriately licensed assets into `src/assets/images/` so the storefront does not depend on third-party hotlinking.

## Demo limitations
This is a frontend demonstration. Checkout does not process payments or create orders, and the contact form does not send messages. Connect a backend, inventory/order API and payment provider before accepting real customer orders. Prices, stock and delivery claims are sample data.
