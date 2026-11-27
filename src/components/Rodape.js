
import styles from './Rodape.module.css';

function Rodape() {
  return (
    <footer className={styles.rodape}>
      <p className={styles.texto}>Explore informações sobre personagens e vilões de Star Wars neste guia intergalactico!</p>
      <p className={styles.subtexto}>Por: Gabriel Figueiredo</p>
    </footer>
  );
}

export default Rodape;