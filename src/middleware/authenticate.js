const jwt = require("jsonwebtoken");
const { isBlacklisted } = require("../services/blacklistService");

const authenticate = (secret) => {
  return (req, res, next) => {
    const header = req.headers.authorization;

    if (!header) {
      return res.status(401).json({ message: "No token" });
    }

    const token = header.split(" ")[1];

    if (isBlacklisted(token)) {
      return res.status(401).json({ message: "Token revoked" });
    }

    try {
      const decoded = jwt.verify(token, secret);
      req.user = decoded;
      next();
    } catch {
      return res.status(401).json({ message: "Invalid token" });
    }
  };
};

module.exports = authenticate;