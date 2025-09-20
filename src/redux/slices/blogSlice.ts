// src/features/blog/blogSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { BlogAPI } from "../../api";

export const fetchBlogs = createAsyncThunk("blogs/fetchBlogs", async () => {
  return await BlogAPI.findAll();
});

interface BlogState {
  list: any[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: BlogState = {
  list: [],
  status: "idle",
  error: null,
};

const blogSlice = createSlice({
  name: "blogs",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogs.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to fetch blogs";
      });
  },
});

export default blogSlice.reducer;
