/* Using `use()` to read data (suspends while the promise resolves). We wrap API calls with cached() so multiple renders reuse the same promise. */

import { use, useEffect, useState } from "react";

import type { Blog, User } from "../../types";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

export default function AllBlogsList({ go }: { go: (r: string) => void }) {
  const { list: blogs } = useSelector((state: RootState) => state.blogs);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {});
  const findUserName = (id: string) =>
    users.find((u: User) => u.id === id)?.name ?? "Unknown";

  if (!blogs || blogs.length === 0)
    return <div className="p-6">No blogs yet</div>;
  return (
    <div className="p-6 grid md:grid-cols-2 gap-4">
      {blogs.map((b: Blog) => (
        <div key={b.id} className="p-4 border rounded bg-white shadow-sm">
          <h3 className="text-lg font-semibold">{b.title}</h3>
          <div className="text-xs text-gray-600">
            By {findUserName(b.authorId)} •{" "}
            {new Date(b.createdAt).toLocaleString()}
          </div>
          <p className="mt-2 text-sm line-clamp-3">{b.content}</p>
          <div className="mt-3 flex gap-2">
            <button
              className="px-2 py-1 border rounded"
              onClick={() => go("view:" + b.id)}
            >
              View
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
