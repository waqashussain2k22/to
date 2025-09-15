import { NavLink } from "react-router-dom";
import { Home, Map, PlusCircle, FileText } from "lucide-react"; // lucide-react icons

export default function Sidebar() {
  const menuItems = [
    { name: "Home", path: "/home", icon: <Home size={20} /> },
    { name: "Plots", path: "/plots", icon: <Map size={20} /> },
    { name: "Add Plots", path: "/add-plots", icon: <PlusCircle size={20} /> },
    { name: "Application", path: "/application-form", icon: <FileText size={20} /> },
  ];

  return (
    <div className="fixed top-0 left-0 h-screen w-64 bg-gray-900 text-white flex flex-col shadow-lg">
      <div className="p-6 text-2xl font-bold text-yellow-400">TownOne</div>
      <nav className="flex-1 px-4 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg mb-2 transition ${
                isActive
                  ? "bg-yellow-500 text-gray-900 font-semibold"
                  : "hover:bg-gray-700"
              }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 text-xs text-gray-400 border-t border-gray-700">
        © 2025 TownOne
      </div>
    </div>
  );
}
