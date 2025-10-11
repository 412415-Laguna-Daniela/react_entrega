import { useState } from "react";
import ItemCount from "./ItemCount";
import { useCart } from "../context/CartContext";

export default function ItemDetail({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (qty) => {
    addItem(product, qty);
    setAdded(true);
  };

  return (
    <div>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>Precio: ${product.price}</p>
      <p>Stock: {product.stock}</p>

      { product.stock === 0 && <p>Producto sin stock</p> }

      {!added && product.stock > 0 ? (
        <ItemCount stock={product.stock} initial={1} onAdd={handleAdd} />
      ) : (
        <div>
          <p>Producto agregado al carrito</p>
          <a href="/cart">Ir al carrito</a>
        </div>
      )}
    </div>
  );
}
