const { Schema, model } = require("mongoose");

const cartSchema = new Schema(
  {
    user_id: {
      type: Schema.Types.ObjectId,
      ref: "user",
    },
    items: [
      {
        product_id: {
          type: Schema.Types.ObjectId,
          ref: "products",
        },
        quantity: Number,
      },
    ],
  },
  {
    timestamps: true,
  },
);

const CartModel = model("cart", cartSchema);

module.exports = CartModel;
