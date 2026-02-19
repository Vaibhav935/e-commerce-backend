import React from "react";
import { logoutRequest } from "../api/authApi";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../features/authSlice";

const useLogout = () => {
  const dispatch = useDispatch();
  const { loggedInUser } = useSelector((slice) => slice.auth);

  const logout = async () => {
    try {
      let res = await logoutRequest(loggedInUser._id);
      if (res) {
        dispatch(login(null));
        console.log(res?.data?.message);
      }
    } catch (error) {
      console.log("logout failed", error);
    }
  };

  return logout;
};

export default useLogout;
