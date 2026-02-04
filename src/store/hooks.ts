import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook,
} from "react-redux";
import type { AppDispatch } from "./store";
import type { Store } from "../types/data-types";

type DispatchFunction = () => AppDispatch;
export const useCartDispatch: DispatchFunction = useDispatch;
export const useCartSelector: TypedUseSelectorHook<Store> = useSelector;
