import { Navbar } from "../components/Navbar";
import { Products } from "../components/Products";
import { Footer } from "../components/Footer";

function Shop({ addToCart, cart }) {
  return (
    <>
      <Navbar cart={cart} />

      <div style={{ textAlign: "center", padding: "20px" }}>
        <h1>SHOP PAGE</h1>
      </div>

      <Products addToCart={addToCart} />

      <Footer />
    </>
  );
}

export default Shop;