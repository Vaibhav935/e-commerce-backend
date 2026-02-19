import React from "react";
import { useSelector } from "react-redux";
import SideBar from "../components/SideBar";
import NavBar from "../components/NavBar";

const ProfilePage = () => {
  const { loggedInUser } = useSelector((state) => state.auth);
  console.log(loggedInUser);
  return (
    <div className="h-full w-full flex min-h-min">
      <SideBar />
      <div className="flex flex-col w-full h-full">
        <NavBar />
        <div className="h-full ml-55 mt-11 bg-amber-200">
          done
          <h1>ProfilePage</h1>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
