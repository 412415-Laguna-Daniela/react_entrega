function CartWidget() {
  return (
    <div style={{position: "relative"}}>
      🛒
      <span style={{position: "absolute", top: "-10px", right: "-10px", backgroundColor: "red", color: "white", borderRadius: "50%", padding: "2px 6px", fontSize: "0.8rem"}}>
        2
      </span>
    </div>
  );
}

export default CartWidget;
