import { Link } from 'react-router-dom';

function HomeBenessere() {
  return (
    <div>
      <h1>Benessere</h1>
      <p style={{ color: "#666", fontWeight: "500", fontSize: "1.1em" }}>
  Scopriamo la qualità del tuo sonno nell'ultima settimana! 💤
</p>
      <Link to="/benessere/domande">
        <button>Avanti</button>
      </Link>
    </div>
  );
}

export default HomeBenessere;
