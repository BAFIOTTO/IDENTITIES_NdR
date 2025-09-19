import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Tipo per le risposte
type RisposteBenessere = {
  [key: string]: number;
};

const RisultatiBenessere: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const risposte: RisposteBenessere = location.state?.risposte || {};

  // Funzione per calcolare la media di un gruppo di domande
  const calcolaMedia = (indici: number[]): number => {
    const valori = indici.map(index => risposte[index]).filter(val => val !== undefined);
    if (valori.length === 0) return 0;
    const somma = valori.reduce((acc, val) => acc + val, 0);
    return Number((somma / valori.length).toFixed(2));
  };

  // Calcola le medie per i due gruppi
  const mediaVeglia = calcolaMedia([3, 4, 6, 7]); // Domande 4,5,7,8 (gli indici partono da 0!)
  const mediaSonno = calcolaMedia([0, 1, 2, 5, 8]); // Domande 1,2,3,6,9 (gli indici partono da 0!)

  // Prepara i dati per il grafico - MODIFICATO per due barre separate
  const datiGrafico = [
    {
      categoria: '',
      veglia: mediaVeglia,
      sonno: mediaSonno,
    },
  ];

  // Se non ci sono risposte, torna alla home
  if (Object.keys(risposte).length === 0) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Nessun dato disponibile</h2>
        <button onClick={() => navigate('/')}>Torna alla Home</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>Ecco i risultati riguardo la tua qualità del sonno!</h1>
      
      <div style={{ height: '400px', margin: '40px 0' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={datiGrafico}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            barGap={70}
            barCategoryGap="40%"
          >
            <XAxis dataKey="categoria" tick={false} /> {/* Nasconde l'etichetta "Valori" */}
            <YAxis domain={[1, 7]} />
            <Tooltip />
            <Legend /> {/* La legenda ora mostrerà i colori corretti */}
            {/* PRIMA BARRA - PROBLEMI DELLA VEGLIA */}
            <Bar 
              dataKey="veglia" 
              name="Problemi della veglia" 
              fill="#4ecdc4" // Aggiunto fill diretto per mostrare il colore nella legenda
              barSize={70} // Aumentato lo spessore della barra
            />
            {/* SECONDA BARRA - PROBLEMI DEL SONNO */}
            <Bar 
              dataKey="sonno" 
              name="Problemi del sonno" 
              fill="#ff6b6b" // Aggiunto fill diretto per mostrare il colore nella legenda
              barSize={70} // Aumentato lo spessore della barra
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={() => navigate("/identita/fine")}>
          Fine
        </button>
      </div>
    </div>
  );
};

export default RisultatiBenessere;