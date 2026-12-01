
function Navbar() {
  return (
    <nav style={{
      backgroundColor: "#1e293b",
      padding: "18px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "white"
    }}>
      <h2 style={{ color: "white", margin: 0 }}>UniSphere</h2>

      <div style={{ display: "flex", gap: "25px" }}>
        <a href="#home" style={{ color: "white", textDecoration: "none" }}>Home</a>
        <a href="#about" style={{ color: "white", textDecoration: "none" }}>About</a>
        <a href="#services" style={{ color: "white", textDecoration: "none" }}>Services</a>
        <a href="#contact" style={{ color: "white", textDecoration: "none" }}>Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
