import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

type RisposteInclusione = {
  [key: string]: number;
};

// Funzione per andare a capo automaticamente
const wrapText = (text: string, maxLineLength: number) => {
  const words = text.split(' ');
  const lines = [];
  let currentLine = '';

  words.forEach(word => {
    if (currentLine.length + word.length + 1 <= maxLineLength) {
      currentLine += (currentLine ? ' ' : '') + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  });
  
  if (currentLine) {
    lines.push(currentLine);
  }
  
  return lines.join('\n');
};

const RisultatiInclusione: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const nomiDomande = [
    "Media Totale",    
    "Mobilità lavoro",
    "Ricongiungimento familiare",
    "Educazione",
    "Salute",
    "Partecipazione politica",
    "Residenza permanente",
    "Accesso cittadinanza",
    "Contrasto discriminazione",
  ];

  if (!location.state || !location.state.risposte) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <h2>Nessun dato disponibile</h2>
        <p>Completa prima il questionario per vedere i risultati.</p>
        <button onClick={() => navigate('/inclusione/domande')}>Vai al Questionario</button>
      </div>
    );
  }

  const risposte: RisposteInclusione = location.state.risposte;

  const convertiScala = (valore: number): number => {
    return Math.round((valore - 1) * 20 + 20);
  };

  const valoriDomande = Object.values(risposte).map(convertiScala);
  const mediaTotale = Math.round(
    valoriDomande.reduce((sum, val) => sum + val, 0) / valoriDomande.length
  );

  const datiRadar = nomiDomande.map((nome, index) => {
    if (index === 0) {
      return { soggetto: nome, punteggio: mediaTotale, fullMark: 100 };
    } else {
      return { soggetto: nome, punteggio: valoriDomande[index - 1], fullMark: 100 };
    }
  });

  const dettagliRisultati = Object.entries(risposte).map(([index, valore]) => ({
    domanda: nomiDomande[parseInt(index) + 1],
    originale: valore,
    convertito: convertiScala(valore)
  }));

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ color: '#2c3e50' }}>Ecco i risultati riguardo la tua inclusività!</h1>

      {/* Grafico Radar con etichette che vanno a capo */}
      <div className="contenitore-grafico">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={datiRadar}>
            <PolarGrid stroke="#ccc" />
            <PolarAngleAxis 
              dataKey="soggetto" 
              tick={({ payload, x, y, textAnchor }) => {
                const maxLineLength = 10;
                const wrappedText = wrapText(payload.value, maxLineLength);
                
                // Sposta "Media Totale" più in alto
                const isMediaTotale = payload.value === "Media Totale";
                const adjustedY = isMediaTotale ? y - 15 : y; // Sposta di 15px più in alto
                
                return (
                  <g transform={`translate(${x},${adjustedY})`}>
                    <text
                      textAnchor={textAnchor}
                      fontSize={9}
                      fill="#333"
                    >
                      {wrappedText.split('\n').map((line, i) => (
                        <tspan x={0} dy={i === 0 ? 0 : '1em'} key={i}>
                          {line}
                        </tspan>
                      ))}
                    </text>
                  </g>
                );
              }}
            />
            <PolarRadiusAxis angle={90} domain={[20, 100]} tick={{ fontSize: 8 }} />
            <Radar name="Punteggio (20-100)" dataKey="punteggio" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
            <Tooltip formatter={(value) => [`${value} punti`, 'Punteggio']} />
            {/* LEGENDA RIMOSSA - <Legend fontSize={10} /> */}
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Resto del componente rimane invariato */}
      <div className="card">
        <h3 style={{ textAlign: 'center', marginBottom: '2rem' }}>Dettagli dei Punteggi</h3>
        
        <div className="tabella-risultati">
          <div className="tabella-header">Domanda</div>
          <div className="tabella-header">Punteggio (1-5)</div>
          <div className="tabella-header">Punteggio (20-100)</div>
          
          {dettagliRisultati.map((risultato, index) => (
            <React.Fragment key={index}>
              <div className="tabella-cella">{risultato.domanda}</div>
              <div className="tabella-cella">{risultato.originale}</div>
              <div className="tabella-cella">{risultato.convertito}</div>
            </React.Fragment>
          ))}
        </div>

        <div className="dettagli-mobile">
          {dettagliRisultati.map((risultato, index) => (
            <div key={index} className="card-dettaglio">
              <div className="domanda-mobile">{risultato.domanda}</div>
              <div className="punteggi-mobile">
                <div className="punteggio-item">
                  <span className="punteggio-label">Originale:</span>
                  <span className="punteggio-valore">{risultato.originale}/5</span>
                </div>
                <div className="punteggio-item">
                  <span className="punteggio-label">Convertito:</span>
                  <span className="punteggio-valore">{risultato.convertito}/100</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="card media-totale">
          <h4 style={{ marginBottom: '1rem', color: '#0056b3' }}>Media Totale</h4>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '1rem',
            textAlign: 'center'
          }}>
            <div>
              <div style={{ fontSize: '0.9rem', color: '#666' }}>Punteggio Originale</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0056b3' }}>
                {(
                  Object.values(risposte).reduce((sum, val) => sum + val, 0) / 
                  Object.values(risposte).length
                ).toFixed(2)}
                <span style={{ fontSize: '1rem', color: '#666' }}>/5</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.9rem', color: '#666' }}>Punteggio Convertito</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0056b3' }}>
                {mediaTotale}
                <span style={{ fontSize: '1rem', color: '#666' }}>/100</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pulsanti-navigazione">
        <button onClick={() => navigate("/inclusione/fine")}>
          Fine
        </button>
      </div>
    </div>
  );
};

export default RisultatiInclusione;