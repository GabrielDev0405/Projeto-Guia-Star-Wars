import styles from './CardPersonagem.module.css';

function CardPersonagem({ nome, titulo, afiliacao, planeta, foto, descricao, habilidades, lado }) {
  const classeLado = lado === 'sombrio' ? styles.sombrio : styles.bom;

  return (
    <div className={`${styles.card} ${classeLado}`}>
      <img src={foto} alt={nome} className={styles.imagem} />
      <div className={styles.conteudo}>
        <h2 className={styles.nome}>{nome}</h2>
        <span className={styles.titulo}>{titulo}</span>

        <p className={styles.info}>
          <strong>Afiliação:</strong> {afiliacao}
        </p>
        <p className={styles.info}>
          <strong>Planeta Natal:</strong> {planeta}
        </p>

        <p className={styles.descricao}>{descricao}</p>

        <div className={styles.habilidadesBox}>
          <strong>Destaques:</strong>
          <ul className={styles.lista}>
            {habilidades.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default CardPersonagem;