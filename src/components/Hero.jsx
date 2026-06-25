export function Hero() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "100px 20px",
        background:
          "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1600')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white",
      }}
    >
      <h1 style={{ fontSize: "50px" }}>
        Welcome To MyStore
      </h1>

      <p style={{ fontSize: "20px" }}>
        We provide quality products at affordable
        prices with excellent customer service.
      </p>

      <button
        style={{
          padding: "12px 25px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Shop Now
      </button>
    </div>
  );
}