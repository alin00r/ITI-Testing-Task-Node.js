const jwt = require("jsonwebtoken");
const APIError = require("../utilities/errors");

function auth(req, res, next) {
  try {
    const token = req.headers.authorization;

    if (!token) {
      throw new APIError(401, "please login first");
    }

    const decoded = jwt.verify(token, "secretKey");

    req.id = decoded.id;

    next();
  } catch (err) {
    next(err);
  }
}

module.exports = auth;