import axios from "axios";
import { useRef } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const CreateProduct = () => {
  const [productImages, setProductImages] = useState([]);
  const { register, reset, handleSubmit } = useForm();

  const fileInpRef = useRef(null);

  const imagesArr = [...productImages];

  // productName, description, price, images,
  // category, brand, isInStock, stock unit, color

  const productData = async (data) => {
    let formData = new FormData();

    for (let i = 0; i < imagesArr.length; i++) {
      formData.append("files", imagesArr[i]);
    }

    formData.append("details", JSON.stringify(data));

    try {
      let res = await axios.post(
        "http://localhost:3000/api/v1/products/create",
        formData,
        {
          withCredentials: true,
        },
      );

      if (res) {
        console.log("Product created successfully", res);
        setProductImages([]);
        toast.success("Product created successfully");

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
      }
    } catch (error) {
      console.log("error in creating product: ");
      console.log(error.message);
    }
  };
  return (
    <div className="max-w-3xl mx-auto bg-[#ffffff]  border-orange-300 mb-10 rounded-xl p-6 shadow-[0_4px_15px_rgba(249,115,22,0.3)]">
      <h2 className="text-2xl font-semibold mb-6">Add New Product</h2>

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
          className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;
