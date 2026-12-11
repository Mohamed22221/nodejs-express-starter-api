# Courses REST API — Node.js & Express.js

My first practical project for learning the fundamentals of building a **RESTful API** with **Node.js** and **Express.js**, featuring a clean folder structure, request validation, and unified response/error handling.

---

## Tech Stack

- **Node.js**
- **Express.js**
- **express-validator** (request body validation)
- **nodemon** (auto-restarting the server during development)

---

## Folder Structure

```text
start/
├── controllers/
│   └── courses.controller.js   # CRUD business logic for each endpoint
├── routes/
│   └── courses.route.js        # Route definitions wired to controllers and validation
├── middlewares/
│   ├── validationSchema.js     # Validation rules using express-validator
│   └── errorHandler.js         # Global error-handling middleware
├── utils/
│   ├── appError.js             # Custom error class for consistent error creation
│   ├── httpStatusText.js       # Response status constants (success, fail, error)
│   └── responseHandler.js      # Unified helper for sending success responses
├── data/
│   └── courses.js              # In-memory mock data
├── index.js                    # Application entry point
└── package.json
```

---

## What I Learned

1. **Express.js Fundamentals:**
   - Creating and running an Express server on a specific port.
   - Using built-in middleware like `express.json()` to parse incoming JSON request bodies.
   - Organizing routes cleanly with `express.Router()`.

2. **RESTful CRUD Operations:**
   - `GET`: Retrieve all courses or a single course by `id`.
   - `POST`: Create and add a new course.
   - `PATCH`: Partially update an existing course.
   - `DELETE`: Remove a course by `id`.

3. **Separation of Concerns:**
   - Splitting the codebase into `routes`, `controllers`, `middlewares`, `utils`, and `data` instead of keeping everything in a single file.

4. **Request Validation:**
   - Using `express-validator` (`body` and `validationResult`) to validate required fields (`title`, `price`) before processing requests.

5. **Unified Response & Error Handling (JSend Pattern):**
   - Built `sendResponse` to standardize all success responses.
   - Built `AppError` and a global `errorHandler` middleware to centralize and standardize all error responses.
   - Added a catch-all 404 handler for unknown routes.

6. **HTTP Status Codes:**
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
      "id": 3,
      "title": "nodeJs",
      "price": "400"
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

2. Run the development server:
   ```bash
   npm run dev
   ```

3. The server will be running at:
   ```text
   http://localhost:5000
   ```
