import ItemCount from "./ItemCount";

function ItemDetail({ product }) {
  return (
    <div style={{ border: "1px solid #aaa", padding: "2rem", borderRadius: "10px" }}>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p><strong>Precio:</strong> ${product.price}</p>
      <ItemCount stock={5} initial={1} />
    </div>
  );
}

export default ItemDetail;