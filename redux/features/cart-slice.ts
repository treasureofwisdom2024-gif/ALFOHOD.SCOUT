import { createSlice, PayloadAction } from '@reduxjs/toolkit';
interface CartItem {
  id: number;
  title: string;
  discountedPrice: number;
  quantity: number;
  imgs?: {
    thumbnails: string[];
  };
}
interface CartState {
  items: CartItem[];
}
const initialState: CartState = {
  items: [],
};
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItemToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    removeItemFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});
export const selectTotalPrice = (state: any) => 
  state.cartReducer.items.reduce((total: number, item: any) => 
    total + (item.discountedPrice * (item.quantity || 1)), 0);
export const { addItemToCart, removeItemFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
