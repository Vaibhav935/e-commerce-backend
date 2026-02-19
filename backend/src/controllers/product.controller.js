const { json } = require("express");
const ProductModel = require("../models/product.model");
const UserModel = require("../models/user.model");
const cacheInstance = require("../services/cache.service");
const { sendToIK, deleteFromIK } = require("../services/storage.service");
const { asyncHandler } = require("../utils/asyncHandler");
const { default: mongoose } = require("mongoose");

const createProductController = asyncHandler(async (req, res) => {
  const details = JSON.parse(req.body.details);
  const {
    productName,
    description,
    amount,
    category,
    brand,
    color,
    stockUnit,
    isInStock,
    // price: { amount },
    //   images,
  } = details;

  if (
    !productName ||
    !description ||
    !amount ||
    !category ||
    !brand ||
    !stockUnit ||
    !isInStock
  ) {
    return res.status(404).json({
      message: "All fields are required",
    });
  }

  const files = await Promise.all(
    req.files.map(async (elem) => {
      return await sendToIK(elem.buffer, elem.originalname);
    }),
  );
  console.log("uploaded image data --> ", files);

  //  to set image is left

  let newProduct = await ProductModel.create({
    productName,
    description,
    price: {
      amount,
    },
    category,
    brand,
    color,
    stockUnit,
    isInStock,
    images: files.map((elem) => elem.url),
  });

  await UserModel.findByIdAndUpdate(
    req.user._id,
    {
      $push: { products: newProduct._id },
    },
    {
      new: true,
    },
  );

  await cacheInstance.del("products");

  return res.status(200).json({
    success: true,
    message: "Product created",
    product: newProduct,
  });
});

const getAllProductController = asyncHandler(async (_, res) => {
  let products = await cacheInstance.get("products");
  let cacheProducts = JSON.parse(products);

  if (cacheProducts) {
    return res.status(200).json({
      success: true,
      message: "All products fetched",
      AllProducts: cacheProducts,
    });
  }

  const allProducts = await ProductModel.find();

  await cacheInstance.set("products", JSON.stringify(allProducts));

  return res.status(200).json({
    success: true,
    message: "All products fetched",
    AllProducts: allProducts,
  });
});

const getSingleProductController = asyncHandler(async (req, res) => {
  console.log("entered single product")
  const productId = req.params.productId;

  if (!productId) {
    return res.status(404).json({
      message: "Id not found",
    });
  }

  let products = await cacheInstance.get("products");
  let cacheProducts = JSON.parse(products);

  let isAtCache = cacheProducts?.find(
    (elem) => elem._id.toString() === productId,
  );

  if (isAtCache) {
    return res.status(200).json({
      success: true,
      message: "Product found successfully",
      product: isAtCache,
    });
  }

  const product = await ProductModel.findById(productId);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Product found successfully",
    product,
  });
});

const updateProductController = asyncHandler(async (req, res) => {
  console.log("entered route");
  const product = JSON.parse(req.body.details);
  console.log(product);
  let productId = req.params.productId;

  if (!productId) {
    return res.status(404).json({
      message: "Product Id not found",
    });
  }

  const productCheck = await ProductModel.findById(productId);

  if (!productCheck) {
    return res.status(404).json({
      message: "Product not found in db",
    });
  }

  // only for postman check
  if (req.body?.isInStock === "false") {
    req.body.isInStock = false;
    console.log("Product is not in stock");
  } else {
    req.body.isInStock = true;
    console.log("Product is in stock");
  }

  const {
    productName,
    description,
    amount,
    category,
    brand,
    color,
    stockUnit,
    isInStock,
  } = product;

  if (
    !productName ||
    !description ||
    !amount ||
    !category ||
    !brand ||
    !color ||
    !stockUnit
    // !isInStock
  ) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const updateProduct = await ProductModel.findByIdAndUpdate(
    productId,
    {
      $set: {
        productName,
        description,
        price: {
          amount,
        },
        category,
        brand,
        color,
        stockUnit,
        isInStock,
      },
    },
    {
      new: true,
      runValidators: true,
    },
  );

  await cacheInstance.del("products");

  return res.status(200).json({
    status: true,
    message: "Product details updated successfully",
    updateProduct,
  });
});

const updateSingleProductController = asyncHandler(async (req, res) => {
  const productId = req.params.productId;

  if (!productId) {
    return res.status(404).json({
      message: "Product Id not found",
    });
  }

  const updates = req.body;

  if (!updates) {
    return res.status(404).json({
      message: "Values required",
    });
  }

  const updatedProduct = await ProductModel.findByIdAndUpdate(
    productId,
    {
      $set: updates,
    },
    {
      new: true,
      runValidators: true,
    },
  );

  await cacheInstance.del("products");

  return res.status(200).json({
    success: true,
    message: "Product details updated successfully",
    updatedProduct,
  });
});

const deleteProductController = asyncHandler(async (req, res) => {
  console.log("entry successful");
  const productId = req.params.productId;

  if (!productId) {
    return res.status(404).json({
      message: "Product Id is required",
    });
  }

  const isProductAvailable = await ProductModel.findById(productId);
  if (!isProductAvailable) {
    console.log("Product not available");
    return res.status(404).json({
      message: "Product not found to be deleted.",
    });
  }

  const fileId = "6995566d5c7cd75eb859f950";

  await ProductModel.findByIdAndDelete(productId);

  await UserModel.findByIdAndUpdate(req.user._id, {
    $pull: {
      products: productId,
    },
  });

  const delRes = await deleteFromIK(fileId);

  console.log("Image deleted successfully");
  console.log(delRes);

  await cacheInstance.del("products");

  return res.status(200).json({
    success: true,
    message: "Product deleted successfully",
  });
});

module.exports = {
  createProductController,
  getAllProductController,
  getSingleProductController,
  updateProductController,
  updateSingleProductController,
  deleteProductController,
};
