import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

function Contact() {
  return ( 
    <>
      <Navbar />

      <div
        style={{
          textAlign: "center",
          padding: "60px 20px",
        }}
      >
        <h1>CONTACT US 📞</h1>
        <p>We Are Here To Help You Anytime</p>

        <div
          style={{
            marginTop: "30px",
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            alignItems: "center",
          }}
        >
          <input
            placeholder="Your Name"
            style={{
              padding: "10px",
              width: "250px",
            }}
          />

          <input
            placeholder="Your Email"
            style={{
              padding: "10px",
              width: "250px",
            }}
          />

          <textarea
            placeholder="Your Message"
            style={{
              padding: "10px",
              width: "250px",
              height: "100px",
            }}
          />

          <button
            style={{
              padding: "10px 20px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Send Message
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}


export default Contact;