import NavBar from "../components/NavBar";
import { Outlet } from "react-router";

const HomeLayout = () => {
  return (
    <div className="h-screen bg-[#FBFFF6] w-full flex flex-col">
      {/* <NavBar /> */}
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default HomeLayout;
