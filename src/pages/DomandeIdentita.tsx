import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import React from 'react';

const domandePerOpzione: Record<string, string[]> = {
  a: [
    "Quello che studio mi dà stabilità nella vita",
    "Quello che studio mi dà fiducia in me stesso/a",
    "Quello che studio mi fa sentire sicuro/a di me",
    "Quello che studio mi dà garanzie per il futuro",
    "Quello che studio mi consente di affrontare il futuro con ottimismo",
    "Mi interessa capire a fondo il valore della mia formazione",
    "Spesso rifletto su ciò che studio",
    "Faccio molti sforzi per cercare di approfondire ciò che studio",
    "Spesso cerco di scoprire ciò che gli altri pensano di quello che studio",
    "Spesso parlo con le altre persone di ciò che studio",
    "Spesso penso che sarebbe meglio studiare cose diverse",
    "Spesso penso che studiare cose diverse renderebbe la mia vita più interessante",
    "In realtà, sto cercando di studiare cose diverse",
  ],
  b: [
    "Il lavoro che faccio mi dà stabilità nella vita",
    "Il lavoro che faccio mi dà fiducia in me stesso/a",
    "Il lavoro che faccio mi fa sentire sicuro/a di me",
    "Il lavoro che faccio mi dà garanzie per il futuro",
    "Il lavoro che faccio mi consente di affrontare il futuro con ottimismo",
    "Mi interessa capire a fondo il valore del mio lavoro",
    "Rifletto spesso sul mio lavoro",
    "Faccio molti sforzi per cercare di approfondire quello che faccio nel mio lavoro",
    "Spesso cerco di scoprire ciò che gli altri pensano del mio lavoro",
    "Parlo spesso con le altre persone del mio lavoro",
    "Spesso penso che sarebbe meglio fare un altro lavoro",
    "Spesso penso che fare un lavoro diverso renderebbe la mia vita più interessante",
    "In realtà, sto cercando di trovare un nuovo lavoro",
  ],
  c: [
    "Il rapporto con il/la mio/a migliore amico/a mi dà stabilità nella vita",
    "Il rapporto con il/la mio/a migliore amico/a mi dà fiducia in me stesso/a",
    "Il rapporto con il/la mio/a migliore amico/a mi fa sentire sicuro/a di me",
    "Il rapporto con il/la mio/a migliore amico/a mi dà garanzie per il futuro",
    "Il rapporto con il/la mio/a migliore amico/a mi consente di affrontare il futuro con ottimismo",
    "Mi interessa capire a fondo il valore del rapporto con il/la mio/a migliore amico/a",
    "Spesso rifletto sul rapporto che ho con il/la mio/a migliore amico/a",
    "Faccio molti sforzi per cercare di approfondire il rapporto con il/la mio/a migliore amico/a",
    "Spesso cerco di scoprire ciò che gli altri pensano del/la mio/a migliore amico/a",
    "Spesso parlo con le altre persone del rapporto con il/la mio/a migliore amico/a",
    "Spesso penso che sarebbe meglio trovare un/a nuovo/a migliore amico/a",
    "Spesso penso che avere un'altra persona como migliore amico/a renderebbe la mia vita più interessante",
    "In realtà, sto cercando un/a nuovo/a migliore amico/a",
  ],
  d: [
    "Il rapporto con il/la mio/a partner mi dà stabilità nella vita",
    "Il rapporto con il/la mio/a partner mi dà fiducia in me stesso/a",
    "Il rapporto con il/la mio/a partner mi fa sentire sicuro/a di me",
    "Il rapporto con il/la mio/a partner mi dà garanzie per il futuro",
    "Il rapporto con il/la mio/a partner mi consente di affrontare il futuro con ottimismo",
    "Mi interessa capire a fondo il valore del rapporto con il/la mio/a partner",
    "Spesso rifletto sul rapporto che ho con il/la mio/a partner",
    "Faccio molti sforzi per cercare di approfondire il rapporto con il/la mio/a partner",
    "Spesso cerco di scoprire ciò che gli altri pensano del/la mio/a partner",
    "Spesso parlo con le altre persone del rapporto con il/la mio/a partner",
    "Spesso penso che sarebbe meglio trovare un/a nuovo/a partner",
    "Spesso penso che avere un'altra persona como partner renderebbe la mia vita più interessante",
    "In realtà, sto cercando un/a nuovo/a partner",
  ],
};

const istruzioniPerOpzione: Record<string, string | React.ReactNode> = {
  a: "Di seguito ci sono delle domande riguardanti te e la tua educazione",
  b: "Di seguito ci sono delle domande riguardanti il tuo lavoro",
  c: (
    <>
      Pensa al rapporto che hai con il/la tuo/a migliore amico/a. 
      <span style={{ 
        fontSize: "0.75em",
        color: "#666", 
        display: "block", 
        marginTop: "0.4rem",
        lineHeight: "1.3"
      }}>
        N.B. Per tuo "migliore amico/a," NON intendiamo un fratello o una sorella, 
        o qualcuno con cui hai una relazione affettiva
      </span>
    </>
  ),
  d: "Di seguito ci sono delle domande riguardanti il rapporto con il/la tuo/a partner.",
};

export default function Domande() {
  const { opzione } = useParams<{ opzione: string }>();
  const navigate = useNavigate();
  const domande = domandePerOpzione[opzione || "a"] || [];
  const istruzione = istruzioniPerOpzione[opzione || "a"] || "";

  // Inizializza con valore 0 invece di 3 per forzare la selezione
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
      navigate("/identita/risultati", { state: { risposte, opzione } });
    } else {
      alert('Per favore, rispondi a tutte le domande prima di procedere.');
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: "auto", padding: "2rem" }}>
      <h1 style={{ color: '#0056b3', marginBottom: '1rem' }}>{istruzione}</h1>
      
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
                  <option value={1}>1 - completamente falso</option>
                  <option value={2}>2 - falso</option>
                  <option value={3}>3 - a volte vero a volte no</option>
                  <option value={4}>4 - vero</option>
                  <option value={5}>5 - completamente vero</option>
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
}