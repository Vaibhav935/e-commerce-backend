const CartModel = require("../models/cart.model");
const UserModel = require("../models/user.model");
const { asyncHandler } = require("../utils/asyncHandler");

const addToCartController = asyncHandler(async (req, res) => {
  const { productId, userId } = req.params;

  if (!productId || !userId) {
    return res.status(404).json({
      message: "Product and User Id is required.",
    });
  }

  let user = await UserModel.findById(userId);

  let usersCart = await CartModel.findByIdAndUpdate(
    user.cart,
    {
      $push: {
        items: {
          product_id: productId,
          quantity: 1,
        },
      },
    },
    {
      new: true,
    },
  );

  return res.status(200).json({
    success: true,
    message: "Product added to cart",
    user,
    usersCart,
  });
});

const incrementCartItemController = asyncHandler(async (req, res) => {
  const { cartId, productId } = req.params;

  if (!cartId || !productId) {
    return res.status(404).json({
      message: "Cart and Product Id is required",
    });
  }

  let cart = await CartModel.findById(cartId);

  // let product = cart.items.find(
  //   (elem) => elem.product_id.toString() === productId,
  // );
  // product.quantity += 1;
  // await cart.save();

  // alternative method
  const updatedCart = await CartModel.findOneAndUpdate(
    {
      _id: cartId,
      "items.product_id": productId,
    },
    {
      $inc: {
        "items.$.quantity": 1,
      },
    },
  );

  return res.status(200).json({
    success: true,
    message: "Product quantity increased",
    updatedCart,
  });
});

const decrementCartItemController = asyncHandler(async (req, res) => {
  let { productId, cartId } = req.params;

  if (!productId || !cartId) {
    return res.status(404).json({
      message: "Product and Cart id is required.",
    });
  }

  const cart = await CartModel.findById(cartId);

  // console.log(cart)

  const product = cart.items.find((elem) => {
    return elem.product_id.toString() === productId;
  });

  if (product) {
    if (product.quantity === 0) {
      return res.status(400).json({
        message: "Product removed from cart",
      });
    }
    product.quantity -= 1;
  }
  await cart.save();

  // const cartTest = await CartModel.findOneAndUpdate(
  //   {
  //     _id: cartId,
  //     "items.product_id": productId,
  //   },
  //   {
  //     $inc: {
  //       "items.$.quantity": -1,
  //     },
  //   },
  // );

  return res.status(200).json({
    success: true,
    message: "quantity decremented on cart",
    cart,
  });
});

const deleteCartItemController = asyncHandler(async (req, res) => {
  const { productId, cartId } = req.params;

  if (!productId || !cartId) {
    return res.status(404).json({
      message: "Product and Cart id is required",
    });
  }

  const cart = await CartModel.updateOne(
    {
      _id: cartId,
    },
    {
      $pull: {
        items: {
          product_id: productId,
        },
      },
    },
  );

  return res.status(200).json({
    success: true,
    message: "Item successfully deleted from cart",
    cart,
  });
});

module.exports = {
  addToCartController,
  incrementCartItemController,
  decrementCartItemController,
  deleteCartItemController,
};
