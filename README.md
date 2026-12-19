# ClearStock

ClearStock is a full-stack MERN web application that helps local retail and grocery shops reduce inventory waste by listing near-expiry products at discounted prices, while allowing nearby buyers to discover deals, reserve stock, complete a demo payment, and verify pickups using a unique QR token.

## Problem Statement

Local retail stores frequently lose revenue and generate unnecessary waste from unsold near-expiry inventory. At the same time, buyers looking for affordable everyday essentials lack a simple way to discover local clearance deals. ClearStock solves this problem by connecting shop owners and nearby buyers through a structured listing, request, payment, and QR-verified pickup workflow.

## Features and Functionality

- **Role-Based Authentication:** Secure registration and login for **Shop Owners** and **Buyers** using JWT and bcryptjs password hashing.
- **Shop Owner Dashboard:**
  - Create and update shop profiles (name, area, address, and phone number).
  - Add and manage near-expiry stock (barcode, product name, category, original price, discounted price, quantity, and expiry date).
  - View incoming buyer requests and **Accept** or **Reject** orders.
  - Verify buyer pickup QR tokens (`CS-...`) to mark orders as `COMPLETED`.
- **Buyer Dashboard:**
  - Browse and filter nearby clearance deals by area and category with automatic discount badges (e.g., `30% OFF`).
  - Request specific quantities of available products.
  - Track order statuses, view generated QR codes, and simulate payment (`Pay Now (Demo)`).
- **Validations & Error Handling:** Input validations, centralized Express error handling middleware, JWT auth protection, and clear frontend feedback banners.
  
### AI Development Experience (Code0)

During the ClearStock project, I installed and set up the **Code0 (CodeZero AI IDE)** VS Code extension (`frigga.code0`) to assist with repository exploration, code review, and workflow planning. After signing in with Frigga inside VS Code, I opened the `clearstock-mern` workspace in CodeZero to map the project structure and prepare targeted prompts for backend validation, frontend state handling, and end-to-end testing. All architectural decisions, code changes, and workflow tests were independently reviewed and verified by running the application locally against MongoDB Atlas.

## Specific Tasks Using Code0

1. **Repository Setup & Codebase Exploration:**
   - *How Code0 helped:* Configured the `clearstock-mern` repository inside the CodeZero AI IDE workspace to organize and inspect the full-stack MERN structure (`frontend/src`, `backend/routes`, `backend/controllers`, and `backend/models`).
   - *Independent verification:* Manually cross-checked each folder, route file, and Axios API endpoint in VS Code.
   - *Outcome:* Confirmed a clean separation between React UI components, Express APIs, and Mongoose schemas.

2. **Backend API Validation & Error Handling Review:**
   - *How Code0 helped:* Guided targeted review checks on `productController.js` and `orderController.js` to look for edge cases such as invalid quantities, pricing checks, and missing fields.
   - *Independent verification:* Tested API responses locally during product listing, order requests, and pickup verification.
   - *Outcome:* Confirmed that invalid requests are handled cleanly and database updates stay consistent.

3. **Frontend Component & Workflow Review:**
   - *How Code0 helped:* Supported review of the main React pages (`ShopDashboard.jsx`, `BuyerFeed.jsx`, and `MyOrders.jsx`) focusing on state updates, user feedback banners, and order status transitions.
   - *Independent verification:* Tested the full Shop Owner and Buyer workflows directly in the browser (creating a shop profile, listing `Paneer`, requesting stock, accepting orders, simulating demo payment, and verifying the QR token `CS-...`).
   - *Outcome:* Verified smooth UI updates across every stage from `PENDING` to `ACCEPTED`, `PAID`, and `COMPLETED`.

4. **End-to-End Test Planning & Documentation:**
   - *How Code0 helped:* Helped structure a clear end-to-end test checklist covering authentication, stock listing, buyer filtering, order management, demo payment, and QR-verified pickup.
   - *Independent verification:* Executed each step manually in the browser and captured screenshots to document the working flow in this README.
   - *Outcome:* Produced a complete, reproducible testing and documentation guide for the repository.

## Technologies Used

- **Frontend:** React.js (Vite), Axios, React Router, Context API (`AuthContext`)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas with Mongoose ODM
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs
- **Tools:** Git, GitHub, VS Code, Code0 (CodeZero) VS Code Extension

## Setup and Installation Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm (comes with Node.js)
- MongoDB Atlas account (or local MongoDB instance)

### 1. Clone the Repository
```bash
git clone [https://github.com/shivabalaji353/clearstock-mern.git](https://github.com/shivabalaji353/clearstock-mern.git)
cd clearstock-mern

2. Install Backend Dependencies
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

4. Install Frontend Dependencies
Bash
cd ../frontend
npm install
Instructions to Run the Application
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


