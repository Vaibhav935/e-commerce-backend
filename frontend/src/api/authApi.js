import axios from "axios";

export const logoutRequest = async (userId) => {
  return axios.post(
    "http://localhost:3000/api/v1/auth/logout",
    {
      user_id: userId,
    },
    {
      withCredentials: true,
    },
  );
};
