import { Routes, Route } from "react-router-dom";
import HomeGenerale from "./pages/HomeGenerale";

// Opzione 1: Identità
import HomeIdentita from "./pages/HomeIdentita";
import DomandeIdentita from "./pages/DomandeIdentita";
import RisultatiIdentita from "./pages/RisultatiIdentita";
import Fine from "./pages/Fine";
import HomeBenessere from "./HomeBenessere";
import DomandeBenessere from './DomandeBenessere';
import RisultatiBenessere from './RisultatiBenessere';
import HomeInclusione from "./HomeInclusione";
import DomandeInclusione from './DomandeInclusione';
import RisultatiInclusione from './RisultatiInclusione';

function App() {
  return (
    <Routes>
      {/* Home generale */}
      <Route path="/" element={<HomeGenerale />} />

      {/* Opzione 1: Identità */}
      <Route path="/identita" element={<HomeIdentita />} />
      <Route path="/identita/domande/:opzione" element={<DomandeIdentita />} />
      <Route path="/identita/risultati" element={<RisultatiIdentita />} />
      <Route path="/identita/fine" element={<Fine />} />


      <Route path="/benessere" element={<HomeBenessere />} />
      <Route path="/benessere/domande" element={<DomandeBenessere />} />
      <Route path="/benessere/risultati" element={<RisultatiBenessere />} />
      <Route path="/benessere/fine" element={<Fine />} />

      <Route path="/inclusione" element={<HomeInclusione />} />
      <Route path="/inclusione/domande" element={<DomandeInclusione />} />
      <Route path="/inclusione/risultati" element={<RisultatiInclusione />} />
      <Route path="/inclusione/fine" element={<Fine />} />
    </Routes>
  );
}

export default App;

