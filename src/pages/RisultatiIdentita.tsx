import { useLocation, useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const coloriBarre = ["#4771b6", "#fcc013", "#ec681d"]; // blu, giallo, arancione
const etichetteBarre = [
  "Impegno",
  "Esplorazione in profondità",
  "Riconsiderazione dell'impegno",
];

const titoliOpzioni: Record<string, string> = {
  a: "Ecco i processi relativi alla tua identità scolastica!",
  b: "Ecco i processi relativi alla tua identità lavorativa!",
  c: "Ecco i processi relativi alla tua identità interpersonale!",
  d: "Ecco i processi relativi alla tua identità romantica!",
};

export default function Risultati() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { risposte: number[]; opzione: string };

  if (!state || !state.risposte || !state.opzione) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Nessun risultato disponibile.</h2>
        <button onClick={() => navigate("/")}>Torna alla Home</button>
      </div>
    );
  }

  const { risposte, opzione } = state;

  // Calcolo corretto dei punteggi:
  const impegno = risposte.slice(0, 5).reduce((acc, val) => acc + val, 0) / 5;
  const esplorazione =
    risposte.slice(5, 10).reduce((acc, val) => acc + val, 0) / 5;
  const riconsiderazione =
    risposte.slice(10, 13).reduce((acc, val) => acc + val, 0) / 3;

  const datiGrafico = [
    { categoria: "Impegno", valore: Number(impegno.toFixed(1)) },
    { categoria: "Esplorazione", valore: Number(esplorazione.toFixed(1)) },
    { categoria: "Riconsiderazione", valore: Number(riconsiderazione.toFixed(1)) },
  ];

  return (
    <div style={{ maxWidth: 700, margin: "2rem auto", padding: "1rem" }}>
      <h2
        style={{
          textAlign: "center",
          marginBottom: 30,
          fontSize: "1.3rem",
          color: "#333",
        }}
      >
        {titoliOpzioni[opzione] || "Risultati per:"}
      </h2>

      {/* Grafico responsive */}
      <div style={{ height: 300, margin: "40px 0" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={datiGrafico}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            barCategoryGap="18%"
          >
            <XAxis dataKey="categoria" tick={false} />
            <YAxis domain={[1, 5]} tick={{ fontSize: 12 }} />
            <Tooltip 
              formatter={(value) => [`${value}`, 'Valore']}
              labelFormatter={(label) => etichetteBarre[datiGrafico.findIndex(item => item.categoria === label)]}
            />
            <Bar dataKey="valore" name="Valore">
              {datiGrafico.map((_entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={coloriBarre[index % coloriBarre.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legenda personalizzata */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        flexWrap: 'wrap',
        margin: '-40px 0 40px 0',
        gap: '20px'
      }}>
        {etichetteBarre.map((etichetta, index) => (
          <div key={`legend-${index}`} style={{ 
            display: 'flex', 
            alignItems: 'center' 
          }}>
            <div style={{
              width: '15px',
              height: '15px',
              backgroundColor: coloriBarre[index],
              marginRight: '8px',
              borderRadius: '3px'
            }}></div>
            <span style={{ fontSize: '14px' }}>{etichetta}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={() => navigate("/identita/fine")}>
          Fine
        </button>
      </div>
    </div>
  );
}
