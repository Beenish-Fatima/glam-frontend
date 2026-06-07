import { Link, NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingBag,
  FileText,
  LogOut,
  Menu,
} from "lucide-react";
import { useState } from "react";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const links = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Products",
      path: "/admin/products",
      icon: Package,
    },
    {
      name: "Categories",
      path: "/admin/categories",
      icon: FolderTree,
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: ShoppingBag,
    },
    {
      name: "CMS Pages",
      path: "/admin/cms-pages",
      icon: FileText,
    },
  ];

  return (
    <div className="min-h-screen bg-[#fff7fa] text-slate-900">
      <aside
        className={`fixed left-0 top-0 z-40 h-full w-72 bg-white border-r border-pink-100 shadow-sm transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-6 py-6 border-b border-pink-100">
          <Link to="/" className="text-3xl font-bold">
            <span className="italic text-pink-500">Glam</span>
            <span className="italic text-slate-900">Cart</span>
          </Link>
        </div>

        <nav className="p-4 space-y-2">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-pink-500 text-white shadow-md shadow-pink-200"
                      : "text-slate-600 hover:bg-pink-50 hover:text-pink-600"
                  }`
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="absolute bottom-5 left-4 right-4">
          <button
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("glamcartToken");
              window.location.href = "/";
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-pink-300 px-4 py-3 text-sm font-semibold text-pink-500 hover:bg-pink-50"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/20 lg:hidden"
        />
      )}

      <div className="lg:ml-72">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-pink-100 bg-white/90 px-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl bg-pink-50 p-3 text-pink-500 lg:hidden"
            >
              <Menu />
            </button>
            <h1 className="text-xl font-bold md:text-2xl">Admin Panel</h1>
          </div>

          <div className="hidden text-right sm:block">
            <p className="font-semibold">Glam Admin</p>
            <p className="text-sm text-slate-500">Administrator</p>
          </div>
        </header>

        <main className="p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;