
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import styles from './App.module.css';

import Navbar from './components/Navbar';
import Rodape from './components/Rodape';
import Home from './pages/Home';
import LadoBom from './pages/LadoBom';
import LadoSombrio from './pages/LadoSombrio';

function App() {
  return (
    <BrowserRouter>
      <div className={styles.container}>
        <Navbar />
        <main className={styles.conteudo}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lado-bom" element={<LadoBom />} />
            <Route path="/lado-sombrio" element={<LadoSombrio />} />
          </Routes>
        </main>
        <Rodape />
      </div>
    </BrowserRouter>
  );
}

export default App;