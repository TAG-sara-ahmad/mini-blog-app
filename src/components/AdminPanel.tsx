import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { Blog, User } from "../../types";
import {
  asyncaddBlogs,
  asyncaddUsers,
  asyncReadBlogs,
  asyncReadUsers,
  BlogAPI,
  readUsers,
} from "../api";
import { fetchCurrentUser } from "../redux/slices/authSlice";
import { fetchBlogs } from "../redux/slices/blogSlice";
import type { AppDispatch, RootState } from "../redux/store";

// Recharts imports
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function AdminPanel() {
  const dispatch = useDispatch<AppDispatch>();
  const { list: blogs } = useSelector((state: RootState) => state.blogs);
  const { user } = useSelector((state: RootState) => state.auth);
  const users = readUsers();

  const [period, setPeriod] = useState<"month" | "year">("month");

  useEffect(() => {
    dispatch(fetchCurrentUser());
    dispatch(fetchBlogs());
  }, [dispatch]);

  const reload = () => {
    dispatch(fetchCurrentUser());
    dispatch(fetchBlogs());
  };

  // ✅ حساب البيانات للرسم البياني
  const chartData = useMemo(() => {
    const now = new Date();
    const filteredBlogs = blogs.filter((b) => {
      const date = new Date(b.createdAt);
      return period === "month"
        ? date >= new Date(now.getFullYear(), now.getMonth() - 1, now.getDate())
        : date >=
            new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
    });

    const filteredUsers = users.filter((u) => {
      const date = new Date(u.createdAt);
      return period === "month"
        ? date >= new Date(now.getFullYear(), now.getMonth() - 1, now.getDate())
        : date >=
            new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
    });

    return [
      {
        name: period === "month" ? "Last 30 Days" : "Last Year",
        Blogs: filteredBlogs.length,
        Users: filteredUsers.length,
      },
    ];
  }, [blogs, users, period]);

  return (
    <div className="p-6 space-y-8">
      {/* Current User Info */}
      <div className="bg-blue-50 p-4 rounded shadow border border-blue-200">
        <h2 className="text-xl font-semibold mb-2">Logged in as:</h2>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium">{user?.name}</p>
            <p className="text-sm text-gray-600">{user?.email}</p>
            <p className="text-sm italic">Role: {user?.role}</p>
          </div>
          <div className="mt-2 sm:mt-0">
            <span className="px-3 py-1 text-xs rounded-full bg-green-200 text-green-800">
              Admin Dashboard
            </span>
          </div>
        </div>
      </div>

      {/* Analytics Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">Analytics</h3>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as "month" | "year")}
            className="border rounded p-2 text-sm"
          >
            <option value="month">Last Month</option>
            <option value="year">Last Year</option>
          </select>
        </div>

        <div className="bg-white rounded shadow p-4">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="Blogs"
                stroke="#3b82f6"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="Users"
                stroke="#10b981"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Users Section */}
      <section>
        <h3 className="font-semibold mb-2">Users</h3>
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">Email</th>
                <th className="p-2 text-left">Role</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u: User) => (
                <tr key={u.id} className="border-t">
                  <td className="p-2">{u.name}</td>
                  <td className="p-2">{u.email}</td>
                  <td className="p-2">{u.role}</td>
                  <td className="p-2">
                    <div className="flex gap-2 justify-center">
                      <button
                        className="px-2 py-1 border rounded disabled:opacity-50"
                        disabled={u.id === user?.id}
                        onClick={async () => {
                          await asyncaddUsers(
                            (
                              await asyncReadUsers()
                            ).map((usr) =>
                              usr.id === u.id
                                ? {
                                    ...usr,
                                    role:
                                      usr.role === "admin" ? "user" : "admin",
                                  }
                                : usr
                            )
                          );
                          reload();
                        }}
                      >
                        Toggle Role
                      </button>
                      <button
                        className="px-2 py-1 border rounded text-red-600 disabled:opacity-50"
                        disabled={u.id === user?.id}
                        title={
                          u.id === user?.id
                            ? "You cannot delete your own account."
                            : undefined
                        }
                        onClick={async () => {
                          if (!confirm("Delete user?")) return;
                          await asyncaddUsers(
                            (
                              await asyncReadUsers()
                            ).filter((usr) => usr.id !== u.id)
                          );
                          await asyncaddBlogs(
                            (
                              await asyncReadBlogs()
                            ).filter((b) => b.authorId !== u.id)
                          );
                          reload();
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Blogs Section */}
      <section>
        <h3 className="font-semibold mb-2">All Blogs</h3>
        <div className="space-y-3">
          {blogs.map((b: Blog) => (
            <div
              key={b.id}
              className="p-3 bg-white border rounded flex justify-between"
            >
              <div>
                <div className="font-semibold">{b.title}</div>
                <div className="text-xs text-gray-600">
                  {new Date(b.createdAt).toLocaleString()}
                </div>
                <div className="text-sm mt-1">
                  {b.content.slice(0, 200)}
                  {b.content.length > 200 ? "..." : ""}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  className="px-2 py-1 border rounded"
                  onClick={async () => {
                    const nt = prompt("Edit title", b.title);
                    if (nt === null) return;
                    const nc = prompt("Edit content", b.content);
                    if (nc === null) return;
                    await BlogAPI.update(b.id, { title: nt, content: nc });
                    reload();
                  }}
                >
                  Edit
                </button>
                <button
                  className="px-2 py-1 border rounded text-red-600"
                  onClick={async () => {
                    if (!confirm("Delete blog?")) return;
                    await BlogAPI.delete(b.id);
                    reload();
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AdminPanel;
