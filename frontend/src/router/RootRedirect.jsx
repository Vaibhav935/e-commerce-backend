import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router";

const RootRedirect = () => {
  const { loggedInUser } = useSelector((state) => state.auth);

  if (loggedInUser) {
    return <Navigate to={"/home"} replace />;
  }

  return <Navigate to={"/login"} replace />;
};

export default RootRedirect;
