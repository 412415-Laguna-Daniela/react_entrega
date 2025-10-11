import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { fetchAllProducts, fetchProductsByCategory } from "../services/productsService";
import ItemList from "./ItemList";

export default function ItemListContainer({ greeting }) {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const promise = categoryId ? fetchProductsByCategory(categoryId) : fetchAllProducts();
    promise.then(res => {
      setItems(res);
      setLoading(false);
    });
  }, [categoryId]);

  if (loading) return <p>Cargando productos...</p>;
  if (items.length === 0) return <p>No hay productos para mostrar.</p>;

  return (
    <div>
      <h2>{greeting}</h2>
      <ItemList items={items} />
    </div>
  );
}
