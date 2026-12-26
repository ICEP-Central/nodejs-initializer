const jwt = require("jsonwebtoken");

const secret_key = "actual_secret_value";

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["token"];

  if (!authHeader) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, secret_key);
    req.user = decoded.userID;
    next();
  } catch (error) {
    res.status(401).json({ message: "Token is not valid" });
  }
};

module.exports = {
  authMiddleware,
  secret_key,
};
