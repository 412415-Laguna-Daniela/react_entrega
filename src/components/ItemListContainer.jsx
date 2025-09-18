import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";
import ItemList from "./ItemList";

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    // Simulamos una promesa con delay
    const fetchProducts = new Promise((resolve) => {
      setTimeout(() => {
        if (categoryId) {
          resolve(products.filter((p) => p.category === categoryId));
        } else {
          resolve(products);
        }
      }, 1000);
    });

    fetchProducts.then((res) => setItems(res));
  }, [categoryId]);

  
  return (
    <section style={{textAlign: "center", padding: "2rem"}}>
      <h2 style={{fontSize: "2rem", color: "#987df3ff"}}>{greeting}</h2>
      <ItemList items={items} />
    </section>
  );
}

export default ItemListContainer;
