const mongoose = require("mongoose");
const AppError = require("../utils/appError");

const validateObjectId = (paramName = "id", message = "Invalid ID") => {
  return (req, res, next) => {
    const id = req.params[paramName];

    if (!mongoose.isObjectIdOrHexString(id)) {
      return next(new AppError(message, 400));
    }

    next();
  };
};

module.exports = validateObjectId;
