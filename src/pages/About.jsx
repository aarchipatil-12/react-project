import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <h1>ABOUT MYSTORE</h1>

       <p style={{ maxWidth: "600px", margin: "auto", fontSize: "18px" }}>
        MyStore is a modern e-commerce platform that provides high-quality electronics
        at affordable prices. We offer a wide range of products, including
        smartphones, laptops, smart watches, headphones, and accessories from trusted
        brands. Our focus is on customer satisfaction through reliable products, fast
        delivery, and excellent service. At MyStore, we aim to make online shopping
        easy, convenient, and enjoyable for everyone.
        </p>
        
        <div style={{ marginTop: "30px" }}>
          <h3>⭐ Our Mission ⭐</h3>
          <p>To Make Online Shopping Simple, Fast, And Reliable.</p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;