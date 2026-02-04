import { type FC, type JSX } from "react";
import type { ProductProps } from "../types/data-types";
import { addToCart } from "../store/cart-slice";
import { useCartDispatch } from "../store/hooks";

const Product: FC<ProductProps> = ({
  id,
  image,
  title,
  price,
  description,
}): JSX.Element => {
  const dispatch = useCartDispatch();
  const handleAddToCart = (): void => {
    dispatch(addToCart({ id, title, price }));
  };
  return (
    <article className="product">
      <img src={image} alt={title} />
      <div className="product-content">
        <div>
          <h3>{title}</h3>
          <p className="product-price">${price}</p>
          <p>{description}</p>
        </div>
        <p className="product-actions">
          <button onClick={handleAddToCart}>Add to Cart</button>
        </p>
      </div>
    </article>
  );
};

export default Product;
