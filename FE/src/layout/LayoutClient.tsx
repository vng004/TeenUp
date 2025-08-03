import { Link, Outlet, useLocation } from "react-router-dom";

const LayoutClient = () => {
  const location = useLocation(); // Lấy location hiện tại của route

  return (
    <div className="min-h-screen  w-[1280px] mx-auto mt-10">
      <div className="flex space-x-6 border rounded-md p-4">
        <Link
          className={`text-black font-semibold ${
            location.pathname === "/parents"
              ? "border-b-2 border-black"
              : "hover:text-gray-300"
          }`}
          to={"/parents"}
        >
          Phụ huynh
        </Link>
        <Link
          className={` font-semibold ${
            location.pathname === "/students"
              ? "border-b-2 border-black"
              : "hover:text-gray-300"
          }`}
          to={"/students"}
        >
          Học sinh
        </Link>
        <Link
          className={` font-semibold ${
            location.pathname === "/classes"
              ? "border-b-2 border-black"
              : "hover:text-gray-300"
          }`}
          to={"/classes"}
        >
          Lớp học
        </Link>
        <Link
          className={` font-semibold ${
            location.pathname === "/subscriptions"
              ? "border-b-2 border-black"
              : "hover:text-gray-300"
          }`}
          to={"/subscriptions"}
        >
          Gói học
        </Link>
      </div>

      <div className="border rounded-md p-2 mt-6">
        <Outlet />
      </div>
    </div>
  );
};

export default LayoutClient;
