const AppError = require("../utils/appError");

const allowedTo = (...roles) => {
  return (req, res, next) => {
    if (!req.currentUser || !roles.includes(req.currentUser.role)) {
      return next(new AppError("this role is not authorized", 403));
    }

    next();
  };
};

module.exports = allowedTo;
