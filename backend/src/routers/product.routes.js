const { Router } = require("express");
const router = Router();
const {
  createProductController,
  getAllProductController,
  getSingleProductController,
  updateProductController,
  updateSingleProductController,
  deleteProductController,
} = require("../controllers/product.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const upload = require("../services/multer.service");

router.post(
  "/create",
  authMiddleware,
  upload.array("files"),
  createProductController,
);
router.get("/", getAllProductController);
router.post("/:productId", getSingleProductController);
router.put("/update/:productId",authMiddleware, upload.array("files"), updateProductController);
router.patch("/update_single/:productId",authMiddleware, updateSingleProductController);
router.delete("/delete/:productId", authMiddleware, deleteProductController);

module.exports = router;
