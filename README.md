# MediCare backend (demo)

## Requirements
- Node.js installed

## Setup
1. Put `server.js`, `package.json`, and your existing `index.html` in the same folder.
2. Open a terminal in that folder.
3. Run:

   npm install
   npm start

4. Open http://localhost:3000

## API routes
- GET `/api/health` - check server status
- GET `/api/products` - list products
- GET `/api/products?search=cipla` - search products
- GET `/api/products?category=Healthcare` - filter by category
- POST `/api/cart` - add an item; JSON: `{"productId": 1, "quantity": 1}`
- GET `/api/cart` - view cart
- DELETE `/api/cart` - clear cart
- POST `/api/coupon/validate` - JSON: `{"code":"HEALTH30"}`
- POST `/api/newsletter` - JSON: `{"email":"name@example.com"}`

## Important
This is a learning/demo backend. Cart and newsletter data are stored in memory and disappear when the server restarts. It does not process payments, verify prescriptions, or provide a real pharmacy ordering service. Do not upload real prescriptions or sensitive medical information to this demo. A real pharmacy needs a database, authentication, secure file handling, payment integration, privacy/security controls, and applicable legal/regulatory review.
