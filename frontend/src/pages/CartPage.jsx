import React from "react";
import SideBar from "../components/SideBar";
import NavBar from "../components/NavBar";

const CartPage = () => {
  return (
    <div className="h-full w-full flex min-h-min">
      <SideBar />
      <div className="flex flex-col w-full h-full">
        <NavBar />
        <div className="h-full ml-55 mt-11 bg-amber-200">
          done
          <h1>CartPage</h1>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
