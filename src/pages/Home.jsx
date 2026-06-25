import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { Categories } from "../components/Categories";
import { Products } from "../components/Products";
import { Testimonials } from "../components/Testimonials";
import { Footer } from "../components/Footer";

function Home({ addToCart, cart }) {
  return (
    <>
      <Navbar cart={cart} />
      <Hero />
      <Categories />
      <Products addToCart={addToCart} />
      <Testimonials />
      <Footer />
    </>
  );
}

export default Home;