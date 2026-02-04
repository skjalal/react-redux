import { type FC, type JSX } from "react";
import { createPortal } from "react-dom";
import CartItems from "./CartItems";
import type { CartProps } from "../types/data-types";

const Cart: FC<CartProps> = ({ onClose }): JSX.Element => {
  return createPortal(
    <>
      <div className="cart-backdrop" />
      <dialog id="cart-modal" open>
        <h2>Your Cart</h2>
        <CartItems />
        <p id="cart-actions">
          <button onClick={onClose}>Close</button>
        </p>
      </dialog>
    </>,
    document.getElementById("modal")!,
  );
};

export default Cart;
