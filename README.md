Setup and Installation Instructions
Clone the repository:

Bash
git clone [https://github.com/shivabalaji353/clearstock-mern.git](https://github.com/shivabalaji353/clearstock-mern.git)
cd clearstock-mern
Install Backend dependencies:

Bash
cd backend
npm install
Configure Environment Variables:
Create a .env file inside backend/ with:

Code snippet
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
(Note: Whitelist your current IP address in MongoDB Atlas Network Access.)

Install Frontend dependencies:

Bash
cd ../frontend
npm install

Instructions to Run the Application
Open two separate terminals in VS Code:

Terminal 1 (Backend):

Bash
cd backend
npm run dev
Terminal 2 (Frontend):

Bash
cd frontend
npm run dev
Open http://localhost:5173 in your browser.

