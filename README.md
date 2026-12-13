# Courses REST API — Node.js, Express.js & MongoDB

My first practical project for learning the fundamentals of building a **RESTful API** with **Node.js**, **Express.js**, and **MongoDB (Mongoose)**, featuring a clean folder structure, request validation, environment variable configuration, and unified response/error handling.

---

## Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB & Mongoose** (database & ODM)
- **express-validator** (request body validation)
- **dotenv** (environment variables management)
- **nodemon** (auto-restarting the server during development)

---

## Folder Structure

```text
start/
├── controllers/
│   └── courses.controller.js   # CRUD business logic connected to MongoDB
├── models/
│   └── course.modal.js         # Mongoose schema & model for Course
├── routes/
│   └── courses.route.js        # Route definitions wired to controllers and validation
├── middlewares/
│   ├── validationSchema.js     # Validation rules using express-validator
│   └── errorHandler.js         # Global error-handling middleware
├── utils/
│   ├── appError.js             # Custom error class for consistent error creation
│   ├── httpStatusText.js       # Response status constants (success, fail, error)
│   └── responseHandler.js      # Unified helper for sending success responses
├── .env.example                # Example environment variables template
├── .gitignore                  # Ignored files (node_modules, .env, logs)
├── index.js                    # Application entry point & MongoDB connection
└── package.json
```

---

## What I Learned

1. **Express.js Fundamentals:**
   - Creating and running an Express server on a configurable port.
   - Using built-in middleware like `express.json()` to parse incoming JSON request bodies.
   - Organizing routes cleanly with `express.Router()`.

2. **MongoDB & Mongoose Integration:**
   - Connecting to MongoDB Atlas using `mongoose.connect()`.
   - Defining data schemas and models with Mongoose (`Course`).
   - Migrating CRUD operations from in-memory mock data to a real database (`find`, `findById`, `save`, `findByIdAndUpdate`, `deleteOne`).

3. **Environment Variables & Security:**
   - Securing sensitive credentials (like `MONGO_URL`) using `dotenv` and `.env`.
   - Ignoring `.env` and `node_modules/` in `.gitignore` and providing a `.env.example` template.

4. **Separation of Concerns:**
   - Splitting the codebase into `models`, `routes`, `controllers`, `middlewares`, and `utils` instead of keeping everything in a single file.

5. **Request Validation:**
   - Using `express-validator` (`body` and `validationResult`) to validate required fields (`title`, `price`) before processing requests.

6. **Unified Response & Error Handling (JSend Pattern):**
   - Built `sendResponse` to standardize all success responses.
   - Built `AppError` and a global `errorHandler` middleware to centralize and standardize all error responses.
   - Added a catch-all 404 handler for unknown routes.

7. **HTTP Status Codes:**
   - `200 OK`: Successful fetch, update, or delete.
   - `201 Created`: Resource successfully created.
   - `400 Bad Request`: Client/validation error.
   - `404 Not Found`: Resource or route not found.
   - `500 Internal Server Error`: Unexpected server error.

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/courses` | Get all courses |
| `GET` | `/api/courses/:id` | Get a single course by ID |
| `POST` | `/api/courses` | Add a new course (`title`, `price`) |
| `PATCH` | `/api/courses/:id` | Update an existing course |
| `DELETE` | `/api/courses/:id` | Delete a course by ID |

---

## Unified Response Format

**Success Response:**
```json
{
  "status": "success",
  "message": "course added successfully",
  "code": 201,
  "data": {
    "course": {
      "_id": "65f1a2b3c4d5e6f7a8b9c0d1",
      "title": "nodeJs",
      "price": 400
    }
  }
}
```

**Error Response:**
```json
{
  "status": "fail",
  "message": "course not found",
  "code": 404,
  "data": null
}
```

---

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the project root (based on `.env.example`):
   ```env
   MONGO_URL=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>
   PORT=5000
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. The server will be running at:
   ```text
   http://localhost:5000
   ```
