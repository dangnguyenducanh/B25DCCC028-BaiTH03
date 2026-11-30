# ShopMini – Practice 03 (TH01)

A small online store built with **React + TypeScript (Vite)**. State is managed with the **Context API** together with **Redux Toolkit**. Product data comes from [fakestoreapi.com](https://fakestoreapi.com/products).

- Student ID: **B25DCCC028**
- Live demo: https://b25dccc028-baith03.vercel.app
- Source: https://github.com/dangnguyenducanh/B25DCCC028-BaiTH03

## Running the project

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. Other scripts:

| Script | What it does |
| --- | --- |
| `npm run build` | Type-checks with TypeScript and builds into `dist/` |
| `npm run preview` | Serves the production build |
| `npm run lint` | Runs oxlint |

**Demo login:** any username with the password `123456`.

## Features

| Page | Route | What it shows |
| --- | --- | --- |
| Home | `/` | Rotating banner, category filter, top-rated row, product grid (1 column on phones, 2 on tablets, 4 on desktop) with a spinner while loading |
| Product details | `/products/:id` | Image, rating, price, Add to cart / Buy now, category, description, more from the same category |
| Cart | `/cart` | Items grouped by category, quantity stepper, remove, clear cart, total quantity and total payment |
| Log in | `/login` | Simulated login; a wrong password shows an error |
| Checkout | `/checkout` | Protected route; “Place order” empties the cart and shows a success message |
| 404 | `*` | Page not found |

- The **header** shows the cart count, the username when logged in, a log out button, a light/dark mode switch and a product search.
- **ProtectedRoute**: visiting `/checkout` while logged out redirects to `/login`; after logging in you land back on the page you wanted.
- Light and dark themes, following the system setting until you pick one.
- The whole project is written in TypeScript without `any`.

## Folder structure

```
src/
├── app/
│   ├── store.ts            configureStore, RootState, AppDispatch
│   └── hooks.ts            useAppDispatch, useAppSelector
├── features/
│   ├── products/
│   │   ├── productsSlice.ts   createAsyncThunk API call, idle/loading/succeeded/failed
│   │   └── categories.ts      category labels and banner slogans
│   └── cart/cartSlice.ts      addToCart, removeFromCart, updateQuantity, clearCart, total selectors
├── contexts/
│   ├── ThemeContext.tsx    theme, toggleTheme, useTheme()
│   └── AuthContext.tsx     user, login(), logout(), useAuth()
├── components/             Header, Footer, HeroBanner, ProductCard, ProtectedRoute, Spinner, Icons
├── layouts/MainLayout.tsx
├── pages/                  HomePage, ProductDetailPage, CartPage, LoginPage, CheckoutPage, NotFoundPage
├── types/index.ts          Product, CartItem, User
├── utils/format.ts         price formatting
├── App.tsx                 route definitions
└── main.tsx                wraps Provider, ThemeProvider, AuthProvider, BrowserRouter
```

## Why useState, Context and Redux

Each piece of state lives in the smallest place that still reaches every component that needs it.

### useState: local state of one component

Used for data that only one component needs and that can be lost when you leave the page:

- `LoginPage`: the username and password fields and the error message.
- `CheckoutPage`: the order that was just placed (item count and total), so the success message can still show it after the cart is cleared.
- `HeroBanner`: the current slide and whether rotation is paused.

Moving these into a global store would only add code and re-render components that do not care about them.

### Context API: shared state that rarely changes

Used for values that many components at different depths read, but that change rarely and have only a few ways to update:

- `ThemeContext`: light or dark mode and `toggleTheme`. The header switches it, the whole page reads it.
- `AuthContext`: the logged-in user, `login` and `logout`. The header, `ProtectedRoute`, `LoginPage` and `CheckoutPage` all need it.

Context avoids passing props through many levels and needs no extra library. It is a poor fit for data that changes often, because every consumer re-renders whenever the value changes; theme and login almost never change, so they suit it well. Both are saved to `localStorage` so a reload keeps them.

### Redux Toolkit: app data that changes often and loads asynchronously

- `productsSlice`: the product list is fetched with `createAsyncThunk` and tracks `loading`, `succeeded` and `failed` (plus `idle` before the first load). Home and product details share one fetch; the thunk's `condition` stops duplicate requests.
- `cartSlice`: the cart is read and changed from many places (product cards, product details, the cart, checkout and the header badge). Every change goes through a reducer, so it is predictable and easy to follow in Redux DevTools. The `selectCartCount` and `selectCartTotal` selectors compute total quantity and total payment; money is summed in cents to avoid floating-point errors.

`useAppSelector` only re-renders a component when the slice of state it selects changes, so the header re-renders only when the cart count changes. For data that changes as often as the cart, that is why Redux is used instead of Context.

The category filter and the search text live in the URL (`/?category=men`, `/?q=jacket`) so a link can be shared and a reload keeps them.

## Deployment

Deployed on Vercel. `vercel.json` rewrites every path to `index.html`, so routes such as `/cart` or `/products/1` open directly.
