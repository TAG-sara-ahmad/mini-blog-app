import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser, logout } from "../redux/slices/authSlice";
import type { AppDispatch, RootState } from "../redux/store";

export default function Navbar({ go }: { go: (r: string) => void }) {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  return (
    <nav className="bg-white border-b shadow-sm px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-5">
        <button
          className="text-lg font-bold text-blue-600 hover:opacity-80 transition"
          onClick={() => go("/")}
        >
          MiniBlogApp 🏠
        </button>
        {user?.role === "admin" && (
          <button
            className="hover:text-blue-600 transition"
            onClick={() => go("/")}
          >
            Blogs
          </button>
        )}
        {user && user?.role !== "admin" && (
          <button
            className="hover:text-blue-600 transition"
            onClick={() => go("myblogs")}
          >
            My Blogs
          </button>
        )}
        {user?.role === "admin" && (
          <button
            className="hover:text-blue-600 transition"
            onClick={() => go("admin")}
          >
            Admin
          </button>
        )}
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-sm text-gray-700 font-medium">
              {user.name} <span className="text-gray-400">({user.role})</span>
            </span>
            <button
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-lg shadow transition"
              onClick={async () => {
                dispatch(logout());
                go("/");
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              className="px-4 py-1.5 rounded-lg hover:bg-gray-100 transition"
              onClick={() => go("login")}
            >
              Login
            </button>
            <button
              className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow transition"
              onClick={() => go("signup")}
            >
              Sign Up
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
