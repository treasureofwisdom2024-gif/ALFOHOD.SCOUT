import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import cartReducer from './features/cart-slice';
export const store = configureStore({
  reducer: {
    cartReducer,
  },
});
// إعدادات الـ TypeScript عشان الكود يبقى فاهم الـ State والـ Dispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
