import axios from "axios";
import ProductCard from "./ProductCard";
import { useEffect, useState } from "react";

const AllProducts = () => {
  const [allProducts, setAllProducts] = useState();

  useEffect(() => {
    (async () => {
      const res = await axios.get("http://localhost:3000/api/v1/products");
      console.log(res)
      setAllProducts(res.data.AllProducts);
    })();
  }, []);

  return (
    <div className="flex gap-5 flex-wrap">
      {
        allProducts?.map((elem, idx) => {
            return <ProductCard key={idx} details={elem}/>
        })
      }
    </div>
  );
};

export default AllProducts;
