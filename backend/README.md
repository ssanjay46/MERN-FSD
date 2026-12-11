# User Management – CRUD with Express, Mongoose and MongoDB

Backend REST API for **T.I.M.E MERN Full Stack Development Exercise 01**, built with Node.js, Express.js, MongoDB, Mongoose, `bcryptjs`, and `dotenv` using a clean layered architecture.

## Folder Structure

```text
01-MERN-USER-MANAGEMENT-EXERCISE/
├── config/
│   └── db.js
├── controller/
│   └── userController.js
├── middleware/
│   └── errorMiddleware.js
├── model/
│   └── userSchema.js
├── routes/
│   └── userRoute.js
├── service/
│   └── userServices.js
├── .env
├── .gitignore
├── index.js
├── package.json
├── README.md
└── MERN-FSD_User_Management.postman_collection.json
```

## Setup & Installation

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables in `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/time_user_management
   ```
3. Make sure MongoDB is running locally on `127.0.0.1:27017`.
4. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Server health check | `200 OK` |
| `POST` | `/api/users` | Create a new user | `201 Created` |
| `GET` | `/api/users` | Get all users | `200 OK` |
| `GET` | `/api/users/:id` | Get a single user by ID | `200 OK` |
| `PATCH` | `/api/users/:id` | Partially update a user by ID | `200 OK` |
| `DELETE` | `/api/users/:id` | Delete a user by ID | `200 OK` |

## Postman Testing

Import `MERN-FSD_User_Management.postman_collection.json` into Postman and run the collection (26 test cases covering CRUD operations, validation rules, error handling, and boundary conditions).
