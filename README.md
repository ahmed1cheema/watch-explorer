# Watch Explorer

A mini e-commerce watch explorer built with **React 19, Vite, React Router, Context API + useReducer and Bootstrap 5**.

**Student:** Ahmed Mujtaba | **Roll No:** 24010101-039 | **Section:** Blue | **Department:** Software Engineering

## Features
- Watch list with loading and error states
- Debounced search (500 ms) using a custom `useDebounce` hook
- Category filter
- Watch detail page with dynamic route `/product/:id`
- Shopping cart (Context API + useReducer) saved in localStorage
- Navbar shows total cart item count

## Setup
1. Install Node.js (v18 or newer) from https://nodejs.org
2. Install packages: `npm install`
3. Start the app: `npm run dev`
4. Open http://localhost:5173

## Folder structure
```
public/      watches.json, images/
src/
  components/  Navbar, ProductCard, SearchFilter, CartItem, Loader, ErrorMessage
  hooks/       useDebounce, useFetch
  context/     CartContext
  pages/       Home, ProductDetail, Cart
```

## Screenshots
| | |
|---|---|
| ![Terminal](screenshots/01-terminal.png) | ![Loading](screenshots/02-loading.png) |
| ![Home](screenshots/03-home.png) | ![Search](screenshots/04-search.png) |
| ![Category](screenshots/05-category.png) | ![Navbar](screenshots/06-navbar.png) |
| ![Detail](screenshots/07-detail.png) | ![Cart](screenshots/08-cart.png) |
| ![Cart update](screenshots/09-cart-update.png) | ![Refresh](screenshots/10-refresh.png) |
| ![Error](screenshots/11-error.png) | |
