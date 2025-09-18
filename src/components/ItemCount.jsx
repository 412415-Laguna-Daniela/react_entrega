import { useState } from "react";

function ItemCount({ stock, initial }) {
  const [count, setCount] = useState(initial);

  const increase = () => {
    if (count < stock) setCount(count + 1);
  };

  const decrease = () => {
    if (count > 1) setCount(count - 1);
  };

  return (
    <div>
      <button onClick={decrease}>-</button>
      <span style={{ margin: "0 1rem" }}>{count}</span>
      <button onClick={increase}>+</button>
      <div style={{ marginTop: "1rem" }}>
        <button>Agregar al carrito</button>
      </div>
    </div>
  );
}

export default ItemCount;