import React, { useEffect } from "react";
import HomeLayout from "../layouts/HomeLayout";
import AuthLayout from "../layouts/AuthLayout";
import { RouterProvider } from "react-router/dom";
import { createBrowserRouter } from "react-router";
import PublicRouter from "./PublicRouter";
import ProtectedRouter from "./ProtectedRouter";
import RootRedirect from "./RootRedirect";
import axios from "axios";
import { useDispatch } from "react-redux";
import { login } from "../features/authSlice";
import HomePage from "../pages/HomePage";
import ProductPage from "../pages/ProductPage";
import AllUsersPage from "../pages/AllUsersPage";
import ProfilePage from "../pages/ProfilePage";
import CartPage from "../pages/CartPage";
import AllProducts from "../components/AllProducts";
import CreateProduct from "../components/CreateProduct";
import SingleProduct from "../components/SingleProduct";
import UpdateProduct from "../components/UpdateProduct";
import DeleteProduct from "../components/DeleteProduct";
import AllUsers from "../components/AllUsers";
import CreateNewUser from "../components/CreateNewUser";
import SingleUser from "../components/SingleUser";
import UpdateUser from "../components/UpdateUser";
import DeleteUser from "../components/DeleteUser";
import SingleUserDetails from "../components/SingleUserDetails";

const AppRouter = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    (async () => {
      try {
        let res = await axios.get(
          "http://localhost:3000/api/v1/auth/isLoggedIn",
          {
            withCredentials: true,
          },
        );

        if (res) {
          dispatch(login(res.data.user));
        }
      } catch (error) {
        console.log("error in fetching logged in user: ", error);
        console.log(error?.response?.data?.message);
      }
    })();
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootRedirect />,
    },
    {
      path: "/",
      element: <ProtectedRouter />,
      children: [
        {
          path: "/",
          element: <HomeLayout />,
          children: [
            {
              path: "/home",
              element: <HomePage />,
            },
            {
              path: "/products",
              element: <ProductPage />,
              children: [
                {
                  index: true,
                  element: <AllProducts />,
                },
                {
                  path: "create-products",
                  element: <CreateProduct />,
                },
                {
                  path: "single-product",
                  element: <SingleProduct />,
                },
                {
                  path: "update-product-details",
                  element: <UpdateProduct />,
                },
                {
                  path: "delete",
                  element: <DeleteProduct/>
                }
              ],
            },
            {
              path: "/users",
              element: <AllUsersPage />,
              children: [
                {
                  index: true,
                  element: <AllUsers/>
                },
                {
                  path: "get-user-details",
                  element: <SingleUserDetails/>
                },
                {
                  path: "create-new-user",
                  element: <CreateNewUser/>
                },
                {
                  path: "update-user",
                  element: <UpdateUser/>
                },
                {
                  path: "delete-user",
                  element: <DeleteUser/>
                }
              ]
            },
            {
              path: "/profile",
              element: <ProfilePage />,
            },
            {
              path: "/cart",
              element: <CartPage />,
            },
          ],
        },
      ],
    },
    {
      element: <PublicRouter />,
      children: [
        {
          path: "/login",
          element: <AuthLayout />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
