import { createSlice, PayloadAction } from '@reduxjs/toolkit';
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], total: 0 },
  reducers: {
    addItemToCart: (state: any, action: PayloadAction<any>) => {
      const existingItem = state.items.find((item: any) => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    removeItemFromCart: (state: any, action: PayloadAction<number>) => {
      state.items = state.items.filter((item: any) => item.id !== action.payload);
    },
  },
});
export const selectTotalPrice = (state: any) => 
  state.cart.items.reduce((total: number, item: any) => total + (item.discountedPrice * (item.quantity || 1)), 0);
export const { addItemToCart, removeItemFromCart } = cartSlice.actions;
export default cartSlice.reducer;
