const httpStatusText = require("../utils/httpStatusText");

const errorHandler = (err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    status: err.statusText || httpStatusText.ERROR,
    message: err.message || "Internal Server Error",
    code: err.statusCode || 500,
    data: err.data || null,
  });
};

module.exports = errorHandler;
