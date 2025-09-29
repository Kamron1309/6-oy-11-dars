import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: JSON.parse(localStorage.getItem("cart")) || [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    getData(state, { payload }) {
      const existingItem = state.data.find((value) => value.id === payload.id);
      
      if (existingItem) {
        state.data = state.data.map((item) => {
          if (item.id === payload.id) {
            const newCount = item.count + 1;
            return {
              ...item,
              count: newCount,
              userPrice: newCount * item.price,
            };
          }
          return item;
        });
      } else {
        state.data = [
          ...state.data,
          { ...payload, count: 1, userPrice: payload.price },
        ];
      }
      localStorage.setItem("cart", JSON.stringify(state.data));
    },
    
    incrementQuantity(state, { payload }) {
      state.data = state.data.map((item) => {
        if (item.id === payload) {
          const newCount = item.count + 1;
          return {
            ...item,
            count: newCount,
            userPrice: newCount * item.price,
          };
        }
        return item;
      });
      localStorage.setItem("cart", JSON.stringify(state.data));
    },
    
    decrementQuantity(state, { payload }) {
      state.data = state.data.map((item) => {
        if (item.id === payload && item.count > 1) {
          const newCount = item.count - 1;
          return {
            ...item,
            count: newCount,
            userPrice: newCount * item.price,
          };
        }
        return item;
      });
      localStorage.setItem("cart", JSON.stringify(state.data));
    },
    
    removeItem(state, { payload }) {
      state.data = state.data.filter((item) => item.id !== payload);
      localStorage.setItem("cart", JSON.stringify(state.data));
    },
    
    clearCart(state) {
      state.data = [];
      localStorage.setItem("cart", JSON.stringify(state.data));
    },
  },
});

export const { 
  getData, 
  incrementQuantity, 
  decrementQuantity, 
  removeItem, 
  clearCart 
} = cartSlice.actions;
export default cartSlice.reducer;