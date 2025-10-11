// ItemCount.jsx
import React, { useState } from "react";
export default function ItemCount({ stock, initial = 1, onAdd }) {
  const [qty, setQty] = useState(initial);
  const inc = () => setQty(q => Math.min(q + 1, stock));
  const dec = () => setQty(q => Math.max(q - 1, 1));
  return (
    <div>
      <button onClick={dec}>-</button>
      <span>{qty}</span>
      <button onClick={inc}>+</button>
      <button disabled={stock === 0} onClick={() => onAdd(qty)}>
        Agregar al carrito
      </button>
    </div>
  );
}
