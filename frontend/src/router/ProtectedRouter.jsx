import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const ProtectedRouter = () => {
  const { loggedInUser } = useSelector((state) => state.auth);

  if (!loggedInUser) {
    return <Navigate to={"/login"} />;
  }

  return <Outlet />;
};

export default ProtectedRouter;
