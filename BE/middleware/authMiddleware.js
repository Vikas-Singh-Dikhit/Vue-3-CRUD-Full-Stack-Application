const jwt = require("jsonwebtoken");
const secretKey = "my_secret_key"; // In production, use an environment variable

exports.authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Access token missing" });
  }
  jwt.verify(token, secretKey, (err, user) => {
    if (err) {
      return res.status(403).json({ message: "Invalid access token" });
    }
    req.user = user;
    next();
  });
};
