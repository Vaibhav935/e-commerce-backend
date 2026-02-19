import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const PublicRouter = () => {
  const { loggedInUser } = useSelector((state) => state.auth);

  if (loggedInUser) {
    // return <Navigate to={"/home"} />;
    return <Navigate to={"/"} />;
  }

  return <Outlet />;
};

export default PublicRouter;
