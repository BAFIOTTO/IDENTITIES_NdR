import { Link } from 'react-router-dom';

function HomeInclusione() {
  return (
    <div>
      <h1>Inclusione</h1>
      <p style={{ color: "#666", fontWeight: "500", fontSize: "1.1em" }}>
      Parliamo un po' di politiche a favore dell'integrazione di persone di origine straniera!
</p>
      <Link to="/inclusione/domande">
        <button>Avanti</button>
      </Link>
    </div>
  );
}
export default HomeInclusione;