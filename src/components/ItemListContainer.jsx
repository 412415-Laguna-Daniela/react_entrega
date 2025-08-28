function ItemListContainer({ greeting }) {
  return (
    <section style={{textAlign: "center", padding: "2rem"}}>
      <h2 style={{fontSize: "2rem", color: "#987df3ff"}}>{greeting}</h2>
      <p style={{color: "#6f5bb3ff", marginTop: "0.5rem"}}>Muy pronto vas a ver nuestro catálogo exclusivo 💖</p>
    </section>
  );
}

export default ItemListContainer;
