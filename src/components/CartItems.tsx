import { type FC, type JSX } from "react";
import { useCartDispatch, useCartSelector } from "../store/hooks";
import { addToCart, removeFromCart } from "../store/cart-slice";
import type { CartItem } from "../types/data-types";

const CartItems: FC = (): JSX.Element => {
  const dispatch = useCartDispatch();
  const cartItems = useCartSelector((state) => state.cart.items);
  const totalPrice = cartItems.reduce(
    (val, item) => val + item.price * item.quantity,
    0,
  );
  const formattedTotalPrice = totalPrice.toFixed(2);
  const handleAddToCart = (item: CartItem): void => {
    dispatch(addToCart({ ...item }));
  };
  const handleRemoveFromCart = (id: string) => {
    dispatch(removeFromCart(id));
  };
  return (
    <div id="cart">
      {cartItems.length === 0 && <p>No items in cart!</p>}
      {cartItems.length > 0 && (
        <ul id="cart-items">
          {cartItems.map((item) => {
            const formattedPrice = `$${item.price.toFixed(2)}`;

            return (
              <li key={item.id}>
                <div>
                  <span>{item.title}</span>
                  <span> ({formattedPrice})</span>
                </div>
                <div className="cart-item-actions">
                  <button onClick={() => handleRemoveFromCart(item.id)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleAddToCart(item)}>+</button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <p id="cart-total-price">
        Cart Total: <strong>${formattedTotalPrice}</strong>
      </p>
    </div>
  );
};

export default CartItems;
