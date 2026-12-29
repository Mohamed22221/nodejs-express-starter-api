const jwt = require("jsonwebtoken");
const AppError = require("../utils/appError");

const verifyToken = (req, res, next) => {
  const authHeader =
    req.headers["Authorization"] || req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("token is required", 401));
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return next(new AppError("token is required", 401));
  }

  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    req.currentUser = decodedToken;
    return next();
  } catch (err) {
    const message =
      err.name === "TokenExpiredError" ? "token has expired" : "invalid token";
    return next(new AppError(message, 401));
  }
};

module.exports = verifyToken;
