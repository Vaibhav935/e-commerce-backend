import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { login } from "../features/authSlice";

const Login = ({ setToggle }) => {
  const { register, reset, handleSubmit } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLoginData = async (data) => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/v1/auth/login",
        data,
        {
          withCredentials: true,
        },
      );

      if (res) {
        console.log("user logged in successfully", res);
        dispatch(login(res.data.loggedInUser));
        navigate("/");
        reset();
      }
    } catch (error) {
      if (error.response) {
        console.log("Backend error message:", error?.response?.data?.message);
      } else {
        console.log("Network / server error:", error?.message);
      }
    }
  };
  return (
    <div className="h-screen bg-[#f0fce2] flex justify-center items-center ">
      <div className="bg-white shadow-[8px_8px_20px_rgba(0,0,0,0.4)] h-125 w-200 rounded-lg overflow-hidden flex  ">
        <div className="h-full w-[50%] text-white bg-orange-500 flex flex-col pt-30 items-center gap-10 px-10">
          <h1 className="font-bold text-4xl">Welcome Back!</h1>
          <p className="text-center text-sm">
            To get good quality of product stay <br /> connected with us.
          </p>
          <div className="px-4 py-1 border-2 font-semibold rounded-full cursor-pointer">
            Sign In
          </div>
        </div>
        <div className="h-full w-1/2 bg-[#FBFFF6] ">
          <form
            onSubmit={handleSubmit(handleLoginData)}
            className=" w-100 flex p-10 flex-col "
          >
            <h1 className="text-3xl font-semibold text-center">Sign In</h1>
            <div className="pt-15">
              <div className="flex flex-col gap-35 ">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1 mt-2 ">
                    <input
                      {...register("email")}
                      type="text"
                      placeholder="Enter your email"
                      className="border-[1.5px] outline-none px-3 py-1 rounded placeholder:text-black/70"
                    />
                  </div>
                  <div className="flex flex-col gap-1 mt-2">
                    <input
                      {...register("password")}
                      type="text"
                      placeholder="Enter your password"
                      className="border-[1.5px] outline-none px-3 py-1 rounded placeholder:text-black/70"
                    />
                    <p className="text-xs hover:underline text-gray-900 cursor-pointer text-right pl-3">Forgot you password?</p>
                  </div>
                </div>
                <div className=" flex flex-col gap-2">
                  <button className="w-full py-2 text-black bg-orange-500  rounded-full flex items-center justify-center text-lg cursor-pointer font-semibold">
                    Login
                  </button>
                  <p className="text-sm text-center">
                    Don't have an account{" "}
                    <span
                      onClick={() => setToggle((prev) => !prev)}
                      className="cursor-pointer hover:underline font-medium"
                    >
                      Register
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
