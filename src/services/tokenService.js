const jwt = require("jsonwebtoken");

const generateAccessToken = (payload, secret) => {
  return jwt.sign(payload, secret, { expiresIn: "15m" });
};

const generateRefreshToken = (payload, secret) => {
  return jwt.sign(payload, secret, { expiresIn: "7d" });
};

const verifyToken = (token, secret) => {
  return jwt.verify(token, secret);
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyToken
};