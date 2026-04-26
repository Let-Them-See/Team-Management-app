# Student Team Members Management Application

## 1. Project Description
A full-stack web application designed for managing student team members. It allows users to view a list of team members, add new members with profile pictures, and view detailed information for each member.

## 2. Tech Stack
- **Frontend**: React.js with React Router DOM
- **Backend**: Node.js + Express.js
- **Database**: MongoDB (via Mongoose)
- **HTTP**: Axios
- **Upload**: Multer (for handling profile image uploads)

## 3. Installation Steps

To install dependencies and start the backend server:
```bash
cd backend
npm install
npm start
```

To install dependencies and start the frontend React app:
```bash
cd frontend
npm install
npm start
```

## 4. API Endpoints
| Method | Endpoint           | Description              |
|--------|--------------------|--------------------------|
| POST   | /api/members       | Add a new team member    |
| GET    | /api/members       | Get all team members     |
| GET    | /api/members/:id   | Get single member by ID  |

## 5. How to run
1. Start the React frontend which runs on `http://localhost:3000`.
2. Start the Node.js backend which runs on `http://localhost:5000`.

## 6. MongoDB Setup
You need a MongoDB database running. You can set the connection string in the `.env` file via `MONGO_URI`. 
Example: `MONGO_URI=mongodb://127.0.0.1:27017/team_management` OR your MongoDB Atlas URI.
