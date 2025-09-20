"use client";

import { useSelector } from "react-redux";
import { BlogAPI } from "../api";
import type { RootState } from "../redux/store";
import { useActionState, useEffect, useState } from "react";
import type { Blog } from "../../types";

export default function BlogForm({
  onDone,
  editingId,
}: {
  onDone: () => void;
  editingId?: string | null;
}) {
  const { user } = useSelector((state: RootState) => state.auth);

  // local state to hold blog being edited
  const [blog, setBlog] = useState<Blog | null>(null);

  // fetch blog only if editing
  useEffect(() => {
    if (editingId) {
      BlogAPI.findById(editingId).then((data) => {
        if (data) setBlog(data);
      });
    }
  }, [editingId]);

  const handleSave = async (
    _prevState: any,
    formData: FormData
  ): Promise<any> => {
    const title = formData?.get("title") as string;
    const content = formData?.get("content") as string;

    if (!title || !content) return alert("Fill both, the title & the content");

    try {
      if (editingId) {
        await BlogAPI.update(editingId, { title, content });
      } else {
        await BlogAPI.create(user?.id, title, content);
      }
      onDone();
    } catch (e) {
      return { error: "Error occurred while creating/updating the blog" };
    }
  };

  const [_, formAction, isPending] = useActionState(handleSave, undefined);

  return (
    <form
      action={formAction}
      className="max-w-2xl mx-auto p-6 bg-white rounded shadow"
    >
      <h2 className="text-xl font-semibold mb-4">
        {editingId ? "Edit" : "Create"} Blog
      </h2>

      <div className="mb-2">
        <label className="block text-sm">Title</label>
        <input
          className="w-full border p-2 rounded"
          name="title"
          defaultValue={blog?.title ?? ""}
        />
      </div>

      <div className="mb-2">
        <label className="block text-sm">Content</label>
        <textarea
          className="w-full border p-2 rounded h-40"
          name="content"
          defaultValue={blog?.content ?? ""}
        />
      </div>

      <div className="flex gap-2">
        <button
          className="bg-blue-600 text-white px-3 py-2 rounded"
          disabled={isPending}
          type="submit"
        >
          {isPending ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          className="px-3 py-2 border rounded"
          onClick={onDone}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
