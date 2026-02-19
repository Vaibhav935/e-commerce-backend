import React from "react";

const UserCard = ({ isAllUsersPage, allUserData }) => {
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
    <>
      {isAllUsersPage ? (
        // All Users page ---------------------------------------------------------------------
        <div
          className="bg-[#FFF8E7] 
      rounded-xl px-6 py-4 
      shadow-[0_2px_10px_rgba(249,115,22,0.2)]
      flex items-center justify-between
      hover:shadow-[0_4px_20px_rgba(249,115,22,0.35)]
      transition-all duration-300 mb-5"
        >
          {/* Left Section */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full">
            {/* Avatar */}
            <div
              className="w-12 h-12 rounded-full bg-orange-400 
          flex items-center justify-center 
          text-white font-semibold text-lg"
            >
              {allUserData?.name?.charAt(0).toUpperCase()}
            </div>

            {/* User Info */}
            <div className="flex flex-col">
              <span className="font-semibold text-gray-800">
                {allUserData?.name}
              </span>
              <span className="text-sm text-gray-600">
                {allUserData?.email}
              </span>
            </div>

            {/* Mobile */}
            <div className="hidden md:block text-sm text-gray-700 ml-6">
              {allUserData?.mobile}
            </div>

            {/* Product Count */}
            <div className="hidden md:block text-sm text-gray-700 ml-6">
              Products: {allUserData?.products?.length || 0}
            </div>
          </div>

          {/* Right Section */}
          <button
            onClick={() => navigate(`/users/${allUserData?._id}`)}
            className="bg-orange-500 text-white px-4 py-2 
        rounded-lg hover:bg-orange-600 transition"
          >
            View
          </button>
        </div>
      ) : (
        // Single user page ---------------------------------------------------------------------

        <div className="min-h-fit bg-[#FBFFF6] p-10">
          <div
            className="max-w-4xl mx-auto bg-[#FFF8E7] 
        rounded-2xl p-8 
        shadow-[0_4px_20px_rgba(249,115,22,0.25)]"
          >
            <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              User Details
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              {/* Name */}
              <div>
                <span className="font-semibold">Name:</span>
                <p className="text-gray-700">{user?.name}</p>
              </div>

              {/* Email */}
              <div>
                <span className="font-semibold">Email:</span>
                <p className="text-gray-700 break-all">{user?.email}</p>
              </div>

              {/* Mobile */}
              <div>
                <span className="font-semibold">Mobile:</span>
                <p className="text-gray-700">{user?.mobile}</p>
              </div>

              {/* Products Count */}
              <div>
                <span className="font-semibold">Total Products:</span>
                <p className="text-gray-700">{user?.products?.length || 0}</p>
              </div>

              {/* Cart */}
              <div>
                <span className="font-semibold">Cart ID:</span>
                <p className="text-gray-700 break-all">
                  {user?.cart || "No Cart"}
                </p>
              </div>

              {/* User ID */}
              <div>
                <span className="font-semibold">User ID:</span>
                <p className="text-xs break-all text-gray-600">{user?._id}</p>
              </div>
            </div>

            {/* Created Date */}
            <div className="mt-6 text-xs text-gray-500 text-center">
              Created At: {new Date(user?.createdAt).toLocaleString()}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center gap-4 mt-6">
              <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition">
                Edit User
              </button>

              <button className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition">
                Delete User
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserCard;
