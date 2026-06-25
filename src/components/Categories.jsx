export function Categories() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>SHOP BY CATEGORY</h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          marginTop: "20px",
        }}
      >
        <div>📱 Mobiles</div>
        <div>💻 Laptops</div>
        <div>⌚ Watches</div>
        <div>🎧 Audio Devices</div>
        <div>📷 Cameras</div>
      </div>
    </div>
  );
}