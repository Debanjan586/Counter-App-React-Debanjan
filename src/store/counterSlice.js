import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    list: [],
  },
  reducers: {
    addCounter: (state, action) => {
      state.list.push({ id: Date.now(), name: action.payload, value: 0 });
    },
    increment: (state, action) => {
      const item = state.list.find((c) => c.id === action.payload);
      if (item) item.value += 1;
    },
    decrement: (state, action) => {
      const item = state.list.find((c) => c.id === action.payload);
      if (item) item.value -= 1;
    },
    resetCounter: (state, action) => {
      const item = state.list.find((c) => c.id === action.payload);
      if (item) item.value = 0;
    },
    deleteCounter: (state, action) => {
      state.list = state.list.filter((c) => c.id !== action.payload);
    },
    updateName: (state, action) => {
      const { id, newName } = action.payload;
      const item = state.list.find((c) => c.id === id);
      if (item) item.name = newName;
    },
  },
});

export const {
  addCounter,
  increment,
  decrement,
  resetCounter,
  deleteCounter,
  updateName,
} = counterSlice.actions;

export default counterSlice.reducer;
