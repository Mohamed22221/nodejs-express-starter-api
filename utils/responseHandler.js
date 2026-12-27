const httpStatusText = require("./httpStatusText");

const sendResponse = (res, statusCode, data = null, message = null) => {
  return res.status(statusCode).json({
    status: httpStatusText.SUCCESS,
    message,
    data,
  });
};

module.exports = sendResponse;
