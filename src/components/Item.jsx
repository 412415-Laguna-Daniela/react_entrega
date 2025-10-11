import { Link } from "react-router-dom";
export default function Item({ item }) {
  return (
    <div>
      <img src={item.image || "/placeholder.png"} alt={item.name} style={{width:200}} />
      <h3>{item.name}</h3>
      <p>${item.price}</p>
      <Link to={`/item/${item.id}`}>Ver detalle</Link>
    </div>
  );
}
