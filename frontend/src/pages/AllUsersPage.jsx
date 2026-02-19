import React from "react";
import SideBar from "../components/SideBar";
import NavBar from "../components/NavBar";
import { Outlet } from "react-router";

const AllUsersPage = () => {


  const pages = [
    { category: "All Users", path: "/users" },
    { category: "Get User Details", path: "/users/get-user-details" },
    { category: "Create New User", path: "/users/create-new-user" },
    { category: "Update User Details", path: "/users/update-user" },
    { category: "Delete User", path: "/users/delete-user" },
  ];
  return (
    <div className="h-full w-full flex min-h-min">
      <SideBar pages={pages} />
      <div className="flex flex-col w-full h-full">
        <NavBar />
        <div className="h-full ml-55">
          <Outlet/>
        </div>
      </div>
    </div>
  );
};

export default AllUsersPage;
