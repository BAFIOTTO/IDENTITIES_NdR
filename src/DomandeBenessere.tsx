import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type RisposteBenessere = {
  [key: string]: number;
};

const DomandeBenessere: React.FC = () => {
  const navigate = useNavigate();
  
  const domande = [
    "hai avuto problemi ad addormentarti?",
    "ti sei svegliato/a presto al mattino e hai avuto difficoltà a riaddormentarti?",
    "hai assunto farmaci o altre sostanze per dormire?",
    "ti sei sentito/a assonnato/a durante il giorno, in modo particolare quando non eri attivo/a?",
    "al mattino, dopo il risveglio, ti è capitato di sentirti stanco/a?",
    "hai avuto risvegli notturni?",
    "hai sofferto di mal di testa al risveglio?",
    "hai sofferto di una stanchezza prolungata senza una specifica ragione?",
    "hai avuto un sonno non riposante (sonno molto agitato, eccetera)?"
  ];

  const opzioniRisposta = [
    { valore: 1, etichetta: "1 - Mai" },
    { valore: 2, etichetta: "2 - Molto raramente" },
    { valore: 3, etichetta: "3 - Raramente" },
    { valore: 4, etichetta: "4 - A volte" },
    { valore: 5, etichetta: "5 - Frequentemente" },
    { valore: 6, etichetta: "6 - Molto frequentemente" },
    { valore: 7, etichetta: "7 - Sempre" }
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
      const risposteObj: RisposteBenessere = {};
      risposte.forEach((valore, index) => {
        risposteObj[index] = valore;
      });
      
      navigate('/benessere/risultati', { state: { risposte: risposteObj } });
    } else {
      alert('Per favore, rispondi a tutte le domande prima di procedere.');
    }
  };

  return (
<div style={{ maxWidth: 700, margin: "auto", padding: "2rem" }}>
  <p style={{ fontSize: '18px', marginBottom: '2rem', color: "#666" }}>
    <strong>Ora ti saranno presentate una serie di domande relative alla qualità del tuo sonno nell'ultima settimana.</strong>
  </p>

      <h2 style={{ marginBottom: '2rem' }}>Nell'ultima settimana…</h2>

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

export default DomandeBenessere;