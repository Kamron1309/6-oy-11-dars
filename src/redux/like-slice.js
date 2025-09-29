import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: JSON.parse(localStorage.getItem("like")) || [],
};

const likeSlice = createSlice({
  name: "like",
  initialState,
  reducers: {
    addToLike(state, { payload }) {
      if (!state.data.find((value) => value.id === payload.id)) {
        state.data = [...state.data, { ...payload }];
        localStorage.setItem("like", JSON.stringify(state.data));
      }
    },
    removeFromLike(state, { payload }) {
      state.data = state.data.filter((item) => item.id !== payload);
      localStorage.setItem("like", JSON.stringify(state.data));
    },
    clearLike(state) {
      state.data = [];
      localStorage.setItem("like", JSON.stringify(state.data));
    },
  },
});

export const { addToLike, removeFromLike, clearLike } = likeSlice.actions;
export default likeSlice.reducer;