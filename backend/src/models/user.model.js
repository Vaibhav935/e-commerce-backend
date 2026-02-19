const { model, Schema } = require("mongoose");

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: [true, "User with this email already exists."],
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    mobile: {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 10,
    },
    products: [
      {
        type: Schema.Types.ObjectId,
        ref: "products",
      },
    ],
    cart: {
      type: Schema.Types.ObjectId,
      ref: "cart",
    },
  },
  {
    timestamps: true,
  },
);

const UserModel = model("user", userSchema);

module.exports = UserModel;
