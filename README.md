# Courses & Users REST API — Node.js, Express.js & MongoDB

My first practical project for learning the fundamentals of building a **RESTful API** with **Node.js**, **Express.js**, and **MongoDB (Mongoose)**, featuring a clean folder structure, JWT authentication, role-based access control (RBAC), file uploads with `multer`, schema/request validation, password hashing with `bcryptjs`, and unified response/error handling.

**Live API Base URL:** https://nodejs-express-starter-api-production.up.railway.app

---

## Tech Stack

- **Node.js** (with built-in `--env-file` support for environment variables)
- **Express.js**
- **MongoDB & Mongoose** (database & ODM)
- **jsonwebtoken (JWT)** (stateless token authentication)
- **bcryptjs** (password hashing & verification)
- **multer** (file uploads & disk storage)
- **validator** (schema-level field validation)
- **express-validator** (request body validation)
- **cors** (Cross-Origin Resource Sharing)
- **nodemon** (auto-restarting the server during development)
- **Railway** (production deployment)

---

## Folder Structure

```text
start/
├── controllers/
│   ├── courses.controller.js   # Courses CRUD business logic connected to MongoDB
│   └── users.controller.js     # User listing, registration, and login logic
├── models/
│   ├── course.modal.js         # Mongoose schema & model for Course
│   └── users.modal.js          # Mongoose schema & model for User (validation & bcrypt)
├── routes/
│   ├── courses.route.js        # Course route definitions wired to controllers and validation
│   └── users.route.js          # User route definitions (/api/users)
├── middlewares/
│   ├── validationSchema.js     # Validation rules using express-validator
│   ├── validateObjectId.js     # Higher-order middleware to validate MongoDB ObjectId params
│   ├── verifyToken.js          # JWT Bearer token verification middleware
│   ├── allowedTo.js            # Role-based access control (RBAC) middleware
│   ├── upload.js               # Multer diskStorage configuration for file uploads
│   └── errorHandler.js         # Global error-handling middleware
├── utils/
│   ├── appError.js             # Custom error class for consistent error creation
│   ├── genrateJWT.js           # Helper for signing JWT tokens
│   ├── httpStatusText.js       # Response status constants (success, fail, error)
│   ├── responseHandler.js      # Unified helper for sending success responses
│   └── userRoles.js            # Frozen user role constants (user, admin)
├── uploads/                    # Uploaded files served statically at /uploads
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
   - Defining data schemas and models with Mongoose (`Course`, `User`) using `{ strict: "throw" }` to reject unexpected fields.
   - Migrating CRUD operations from in-memory mock data to a real database (`find`, `findById`, `save`, `findByIdAndUpdate`, `findByIdAndDelete`).
   - Implementing pagination (`page`, `limit`, `skip`, `countDocuments`) and field projection (`{ __v: false, password: false }`).

3. **Environment Variables, CORS & Deployment:**
   - Securing sensitive credentials (`MONGO_URL`, `JWT_SECRET`) using `.env` loaded via Node's built-in `--env-file=.env` flag locally and platform environment variables on Railway.
   - Enabling Cross-Origin Resource Sharing using the `cors` middleware.
   - Ignoring `.env` and `node_modules/` in `.gitignore` and providing a `.env.example` template.

4. **Separation of Concerns:**
   - Splitting the codebase into `models`, `routes`, `controllers`, `middlewares`, and `utils` instead of keeping everything in a single file.

5. **Request & Schema Validation:**
   - Using `express-validator` (`body` and `validationResult`) to validate required course fields before processing requests.
   - Using `validator` inside Mongoose schemas to validate user fields (`firstName`, `lastName`, `email`, strong `password`) and course fields (`title`, `price`).
   - Using a reusable `validateObjectId` higher-order middleware on `/:id` routes to avoid repeating ObjectId checks across controllers.

6. **Authentication, Authorization (RBAC) & Password Security:**
   - Hashing user passwords with `bcryptjs` inside a Mongoose `pre("save")` hook so schema validation runs on the raw password before hashing.
   - Verifying passwords on login via a custom `comparePassword` schema method.
   - Generating JWT tokens (`genrateJWT`) containing `id`, `email`, and `role`, and protecting routes with `verifyToken` (`Authorization: Bearer <token>`).
   - Restricting sensitive actions (such as deleting courses) by role using the `allowedTo` higher-order middleware and `USER_ROLES` constants.
   - Excluding `password` and `__v` from user API responses and returning generic `401` errors (`"Invalid email or password"`) on login failure.

7. **File Uploads & Static File Serving:**
   - Configuring `multer` (`diskStorage` with `crypto.randomBytes` filenames and original extensions) to handle `multipart/form-data` uploads (such as user avatars).
   - Serving uploaded files statically via `express.static` at `/uploads`.
   - Cleaning up uploaded files automatically if user registration fails.

8. **Unified Response & Error Handling (JSend Pattern):**
   - Built `sendResponse` to standardize all success responses with `status`, `message`, and `data`.
   - Built an `AppError` class and a global `errorHandler` middleware that also handles Mongoose `ValidationError`, `CastError`, `StrictModeError`, `multer.MulterError`, and invalid JSON payloads.
   - Added a catch-all 404 handler for unknown routes.

9. **HTTP Status Codes:**
   - `200 OK`: Successful fetch, update, or delete.
   - `201 Created`: Resource successfully created.
   - `400 Bad Request`: Client, validation, or upload error.
   - `401 Unauthorized`: Missing, invalid, or expired token / invalid credentials.
   - `403 Forbidden`: Authenticated user lacks the required role.
   - `404 Not Found`: Resource or route not found.
   - `409 Conflict`: Duplicate resource (e.g., email already exists).
   - `500 Internal Server Error`: Unexpected server error.

---

## API Endpoints

Base URL (Production): `https://nodejs-express-starter-api-production.up.railway.app`
Base URL (Local): `http://localhost:5000`

Protected routes require the header: `Authorization: Bearer <token>`.

### Courses

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/courses` | Public | Get all courses (supports `?page=1&limit=10`, max `limit` is `20`) |
| `GET` | `/api/courses/:id` | Public | Get a single course by ID |
| `POST` | `/api/courses` | Authenticated | Add a new course (`title`, `price`) |
| `PATCH` | `/api/courses/:id` | Authenticated | Update an existing course |
| `DELETE` | `/api/courses/:id` | Admin only | Delete a course by ID |

### Users

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/users` | Authenticated | Get all users (supports `?page=1&limit=10`, max `limit` is `20`) |
| `POST` | `/api/users/register` | Public | Register a new user via `multipart/form-data` (`firstName`, `lastName`, `email`, `password`, optional `role`, optional `avatar` file) |
| `POST` | `/api/users/login` | Public | Log in an existing user (`email`, `password`) and receive a JWT token |

### Static Uploads

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/uploads/:filename` | Public | Serve an uploaded file (e.g., user avatar) |

---

## API Response Format

The API uses the [JSend response format](https://github.com/omniti-labs/jsend#example-response-types) alongside HTTP status codes (with an added `message` field on success responses).

### Paginated list (`200 OK`)

```json
{
  "status": "success",
  "message": "courses fetched successfully",
  "data": {
    "courses": [
      {
        "_id": "65f1a2b3c4d5e6f7a8b9c0d1",
        "title": "nodeJs",
        "price": 400
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "totalPages": 1
    }
  }
}
```

### Success (`201 Created`)

```json
{
  "status": "success",
  "message": "course added successfully",
  "data": {
    "course": {
      "_id": "65f1a2b3c4d5e6f7a8b9c0d1",
      "title": "nodeJs",
      "price": 400
    }
  }
}
```

### Validation failure (`400 Bad Request`)

```json
{
  "status": "fail",
  "data": {
    "title": "please write title",
    "price": "please write price"
  }
}
```

### Missing course (`404 Not Found`)

```json
{
  "status": "fail",
  "data": {
    "message": "course not found"
  }
}
```

### Server error (`500 Internal Server Error`)

```json
{
  "status": "error",
  "message": "Internal Server Error",
  "code": 500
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
   JWT_SECRET=your_jwt_secret_key
   ```

3. Run the server:
   - Development (with `nodemon` and `--env-file=.env`):
     ```bash
     npm run dev
     ```
   - Production:
     ```bash
     npm start
     ```

4. The local server will be running at:
   ```text
   http://localhost:5000
   ```
