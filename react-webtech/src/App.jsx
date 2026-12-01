
function App() {
  return (
    <div style={{ fontFamily: "Arial", textAlign: "center" }}>

      <section style={{
        backgroundColor: "#f1f5f9",
        padding: "80px 20px"
      }}>
        <h1 style={{ color: "#1e293b", fontSize: "40px" }}>
          Welcome to UniSphere
        </h1>

        <p style={{ color: "#475569", fontSize: "18px" }}>
          Learn, Explore and Grow with Us.
        </p>

        <button style={{
          backgroundColor: "#2563eb",
          color: "white",
          padding: "12px 25px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}>
          Get Started
        </button>
      </section>

      <section style={{ padding: "40px 20px" }}>
        <h2>About Our Website</h2>

        <p>
          UniSphere helps students learn, explore and grow together in one digital space.
        </p>
      </section>

      <footer style={{
        backgroundColor: "#1e293b",
        color: "white",
        padding: "20px"
      }}>
        <p>© 2026 UniSphere. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
