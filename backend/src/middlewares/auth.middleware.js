const UserModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized User",
      });
    }

    let decode = jwt.verify(token, process.env.JWT_SECRET);

    if (!decode) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    let user = await UserModel.findById(decode.id);
    req.user = user;
    next();
  } catch (error) {
    console.log("error in authMiddleware, ", error);
    return res.status(500).json({
      message: "error in authMiddleware",
      error,
    });
  }
};

module.exports = authMiddleware;
