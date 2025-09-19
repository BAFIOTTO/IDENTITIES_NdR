import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type RisposteInclusione = {
  [key: string]: number;
};

const DomandeInclusione: React.FC = () => {
  const navigate = useNavigate();
  
  const domande = [
    "la mobilità nel mondo del lavoro (per esempio, accesso immediato al mondo del lavoro, corsi di formazione, riconoscimento delle qualifiche accademiche)",
    "il ricongiungimento familiare (per esempio, alloggi, permessi di soggiorno)",
    "l'educazione (per esempio, accesso a vari livelli di educazione, supporto educativo, assistenza per l'apprendimento della lingua)",
    "la salute (per esempio, diritto all'assistenza sanitaria, informazioni riguardo ai servizi alla salute)",
    "la partecipazione politica (per esempio, diritto al voto, possibilità di iscrizione a partiti politici)",
    "la residenza permanente (per esempio, risorse economiche, permessi rinnovabili)",
    "l'accesso alla cittadinanza italiana (per esempio, cittadinanza per bambini immigrati, doppia cittadinanza per immigrati di prima generazione, requisiti per la naturalizzazione)",
    "il contrasto della discriminazione (per esempio, leggi contro la discriminazione, protezione sociale)"
  ];

  const opzioniRisposta = [
    { valore: 1, etichetta: "1 - Per niente importante" },
    { valore: 2, etichetta: "2 - Poco importante" },
    { valore: 3, etichetta: "3 - Abbastanza importante" },
    { valore: 4, etichetta: "4 - Molto importante" },
    { valore: 5, etichetta: "5 - Del tutto importante" }
  ];

  const [risposte, setRisposte] = useState<number[]>(Array(domande.length).fill(0));

  const handleChange = (index: number, value: number) => {
    const newRisposte = [...risposte];
    newRisposte[index] = value;
    setRisposte(newRisposte);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Controlla se tutte le domande hanno una risposta (diversa da 0)
    const tutteRisposte = risposte.every(risposta => risposta !== 0);
    
    if (tutteRisposte) {
      // Converti l'array risposte nell'oggetto formato previsto
      const risposteObj: RisposteInclusione = {};
      risposte.forEach((valore, index) => {
        risposteObj[index] = valore;
      });
      
      navigate('/inclusione/risultati', { state: { risposte: risposteObj } });
    } else {
      alert('Per favore, rispondi a tutte le domande prima di procedere.');
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: "auto", padding: "2rem" }}>
      <p style={{ fontSize: '18px', marginBottom: '2rem', color: "#666" }}>
    <strong>Ora ti verranno presentate delle politiche di integrazione per persone di origine straniera.</strong>
      </p>
      <h2 style={{ marginBottom: '2rem' }}>Indica quanto ritieni importante che i programmi nazionali italiani sostengano politiche per favorire…</h2>
      <form onSubmit={handleSubmit}>
        {domande.map((domanda, i) => (
          <div key={i} className="card" style={{ marginBottom: "1.5rem" }}>
            <label>
              <p style={{ fontWeight: 'bold', marginBottom: '1rem', color: '#0056b3' }}>
                {i + 1}. {domanda}
              </p>
              <div className="select-container">
                <select
                  value={risposte[i]}
                  onChange={(e) => handleChange(i, Number(e.target.value))}
                  required
                >
                  <option value={0}>Seleziona una risposta</option>
                  {opzioniRisposta.map(opzione => (
                    <option key={opzione.valore} value={opzione.valore}>
                      {opzione.etichetta}
                    </option>
                  ))}
                </select>
              </div>
            </label>
          </div>
        ))}
        
        <button type="submit">
          Vedi i Risultati
        </button>
      </form>
    </div>
  );
};
export default DomandeInclusione;