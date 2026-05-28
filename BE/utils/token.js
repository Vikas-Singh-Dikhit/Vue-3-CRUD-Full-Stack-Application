const jwt = require("jsonwebtoken");
const secretKey = "my_secret_key"; // In production, use an environment variable

exports.generateToken = (user) => {
  const payload = {
    id: user.id,
    email: user.email,
  };
  return jwt.sign(payload, secretKey, { expiresIn: "1h" });
};
