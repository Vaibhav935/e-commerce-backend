const UserModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const CartModel = require("../models/cart.model");
const cacheInstance = require("../services/cache.service");
const { asyncHandler } = require("../utils/asyncHandler");

const registerController = asyncHandler(async (req, res) => {
  // 1. receive data
  const { name, email, password, mobile } = req.body;

  if (!name || !email || !password || !mobile) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const isExisted = await UserModel.findOne({ email });

  if (isExisted) {
    return res.status(400).json({
      message: "User already registered",
    });
  }

  // 2. hash password
  const hashPassword = await bcrypt.hash(password, 10);

  // 3. create user in db
  const registeredUser = await UserModel.create({
    name,
    email,
    password: hashPassword,
    mobile,
  });

  // 4. Create user cart
  const userCart = await CartModel.create({
    user_id: registeredUser._id,
  });

  registeredUser.cart = userCart._id;
  await registeredUser.save();

  // 5. Generate token
  const token = jwt.sign(
    {
      id: registeredUser._id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );

  // 6. save cookie
  res.cookie("token", token);

  // 7. Send response
  return res.status(200).json({
    success: true,
    message: "User registered successfully",
    registered_user: registeredUser,
  });
});

const loginController = asyncHandler(async (req, res) => {
  // 1. receive email and password
  const { email, password } = req.body;

  if (!email || !password) {
    console.log("check 1");
    return res.status(400).json({
      message: "email and password is required",
    });
  }

  // 2. check user exists
  const isExistingUser = await UserModel.findOne({ email });

  if (!isExistingUser) {
    return res.status(404).json({
      message: "User does not exists.",
    });
  }

  // 3. verify password
  const isPasswordCorrect = await bcrypt.compare(
    password,
    isExistingUser.password,
  );

  if (!isPasswordCorrect) {
    return res.status(401).json({
      message: "Incorrect user credentials",
    });
  }

  // 4. generate jwt token
  const token = jwt.sign(
    {
      id: isExistingUser._id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1hr",
    },
  );

  res.cookie("token", token);

  const loggedInUser = await UserModel.findById(isExistingUser._id).select(
    "-password",
  );

  return res.status(200).json({
    success: true,
    message: "User loggedIn successfully",
    loggedInUser,
  });
});

const logoutController = asyncHandler(async (req, res) => {
  const { user_id } = req.body;

  if (!user_id) {
    return res.status(404).json({
      message: "Id not found",
    });
  }

  let token = req.cookies.token;

  if (!token) {
    return res.status(404).json({
      message: "Token not found",
    });
  }

  // await cacheInstance.set(token, "blacklisted", "EX", 15)
  await cacheInstance.set(token, "blacklisted");

  res.clearCookie("token");

  return res.status(200).json({
    success: true,
    message: "User successfully logged out",
  });
});

module.exports = {
  registerController,
  loginController,
  logoutController,
};
