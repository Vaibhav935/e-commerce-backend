import React from "react";
import { useState } from "react";
import Register from "../components/Register";
import Login from "../components/Login";

const AuthLayout = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <>
      {toggle ? (
        <Register setToggle={setToggle} />
      ) : (
        <Login setToggle={setToggle} />
      )}
    </>
  );
};

export default AuthLayout;
