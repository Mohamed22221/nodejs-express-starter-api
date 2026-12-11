const httpStatusText = require("./httpStatusText");

const sendResponse = (res, statusCode, message, data = null) => {
  return res.status(statusCode).json({
    status: httpStatusText.SUCCESS,
    message,
    code: statusCode,
    data,
  });
};

module.exports = sendResponse;
