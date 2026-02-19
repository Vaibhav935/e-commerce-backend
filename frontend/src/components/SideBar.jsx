import React from "react";
import { LogOut } from "lucide-react";
import useLogout from "../hooks/useLogout";
import { NavLink } from "react-router";

const SideBar = ({ pages }) => {
  const logout = useLogout();
  return (
    <div className="w-55 flex flex-col border-r-[1.5px] border-gray-600 h-full z-10 fixed top-0 left-0">
      <div className="flex items-center justify-center whitespace-nowrap  border-b-[1.5px] border-gray-700 py-2 font-semibold text-xl">
        E-Commerce
      </div>
      <div className="flex-1 px-4 py-5 overflow-y-auto flex flex-col gap-2">
        {pages?.map((elem, idx) => {
          return (
            <div
              key={idx}
              className="p-0.5 overflow-hidden font-medium cursor-pointer  bg-orange-400 rounded-lg "
            >
              <div className=" h-full w-[98%] overflow-hidden rounded-r-lg rounded-l bg-white text-black/80 hover:bg-orange-100 ">
                <NavLink
                  end={elem.path === "/products" || "/users"}
                  to={elem.path}
                  className={({ isActive }) =>
                    isActive
                      ? " bg-orange-100  w-full block h-full px-3 py-2 text-black"
                      : " w-full block h-full px-3 py-2"
                  }
                >
                  {elem.category}
                </NavLink>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="px-4 py-5">
        <div 
        onClick={logout}
        className="p-0.5 overflow-hidden font-medium cursor-pointer  bg-red-400 rounded-lg ">
        <div className=" h-full w-[98%] overflow-hidden rounded-r-lg rounded-l bg-white text-black/80 hover:bg-red-100 ">
          <h1 className="w-full flex  items-center gap-2 h-full px-3 py-2">Logout <LogOut size={18} /></h1>
        </div>
      </div>
      </div>
    </div>
  );
};

export default SideBar;
