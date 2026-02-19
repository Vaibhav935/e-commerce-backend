const UserModel = require("../models/user.model");
const { asyncHandler } = require("../utils/asyncHandler");

const getAllUsersController = asyncHandler(async (req, res) => {
  const allUsers = await UserModel.find();

  if (!allUsers) {
    return new Error("Error in fetching all users");
  }

  return res.status(200).json({
    message: "All Users fetched successfully",
    allUsers,
  });
});

const getSingleUserController = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  if (!userId) {
    return res.status(404).json({
      message: "User Id is required",
    });
  }

  const user = await UserModel.findById(userId);

  if (!user) {
    return res.status(404).json({
      message: "User not found in db",
    });
  }

  return res.status(200).json({
    success: false,
    message: "User fetched successfully",
    user,
  });
});

module.exports = {
  getSingleUserController,
  getAllUsersController
};
