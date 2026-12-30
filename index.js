const express = require("express");
const mongoose = require("mongoose");

const coursesRouter = require("./routes/courses.route");
const usersRouter = require("./routes/users.route");

const AppError = require("./utils/appError");
const errorHandler = require("./middlewares/errorHandler");
const cors = require("cors");
const path = require("path");

const app = express();
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const url = process.env.MONGO_URL;
// Adds headers: Access-Control-Allow-Origin: *
app.use(cors());
mongoose
  .connect(url)
  .then(() => {
    console.log("Connected successfully to server");
  })
  .catch((error) => console.log(error));

const port = process.env.PORT || 5000;

app.use(express.json());
app.use("/api/courses", coursesRouter);
app.use("/api/users", usersRouter);

// Global 404 handler for unknown routes
app.use((req, res, next) => {
  next(new AppError("this resource is not available", 404));
});

// Global error handler
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
