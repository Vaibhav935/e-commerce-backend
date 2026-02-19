import React from "react";
import SideBar from "../components/SideBar";
import NavBar from "../components/NavBar";
import { Outlet } from "react-router";

const ProductPage = () => {
  const pages = [
    { category: "All Products", path: "/products" },
    { category: "Create Product", path: "/products/create-products" },
    { category: "Get Single Product", path: "/products/single-product" },
    { category: "Update a Product", path: "/products/update-product-details" },
    { category: "Delete a product", path: "/products/delete" },
  ];
  return (
    <div className="h-full w-full flex min-h-min">
      <SideBar pages={pages} />
      <div className="flex flex-col  w-full h-full">
        <NavBar />
        <div className="p-3 ml-55">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
