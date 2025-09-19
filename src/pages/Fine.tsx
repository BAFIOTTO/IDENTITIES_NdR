import { useEffect } from "react"; // AGGIUNGI QUESTO
import { useNavigate } from "react-router-dom";

function Fine() {
  const navigate = useNavigate();
  
  // AGGIUNGI QUESTO EFFECT
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div style={{ textAlign: "center", padding: 40 }}>
      <h2>Grazie per aver partecipato!</h2>
      <p style={{ fontSize: '18px', marginBottom: '2rem', color: "#666" }}>
        Seguici sulla nostra pagina Instagram per non perdere i nostri nuovi lavori!
      </p>
      <a
        href="https://www.instagram.com/identities_erc/"
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: "inline-block", margin: "20px 0" }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Instagram_logo_2022.svg/120px-Instagram_logo_2022.svg.png"
          alt="Instagram logo"
          width={80}
        />
      </a>
      <br />
      <button onClick={() => navigate("/")}>Torna alla Home</button>
    </div>
  );
}

export default Fine;
