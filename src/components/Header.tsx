import { type FC, type JSX, useState } from "react";
import Cart from "./Cart";
import { useCartSelector } from "../store/hooks";

const Header: FC = (): JSX.Element => {
  const [cartIsVisible, setCartIsVisible] = useState<boolean>(false);
  const cartQuantity = useCartSelector((state) =>
    state.cart.items.reduce((val, item) => val + item.quantity, 0),
  );
  const handleOpenCartClick = (): void => setCartIsVisible(true);
  const handleCloseCartClick = (): void => setCartIsVisible(false);

  return (
    <>
      {cartIsVisible && <Cart onClose={handleCloseCartClick} />}
      <header id="main-header">
        <div id="main-title">
          <img src="logo.png" alt="Elegant model" />
          <h1>Elegant Redux</h1>
        </div>
        <p>
          <button onClick={handleOpenCartClick}>Cart ({cartQuantity})</button>
        </p>
      </header>
    </>
  );
};

export default Header;
