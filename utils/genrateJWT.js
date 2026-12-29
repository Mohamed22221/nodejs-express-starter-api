const jwt = require("jsonwebtoken");
const genrateJWT = async (payload) => {
  const token = await jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
  return token;
};
module.exports = genrateJWT;
