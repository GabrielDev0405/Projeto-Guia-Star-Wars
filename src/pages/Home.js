 
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

function Home() {
  return (
    <section className={styles.home}>
      <div className={styles.hero}>
        <h1 className={styles.titulo}>O embate eterno entre Luz e sombras</h1>
        <p className={styles.subtitulo}>
          Explore informações sobre figuras importantes do lado bom e sombrio da força no mundo de star wars.
        </p>
        <div className={styles.botoes}>
            <Link to="/lado-bom" className={styles.botao}>
                Ver lado bom
            </Link>

            <Link to="/lado-sombrio" className={styles.botao}>
                Ver lado sombrio
            </Link>
            </div>
      </div>

      <div className={styles.destaques}>
        <div className={`${styles.caixa} ${styles.caixaBom}`}>
          <h3>Lado Bom da força</h3>
          <p>A representação de bondade e pureza, onde a paz prevalece sobre o ódio</p>
        </div>

        <div className={`${styles.caixa} ${styles.caixaSombrio}`}>
          <h3>Lado Sombrio da força </h3>
          <p>Onde as emoções dominam sobre as atitudes, o ódio é a força motriz daqueles que caminham pelas sombras</p>
        </div>
        
      </div>
    </section>
  );
}

export default Home;