const express = require("express");
const coursesRouter = require("./routes/courses.route");
const httpStatusText = require("./utils/httpStatusText");
const errorHandler = require("./middlewares/errorHandler");

const app = express();
const port = 5000;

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
