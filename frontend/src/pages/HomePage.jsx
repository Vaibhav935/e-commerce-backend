import React from "react";
import NavBar from "../components/NavBar";
import SideBar from "../components/SideBar";

const HomePage = () => {
  return (
    <div className="h-full w-full flex min-h-min">
      <SideBar />
      <div className="flex flex-col w-full h-full">
        <NavBar />
        <div className="h-full ml-55 mt-11 bg-amber-200">
          done
          <h1>HomePage</h1>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
