import axios from "axios";
import React, { useEffect, useState } from "react";
import { useRef } from "react";
import { useForm } from "react-hook-form";

const UpdateProduct = () => {
  const [productId, setProductId] = useState(null);
  const [productImages, setProductImages] = useState([]);
  const { register, reset, handleSubmit } = useForm();
  const [receivedProduct, setReceivedProduct] = useState([]);

  const fileInpRef = useRef(null);

  const imagesArr = [...productImages];

  // productName, description, price, images,
  // category, brand, isInStock, stock unit, color
  // useEffect(() => {
  //   if (receivedProduct) {
  //     reset({
  //       productName: receivedProduct.productName,
  //       description: receivedProduct.description,
  //       amount: receivedProduct.price?.amount,
  //       category: receivedProduct.category,
  //       brand: receivedProduct.brand,
  //       color: receivedProduct.color,
  //       stockUnit: receivedProduct.stockUnit,
  //       isInStock: receivedProduct.isInStock,
  //     });
  //   }
  // }, [receivedProduct]);

  const productData = async (data) => {
    let formData = new FormData();

    for (let i = 0; i < imagesArr.length; i++) {
      formData.append("files", imagesArr[i]);
    }

    formData.append("details", JSON.stringify(data));

    try {
      let res = await axios.put(
        `http://localhost:3000/api/v1/products/update/${productId}`,
        formData,
        {
          withCredentials: true,
        },
      );

      if (res) {
        console.log("Product Updated successfully", res);

        setProductId("");
        setProductImages([]);

        if (fileInpRef.current) {
          fileInpRef.current.value = "";
        }

        reset({
          productName: "",
          description: "",
          amount: "",
          category: "",
          brand: "",
          color: "",
          stockUnit: "",
          isInStock: "",
        });
        toast.success("Product updated successfully");
      }
    } catch (error) {
      console.log("error in updating product: ");
      console.log(error.message);
    }
  };

  const getProduct = async () => {
    try {
      console.log("check 1");
      let res = await axios.post(
        `http://localhost:3000/api/v1/products/${productId}`,
      );
      if (res) {
        console.log("product received", res.data.product);
        const product = res.data.product;

        setReceivedProduct(product);

        // 👇 THIS IS IMPORTANT
        reset({
          productName: product.productName,
          description: product.description,
          amount: product.price?.amount,
          category: product.category,
          brand: product.brand,
          color: product.color,
          stockUnit: product.stockUnit,
          isInStock: product.isInStock,
        });
      }
    } catch (error) {
      console.log("error in getting single product", error);
    }
  };

  return (
    <div>
      <div>
        <label className="block mb-2 text-lg font-medium">
          Enter product Id: <span className="text-red-600">*</span>
        </label>
        <input
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          type="search"
          className="w-[85%] mr-4 mb-4 border rounded-lg px-3 py-2 focus:border-none focus:ring-2 focus:ring-orange-400 outline-none"
          placeholder="Enter Id"
        />
        <button
          onClick={getProduct}
          className="bg-orange-400 px-4 py-2 rounded-lg font-medium cursor-pointer text-black/90"
        >
          Get Product
        </button>
      </div>
      <div>
        {receivedProduct?.length === 0 ? (
          <p className="text-sm text-black/70 mt-3">No product fetched</p>
        ) : (
          <div className="max-w-3xl mx-auto bg-[#ffffff] mt-5  border-orange-300 mb-10 rounded-xl p-6 shadow-[0_4px_15px_rgba(249,115,22,0.3)]">
            <h2 className="text-2xl font-semibold mb-6 text-center">
              Update Product Details
            </h2>

            <form onSubmit={handleSubmit(productData)} className="space-y-4 ">
              {/* Product Name */}
              <div>
                <label className="block mb-1 font-medium">
                  Product Name <span className="text-red-600">*</span>
                </label>
                <input
                  {...register("productName")}
                  type="text"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                  placeholder="Enter product name"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block mb-1 font-medium">
                  Description <span className="text-red-600">*</span>
                </label>
                <textarea
                  rows="4"
                  {...register("description")}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                  placeholder="Enter product description"
                ></textarea>
              </div>

              {/* Price */}
              <div>
                <label className="block mb-1 font-medium">
                  Price (₹) <span className="text-red-600">*</span>
                </label>
                <input
                  {...register("amount")}
                  type="number"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                  placeholder="Enter price"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block mb-1 font-medium">
                  Category <span className="text-red-600">*</span>
                </label>
                <input
                  {...register("category")}
                  type="text"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                  placeholder="Enter category"
                />
              </div>

              {/* Brand */}
              <div>
                <label className="block mb-1 font-medium">
                  Brand <span className="text-red-600">*</span>
                </label>
                <input
                  {...register("brand")}
                  type="text"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                  placeholder="Enter brand name"
                />
              </div>

              {/* Color */}
              <div>
                <label className="block mb-1 font-medium">Color</label>
                <input
                  {...register("color")}
                  type="text"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                  placeholder="Enter product color"
                />
              </div>

              {/* Stock Unit */}
              <div>
                <label className="block mb-1 font-medium">
                  Stock Quantity <span className="text-red-600">*</span>
                </label>
                <input
                  {...register("stockUnit")}
                  type="number"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                  placeholder="Enter stock quantity"
                />
              </div>

              {/* In Stock */}
              <div className="flex items-center gap-2">
                <input
                  {...register("isInStock")}
                  type="checkbox"
                  className="w-4 h-4"
                />
                <label className="font-medium">
                  Product In Stock <span className="text-red-600">*</span>
                </label>
              </div>

              {/* Images */}
              <div>
                <label className="block mb-1 font-medium">
                  Upload Images <span className="text-red-600">*</span>
                </label>
                <div className="overflow-y-auto">
                  {receivedProduct.images.length > 0
                    ? receivedProduct.images.map((elem, idx) => {
                        return (
                          <img
                            key={idx}
                            className="h-40 w-40 object-fill my-2 mx-2"
                            src={elem}
                          />
                        );
                      })
                    : null}
                </div>
                <input
                  ref={fileInpRef}
                  onChange={(e) => setProductImages(e.target.files)}
                  type="file"
                  multiple
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full cursor-pointer bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
              >
                Update Products Details
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default UpdateProduct;
