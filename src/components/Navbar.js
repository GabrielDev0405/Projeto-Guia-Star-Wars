
import{Link} from 'react-router-dom';
import styles from './Navbar.module.css';

function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.logo}>Star Wars - Glossario intergalactico</div>
      <nav className={styles.menu}>
        <Link to="/" className={styles.link}>Home</Link>
        <Link to="/lado-bom" className={styles.link}>Lado Bom da força</Link>
        <Link to="/lado-sombrio" className={styles.link}>Lado Sombrio da força</Link>
      </nav>
    </header>
  );
}

export default Navbar;