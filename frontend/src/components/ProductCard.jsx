import { ArrowUpRight } from "lucide-react";
import React from "react";

const ProductCard = ({details} ) => {
  return (
    <div className="relative bg-orange-300 overflow-hidden cursor-pointer transform transition-all duration-300 ease-in-out w-fit p-4 rounded-2xl">
      <div className="w-50 rounded-2xl overflow-hidden">
        <img
        src={details.images[0]}
          alt=""
        />
      </div>

      <div className="py-2 px-1">
        <h1 className="font-semibold ">{details.productName}</h1>
        <h2 className="text-sm">{details.price.amount} Rs</h2>
      </div>
      <div className="absolute opacity-0 hover:opacity-100 flex gap-2 items-end pb-4 text-2xl justify-center transform transition-all duration-300 ease-in-out top-0 right-0 left-0  bottom-0 bg-black/20">
        <p className="text-black text-lg">see details</p>
        <ArrowUpRight size={22} />
      </div>
    </div>
  );
};

export default ProductCard;
