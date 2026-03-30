import { Outlet } from "react-router-dom";
import Sidebar from "../component/SideBar";


const MainPage = () => {
  return (
    <>
      <div className="w-full mx-auto px-2 flex">
        <Sidebar />
        <div className="flex-1 gap-4 p-4">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default MainPage;
