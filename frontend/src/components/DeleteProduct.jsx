import axios from "axios";
import React from "react";
import { useState } from "react";
import { toast } from "react-toastify";

const DeleteProduct = () => {
  const [productId, setProductId] = useState(null);
  console.log(productId);

  const deleteProduct = async () => {
    try {
      let res = await axios.delete(
        `http://localhost:3000/api/v1/products/delete/${productId}`,
        {
          withCredentials: true
        }
      );

      if (res) {
        console.log("product deleted successfully");
        console.log(res);
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log("error in delete product api:- ", error.message);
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
          onClick={deleteProduct}
          className="bg-orange-400 px-4 py-2 rounded-lg font-medium cursor-pointer text-black/90"
        >
          Delete Product
        </button>
      </div>
    </div>
  );
};

export default DeleteProduct;
