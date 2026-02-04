import { configureStore } from "@reduxjs/toolkit";
import { cartSlice } from "./cart-slice";
import type { Store } from "../types/data-types";

export const store = configureStore<Store>({
  reducer: {
    cart: cartSlice.reducer,
  },
});

export type AppDispatch = typeof store.dispatch;
