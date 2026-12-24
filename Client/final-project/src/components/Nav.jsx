import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import { LogOut, LayoutDashboard } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/products", label: "Products" },
];

export default function Nav() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    try {
      setUser(JSON.parse(localStorage.getItem("user")));
    } catch {
      setUser(null);
    }
  }, [location.pathname]);

  function handleLogout() {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
     
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-yellow-400 text-sm font-bold text-zinc-950">
            X
          </span>
          <span className="text-lg font-semibold tracking-tight text-zinc-100">
            Buy<span className="text-yellow-400"></span>
          </span>
        </Link>

        
        <div className="flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive
                  ? "rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-yellow-400"
                  : "rounded-md px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {!user ? (
            <Link
              to="/registration"
              className="inline-flex h-9 items-center justify-center rounded-md bg-yellow-400 px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-yellow-300"
            >
              Login / Register
            </Link>
          ) : (
            <>
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-yellow-400/30 bg-yellow-400/10 px-3 text-sm font-medium text-yellow-400 transition-colors hover:bg-yellow-400/20"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Admin
                </Link>
              )}

              <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5">
                {user.role !== "admin" && (
                  <>
                    <span className="h-6 w-6 shrink-0 rounded-full bg-yellow-400" />
                    <span className="max-w-[100px] truncate text-sm font-medium text-zinc-200">
                      {user.name}
                    </span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-red-400"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
