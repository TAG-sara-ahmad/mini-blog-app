import { useSelector } from "react-redux";
import { Route, Routes, useNavigate } from "react-router-dom";
import AdminPanel from "./components/AdminPanel";
import BlogForm from "./components/BlogForm";
import Login from "./components/Login";
import MyBlogs from "./components/MyBlogs";
import Navbar from "./components/Navbar";
import Signup from "./components/SignUp";
import type { RootState } from "./redux/store";

export default function App() {
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  return (
    <>
      <div className="min-h-screen bg-gray-50 m-3">
        <Navbar go={(path) => navigate(path)} />

        <main className="w-full h-full p-2">
          <Routes>
            <Route
              path="/"
              element={<MyBlogs go={(path) => navigate(path)} />}
            />
            <Route
              path="/login"
              element={<Login onSuccess={handleAuthSuccess} />}
            />
            <Route
              path="/signup"
              element={<Signup onSuccess={handleAuthSuccess} />}
            />
            <Route
              path="/myblogs"
              element={<MyBlogs go={(p) => navigate(p)} />}
            />
            <Route
              path="/create"
              element={<BlogForm onDone={() => navigate("/myblogs")} />}
            />
            <Route
              path="/admin"
              element={
                user?.role !== "admin" ? (
                  <div className="p-6">Access denied</div>
                ) : (
                  <AdminPanel />
                )
              }
            />
          </Routes>
        </main>

        <footer className="text-center text-xs text-gray-500 py-6">
          MiniBlog &copy; {new Date().getFullYear()}
        </footer>
      </div>
    </>
  );

  function handleAuthSuccess() {
    navigate("/myBlogs");
  }
}
