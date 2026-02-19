import React from "react";
import UserCard from "./UserCard";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { toast } from "react-toastify";

const AllUsers = () => {
  const isAllUsersPage = true;
  const [allUsers, setAllUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/v1/users",
          //   { withCredentials: true }, // if protected
        );

        if (res) {
          setAllUsers(res.data.allUsers);
        }
      } catch (error) {
        if (error.response) {
          console.log(error.message);
          console.log(
            "Error in getAllUsers in fe:",
            error.response.data.message,
          );
          toast.error(error.response.data.message);
        } else {
          console.log("Network error:", error.message);
        }
      }
    };

    fetchUsers();
  }, []);

  const user = {
    _id: "6995ab8c2f4e6a931ce9f001",
    name: "Vaibhav Prajapati",
    email: "vaibhav@example.com",
    password: "$2b$10$XyZhashedpasswordvalue", // hashed password
    mobile: "9876543210",

    products: [
      "6994e07b7917ac4e98769021",
      "6994c4779df6b931ce9e1ada",
      "6994d9918ac3ab1234567890",
    ],

    cart: "6995bb91acfe10c8ffad84c3",

    createdAt: "2026-02-18T10:15:30.000Z",
    updatedAt: "2026-02-18T12:40:10.000Z",
  };

  return (
    <div className="p-5">
      <h1 className="font-semibold text-2xl">All Users</h1>

      <div className="mt-5">
        {allUsers.map((elem, idx) => {
          return (
            <UserCard key={idx} allUserData={elem} isAllUsersPage={isAllUsersPage} />
          );
        })}
      </div>
    </div>
  );
};

export default AllUsers;
