import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";

const SingleProduct = () => {
  const [productId, setProductId] = useState(null);
  const [receivedProduct, setReceivedProduct] = useState([]);

  const getProduct = async () => {
    try {
      let res = await axios.post(
        `http://localhost:3000/api/v1/products/${productId}`,
      );
      console.log(res);
      if (res) {
        console.log("product received", res.data.product);
        setReceivedProduct(res.data.product);
        setProductId("");
      }
    } catch (error) {
      if (error.response) {
        console.log("Error in get product fe :", error.response.data.message);
        toast.error(error.response.data.message)
      } else {
        console.log("Network error:", error.message);
      }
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
        <h1 className="text-lg font-semibold mt-2">Product Details: </h1>
        {receivedProduct?.length === 0 ? (
          <p className="text-sm text-black/70 mt-3">No product fetched</p>
        ) : (
          <div>
            <div className=" bg-[#FBFFF6] p-10">
              <div
                className="max-w-6xl mx-auto bg-[#FFF8E7] 
        rounded-2xl p-8 
        shadow-[0_4px_20px_rgba(249,115,22,0.25)]"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {/* Left Side - Image */}
                  <div className="flex justify-center items-center">
                    <img
                      src={receivedProduct?.images?.[0]}
                      alt={receivedProduct?.productName}
                      className="w-full max-w-md rounded-xl 
              shadow-md object-cover"
                    />
                  </div>

                  {/* Right Side - Details */}
                  <div className="space-y-4">
                    <h1 className="text-3xl font-bold text-gray-800">
                      {receivedProduct?.productName}
                    </h1>

                    <p className="text-gray-600">
                      {receivedProduct?.description}
                    </p>

                    {/* Price */}
                    <div className="text-2xl font-semibold text-orange-600">
                      ₹ {receivedProduct?.price?.amount}
                    </div>

                    {/* Info Grid */}
                    <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                      <div>
                        <span className="font-semibold">Brand:</span>
                        <p>{receivedProduct?.brand}</p>
                      </div>

                      <div>
                        <span className="font-semibold">Category:</span>
                        <p>{receivedProduct?.category}</p>
                      </div>

                      <div>
                        <span className="font-semibold">Color:</span>
                        <p>{receivedProduct?.color}</p>
                      </div>

                      <div>
                        <span className="font-semibold">Stock:</span>
                        <p>{receivedProduct?.stockUnit}</p>
                      </div>

                      <div>
                        <span className="font-semibold">Availability:</span>
                        <p
                          className={`${receivedProduct?.isInStock ? "text-green-600" : "text-red-600"}`}
                        >
                          {receivedProduct?.isInStock
                            ? "In Stock"
                            : "Out of Stock"}
                        </p>
                      </div>

                      <div>
                        <span className="font-semibold">Product ID:</span>
                        <p className="text-xs break-all">
                          {receivedProduct?._id}
                        </p>
                      </div>
                    </div>

                    {/* Created Date */}
                    <div className="mt-6 text-xs text-gray-500">
                      Created At:{" "}
                      {new Date(receivedProduct?.createdAt).toLocaleString()}
                    </div>

                    {/* Action Buttons (Admin Feel) */}
                    <div className="flex gap-4 mt-6">
                      <button
                        className="bg-orange-500 text-white px-6 py-2 rounded-lg 
              hover:bg-orange-600 transition"
                      >
                        Edit
                      </button>

                      <button
                        className="bg-red-500 text-white px-6 py-2 rounded-lg 
              hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SingleProduct;
