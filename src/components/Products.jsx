export function Products() {
  const items = [
    {
      name: "iPhone 17",
      price: "₹79,999",
      img: "https://tse1.mm.bing.net/th/id/OIP.g5v1MLA7Z2BvXnT28n5LLgHaD3?w=1200&h=627&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
      {
      name: "MacBook Air",
      price: "₹1,14,999",
      img: "https://th.bing.com/th/id/OIP.POw599ddc2lzKKQKPW_u6AHaHa?w=187&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
      },
      {
      name: "Smart Watch",
      price: "₹2,999",
      img: "https://th.bing.com/th/id/OIP.vs5nWsoJgMVynGFjv8_MpAHaEK?w=298&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    
    },
    {
      name: "Headphones",
      price: "₹1,999",
      img: "https://th.bing.com/th/id/OIP.okP_63Y2CSrRo5srikHjbAHaFj?w=229&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    },
  ];

  return (
    <div style={{ padding: "40px" }}>
      <h2 style={{ textAlign: "center" }}>FEATURED PRODUCTS</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px",
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              width: "220px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              textAlign: "center",
              boxShadow: "0px 2px 10px rgba(0,0,0,0.15)",
              background: "white",
            }}
          >
            {/* IMAGE */}
            <img
              src={item.img}
              alt={item.name}
              style={{
                width: "100%",
                height: "140px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            <h3>{item.name}</h3>
            <h4>{item.price}</h4>

            <button
              style={{
                padding: "10px",
                border: "none",
                background: "#457bef",
                color: "white",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}