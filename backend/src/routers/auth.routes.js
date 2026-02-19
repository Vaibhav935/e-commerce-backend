const { Router } = require("express");
const {
  registerController,
  loginController,
  logoutController,
} = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const router = Router();

router.get("/isLoggedIn", authMiddleware, (req, res) => {
  return res.status(200).json({
    message: "Logged In user fetched",
    user: req.user
  })
})

router.post("/register", registerController);
router.post("/login", loginController);
router.post("/logout", logoutController);

module.exports = router;
