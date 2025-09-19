import { useNavigate } from "react-router-dom";

export default function HomeIdentita() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>Quale delle tue identità vuoi approfondire?</h1>
      <div style={{ marginTop: "2rem" }}>
        <button
          onClick={() => navigate("/identita/domande/a")}
          style={{ margin: "1rem", padding: "1rem 2rem" }}
        >
          Identità scolastica
        </button>
        <button
          onClick={() => navigate("/identita/domande/b")}
          style={{ margin: "1rem", padding: "1rem 2rem" }}
        >
          Identità lavorativa
        </button>
        <button
          onClick={() => navigate("/identita/domande/c")}
          style={{ margin: "1rem", padding: "1rem 2rem" }}
        >
          Identità interpersonale
        </button>
        <button
          onClick={() => navigate("/identita/domande/d")}
          style={{ margin: "1rem", padding: "1rem 2rem" }}
        >
          Identità romantica
        </button>
      </div>
    </div>
  );
}