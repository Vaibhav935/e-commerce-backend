const { Router } = require("express");
const {
  addToCartController,
  incrementCartItemController,
  decrementCartItemController,
  deleteCartItemController,
} = require("../controllers/cart.controller");
const router = Router();

router.post("/add/:productId/:userId", addToCartController);
router.get("/increment/:productId/:cartId", incrementCartItemController);
router.get("/decrement/:productId/:cartId", decrementCartItemController);
router.delete("/delete/:productId/:cartId", deleteCartItemController);

module.exports = router;
