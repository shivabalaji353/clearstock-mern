# ClearStock — Near-Expiry Stock Clearance Marketplace

ClearStock is a full-stack MERN application that helps local retail shops reduce inventory waste by listing near-expiry products at discounted prices, while allowing nearby buyers to discover deals, reserve stock, complete a demo payment, and verify pickups using a unique QR token.

## 1. Problem Statement
Local grocery and retail stores frequently lose revenue and generate waste from near-expiry inventory. Buyers looking for affordable essentials lack a simple way to discover local clearance deals. ClearStock bridges this gap with a structured request-to-pickup workflow.

## 2. Features and Functionality
- **Role-Based Authentication:** Secure registration and login for **Shop Owners** and **Buyers** using JWT and bcryptjs password hashing.
- **Shop Owner Dashboard:**
  - Create and update shop profiles (name, area/location, address, phone).
  - Add and manage near-expiry stock (barcode, product name, category, original/discounted price, quantity, expiry date).
  - View incoming buyer requests and **Accept** or **Reject** orders.
  - Verify buyer pickup QR tokens (`CS-...`) to mark orders as `COMPLETED`.
- **Buyer Dashboard:**
  - Browse and filter nearby clearance deals by area and category with automatic discount percentage badges (e.g., `30% OFF`).
  - Request specific quantities of available products.
  - Track orders, view generated QR codes, and simulate payment (`Pay Now (Demo)`).
- **Validations & Error Handling:** Centralized Express error middleware, JWT auth protection middleware, and frontend feedback banners for user actions.

## 3. Technologies Used
- **Frontend:** React.js (Vite), Axios, React Router, Context API (`AuthContext`)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas with Mongoose ODM
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs
- **Tools:** Git, GitHub, VS Code, Code0 (CodeZero) VS Code Extension

## 4. Application Architecture
```text
clearstock-mern/
├── backend/
│   ├── config/db.js                # MongoDB Atlas connection
│   ├── controllers/                # Route handlers (auth, shop, product, order)
│   ├── middleware/                 # JWT auth & error handling middleware
│   ├── models/                     # Mongoose schemas (User, Shop, Product, Order)
│   ├── routes/                     # Express API endpoints
│   └── server.js                   # Express app entry point
├── frontend/
│   └── src/
│       ├── api/axios.js            # Configured Axios instance
│       ├── components/Navbar.jsx   # Navigation bar
│       ├── context/AuthContext.jsx # Global auth state
│       └── pages/                  # Login, Register, ShopDashboard, BuyerFeed, MyOrders
└── screenshots/                    # End-to-end walkthrough screenshots





Setup and Installation Instructions
Prerequisites
Node.js (v18 or higher)

npm (comes with Node.js)

MongoDB Atlas account (or local MongoDB instance)

1. Clone the repository
Bash
git clone [https://github.com/shivabalaji353/clearstock-mern.git](https://github.com/shivabalaji353/clearstock-mern.git)
cd clearstock-mern
2. Install Backend dependencies
Bash
cd backend
npm install
3. Configure Environment Variables
Create a .env file inside the backend/ folder and add:

Code snippet
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
(Note: Ensure your current IP address is whitelisted in MongoDB Atlas Network Access.)

4. Install Frontend dependencies
Bash
cd ../frontend
npm install
6. Instructions to Run the Application
Open two separate terminals in VS Code (or your terminal app):

Terminal 1 — Start the Backend Server
Bash
cd backend
npm run dev
The backend API runs on http://localhost:5000 and connects to MongoDB Atlas.

Terminal 2 — Start the Frontend App
Bash
cd frontend
npm run dev
The frontend runs on http://localhost:5173. Open this URL in your browser to use ClearStock.
