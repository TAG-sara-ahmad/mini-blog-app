import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { Blog } from "../../types";
import { BlogAPI } from "../api";
import { fetchCurrentUser } from "../redux/slices/authSlice";
import type { AppDispatch, RootState } from "../redux/store";
import BlogForm from "./BlogForm";

/* --- MyBlogs uses use() to fetch user's blogs and shows optimistic list when creating --- */

function MyBlogs({ go }: { go: (r: string) => void }) {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [refresh, setRefresh] = useState(false);
  useEffect(() => {
    dispatch(fetchCurrentUser());

    setBlogs(BlogAPI.findByAuthor(user?.id) ?? []);
  }, [dispatch, refresh, user]);

  const [editing, setEditing] = useState<string | null>(null);

  return (
    <>
      {!user ? (
        <>
          <p>Please login</p>
        </>
      ) : (
        <div className="p-6 max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">My Blogs</h2>
            <button
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 transition text-white font-medium rounded-lg shadow"
              onClick={() => go("create")}
            >
              + New Blog
            </button>
          </div>

          {editing ? (
            <BlogForm
              editingId={editing}
              onDone={() => {
                setEditing(null);
                setRefresh(!refresh);
              }}
            />
          ) : (
            <div className="space-y-5">
              {(!blogs || blogs?.length === 0) && (
                <div className="p-6 bg-gray-50 border rounded-lg text-gray-500 text-center">
                  No blogs yet. Create your first one!
                </div>
              )}
              {blogs?.map((b: Blog) => (
                <div
                  key={b.id}
                  className="p-5 bg-white border rounded-xl shadow hover:shadow-md transition"
                >
                  <h3 className="text-xl font-semibold text-gray-900">
                    {b.title}
                  </h3>
                  <div className="text-sm text-gray-500 mt-1">
                    {new Date(b.createdAt).toLocaleString()}
                  </div>
                  <p className="mt-3 text-gray-700 leading-relaxed">
                    {b.content}
                  </p>
                  <div className="mt-4 flex gap-3">
                    <button
                      className="px-3 py-1.5 bg-yellow-500 hover:bg-yellow-600 text-white text-sm rounded-lg transition"
                      onClick={() => setEditing(b.id)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-sm rounded-lg transition"
                      onClick={async () => {
                        if (!confirm("Delete?")) return;
                        await BlogAPI.delete(b.id);
                        go("/myBlogs");
                      }}
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default MyBlogs;
