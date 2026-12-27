const httpStatusText = require("./httpStatusText");

const sendResponse = (res, statusCode, data = null) => {
  return res.status(statusCode).json({
    status: httpStatusText.SUCCESS,
    data,
  });
};

module.exports = sendResponse;
