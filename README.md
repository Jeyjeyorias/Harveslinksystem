# HarvestLink

A direct agricultural marketplace connecting Cebu farmers and buyers, built with React, Tailwind CSS, and React Router.

## Tech Stack
- **Frontend:** React 18, React Router, Tailwind CSS, Framer Motion, React Icons
- **Auth (demo):** Mock in-memory auth via React Context — any email/password works, role is chosen at login/registration
- **Data:** Sample/mock data in `src/data/sampleData.js` (no backend required to preview)

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:
```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/     Reusable UI (Navbar, Footer, ProductCard, DashboardShell, StatTicket, ProtectedRoute)
  context/        AuthContext (mock JWT-style role-based auth)
  data/           sampleData.js — farmers, buyers, products, orders, messages
  pages/
    Landing.jsx, Login.jsx, Register.jsx, Products.jsx, ProductDetails.jsx, Messages.jsx
    farmer/       Overview, ProductManagement (CRUD), Pricing (AI assistant UI), Orders
    buyer/        Search, Recommendations (smart matching UI), Favorites
    admin/        Stats, Users, PriceRegulation
  nav.js          Sidebar tab definitions per role
```

## Roles & Routes
- **Public:** `/`, `/products`, `/products/:id`, `/login`, `/register`
- **Farmer:** `/farmer`, `/farmer/products`, `/farmer/pricing`, `/farmer/orders`
- **Buyer:** `/buyer`, `/buyer/recommendations`, `/buyer/favorites`
- **Admin:** `/admin`, `/admin/users`, `/admin/pricing`
- **Shared (any logged-in role):** `/messages`

## Notes for connecting a real backend
This build uses mock data and a mock auth context so it runs standalone. To wire it to the
Node.js/Express backend in `harvestlink-backend`:
1. Copy `.env.example` to `.env` and set `VITE_API_URL=http://localhost:5000` for the frontend.
2. Run the backend with `cd harvestlink-backend && npm install && npm run dev`.
3. Replace `AuthContext` login/register calls with `axios` calls to `/api/auth` and store the returned JWT.
4. Replace static arrays in `src/data/sampleData.js` with requests to `/api/products`, `/api/orders`, `/api/messages`, etc.
5. Add an `axios` instance with an `Authorization: Bearer <token>` interceptor for protected routes.
6. Swap the mock "Translate" button in `Messages.jsx` for a real call to your translation API.
