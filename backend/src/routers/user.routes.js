const { Router } = require("express");
const { getSingleUserController, getAllUsersController } = require("../controllers/user.controller");
const router = Router();

router.get("/", getAllUsersController)
router.get("/:userId", getSingleUserController);
// router.post("/update/:userId");
// router.post("/update_single/:userId");

module.exports = router;
