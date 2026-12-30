const mongoose = require("mongoose");
const multer = require("multer");
const httpStatusText = require("../utils/httpStatusText");

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = err.statusCode ?? err.status ?? 500;
  let data = err.data;

  if (err instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    data = Object.fromEntries(
      Object.entries(err.errors).map(([field, error]) => [field, error.message]),
    );
  } else if (err instanceof mongoose.Error.CastError) {
    statusCode = 400;
    data = { [err.path]: err.message };
  } else if (err instanceof mongoose.Error.StrictModeError) {
    statusCode = 400;
    data = { [err.path]: `Field '${err.path}' is not allowed` };
  } else if (err instanceof multer.MulterError) {
    statusCode = 400;
    data = { message: err.message };
  } else if (err.type === "entity.parse.failed") {
    data = { message: "Invalid JSON" };
  }

  if (statusCode >= 400 && statusCode < 500) {
    return res.status(statusCode).json({
      status: httpStatusText.FAIL,
      data: data ?? { message: err.message || "Request failed" },
    });
  }

  return res.status(statusCode).json({
    status: httpStatusText.ERROR,
    message: err.message || "Internal Server Error",
    code: statusCode,
  });
};

module.exports = errorHandler;
