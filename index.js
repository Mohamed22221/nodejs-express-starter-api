require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const coursesRouter = require("./routes/courses.route");
const httpStatusText = require("./utils/httpStatusText");
const errorHandler = require("./middlewares/errorHandler");

const url = process.env.MONGO_URL;

mongoose
  .connect(url)
  .then(() => {
    console.log("Connected successfully to server");
  })
  .catch((error) => console.log(error));

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use("/api/courses", coursesRouter);

// Global 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    status: httpStatusText.ERROR,
    message: "this resource is not available",
    code: 404,
    data: null,
  });
});

// Global error handler
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
