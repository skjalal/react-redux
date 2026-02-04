import type { PayloadAction, WritableDraft } from "@reduxjs/toolkit";

type ProductProps = {
  id: string;
  image: string;
  title: string;
  price: number;
  description: string;
};

type CartProps = {
  onClose: () => void;
};

type CartItem = {
  id: string;
  title: string;
  price: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
};

type CartPayload = {
  id: string;
  title: string;
  price: number;
};

type CartReducerType = {
  addToCart: (
    state: WritableDraft<CartState>,
    action: PayloadAction<CartPayload>,
  ) => void;
  removeFromCart: (
    state: WritableDraft<CartState>,
    action: PayloadAction<string>,
  ) => void;
};

type Store = {
  cart: CartState;
};

export type {
  ProductProps,
  CartProps,
  CartState,
  CartItem,
  CartReducerType,
  CartPayload,
  Store,
};
