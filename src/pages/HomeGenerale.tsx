import { Link } from "react-router-dom";



function HomeGenerale() {
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <img
        src="/Logo_IDENTITIES.png"
        alt="Logo Identità"
        style={{ width: "200px", height: "auto", display: "block", margin: "0 auto", padding: "1em" }}
      />

      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Benvenuto/a :)</h1>
        <h2>Da dove vuoi iniziare il tuo viaggio? 🌍</h2>

        <div style={{ marginTop: "30px" }}>
          <Link to="/identita">
            <button style={{ margin: "10px", padding: "10px 20px" }}>Identità</button>
          </Link>
          <Link to="/benessere">
            <button style={{ margin: "10px", padding: "10px 20px" }}>Benessere</button>
          </Link>
          <Link to="/inclusione">
            <button style={{ margin: "10px", padding: "10px 20px" }}>Inclusione</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HomeGenerale;
