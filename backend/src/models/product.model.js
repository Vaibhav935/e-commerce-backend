const { Schema, model } = require("mongoose");

const productSchema = new Schema(
  {
    productName: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      maxlength: 500,
    },
    price: {
      amount: {
        type: Number,
        required: true,
      },
      currency: {
        type: String,
        enum: ["INR", "$"],
        default: "INR",
      },
    },
    category: {
      type: String,
      required: true
    },
    brand: {
      type: String,
      required: true
    },
    color: {
      type: String,
      required: true
    },
    stockUnit: {
      type: Number,
      required: true
    },
    isInStock: {
      type: Boolean,
      required: true,
      default: false
    },
    images: [
      {
        type: String,
        // maxlength: 5,
      },
    ],
    user_id: {
      type: Schema.Types.ObjectId,
      ref: "user",
    },
  },
  {
    timestamps: true,
  },
);

const ProductModel = model("products", productSchema);

module.exports = ProductModel;
