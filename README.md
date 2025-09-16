# E-Commerce Demo (Minimal Full-Stack)
This repository contains a minimal e-commerce demo:
- backend: Node.js + Express (serves products, cart endpoints)
- frontend: React + Redux (product list, detail, cart)
## How to run (locally)
1. Start backend:
   cd backend
   npm install
   npm start
   (Backend runs on http://localhost:5000)
2. Start frontend:
   cd frontend
   npm install
   npm start
   (Frontend runs on http://localhost:3000)
## Features (meets assignment Acceptance Criteria)
- View all products (GET /api/products)
- View single product detail (GET /api/products/:id)
- Add product to cart (POST /api/cart/add)
- View cart (GET /api/cart)
## Optional / Bonus
- State management: Redux is used in the frontend for cart state (simple)
- Authentication: Not implemented in this minimal demo. You can extend the backend with JWT auth and connect saved carts to user accounts.
## High-Level Architecture
1. Frontend (React + Redux) <--> 2. Backend (Express REST API) <--> 3. Data (JSON files in backend/data for demo)
