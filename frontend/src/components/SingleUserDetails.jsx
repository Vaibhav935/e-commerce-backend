import React from "react";
import UserCard from "./UserCard";
import { useState } from "react";

const SingleUserDetails = () => {
  const [userId, setUserId] = useState(null);
  const isAllUsersPage = false;

  const getUser = () => {
    try {
        

    } catch (error) {
      if (error.response) {
        console.log("Error in get al users :", error.response.data.message);
        toast.error(error.response.data.message);
      } else {
        console.log("Network error:", error.message);
      }
    }
  };
  return (
    <div className="p-3">
      <div>
        <label className="block mb-2 text-lg font-medium">
          Enter user Id: <span className="text-red-600">*</span>
        </label>
        <input
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          type="search"
          className="w-[85%] mr-4 mb-4 border rounded-lg px-3 py-2 focus:border-none focus:ring-2 focus:ring-orange-400 outline-none"
          placeholder="Enter Id"
        />
        <button
          onClick={getUser}
          className="bg-orange-400 px-4 py-2 rounded-lg font-medium cursor-pointer text-black/90"
        >
          Get Details
        </button>
      </div>
      <div>
        {true ? (
          <p className="text-sm text-black/70 mt-3">No User fetched</p>
        ) : (
          <UserCard isAllUsersPage={isAllUsersPage} />
        )}
      </div>
    </div>
  );
};

export default SingleUserDetails;
