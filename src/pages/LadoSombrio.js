import React from 'react';
import CardPersonagem from '../components/CardPersonagem';
import styles from './LadoSombrio.module.css';

import fotoVader from '../Assets/DarthVader.jpg';
import fotoPalpatine from '../Assets/Palpatine.jpg';
import fotoMaul from '../Assets/DarthMaul.jpeg';

function LadoSombrio() {
  return (
    <section className={styles.pagina}>
      <div className={styles.cabecalho}>
        <h1 className={styles.titulo}>Lado Sombrio da força/ Siths</h1>
        <p className={styles.subtitulo}>
          aqui veremos sobre os temidos Siths que tomaram a galaxia com seu imperio a base de conspirações.
        </p>
      </div>

      <div className={styles.grid}>
        <CardPersonagem
          nome="Darth Vader"
          lado="sombrio"
          titulo="Lorde Sith"
          afiliacao="Império Galáctico"
          planeta="Tatooine (como Anakin Skywalker)"
          foto={fotoVader}
          descricao="O jovem dito escolhido para trazer o equilibrio para força, virou as costas para os jedi se unindo a palpatine e se tornando um dos maiores lorde sith para poder trazer seu novo imperio a vida"
          habilidades={['Maestria com sabre de luz', 'Dominio poderoso da força', 'Intimidador']}
        />

        <CardPersonagem
          nome="Imperador Palpatine"
          lado="sombrio"
          titulo="Darth Sidious"
          afiliacao="Império Galáctico / Ordem Sith"
          planeta="Naboo"
          foto={fotoPalpatine}
          descricao="Mestre manipulador que destruiu a ordem jedi de dentro, mandande da ordem 66 e imperador do imperio galactico"
          habilidades={['Raios da Força', 'Manipulação política', 'Mestre Sith do lado sombrio']}
        />

        <CardPersonagem
          nome="Darth Maul"
          lado="sombrio"
          titulo="Aprendiz Sith"
          afiliacao="Ordem Sith / Aurora Escarlate"
          planeta="Dathomir"
          foto={fotoMaul}
          descricao="Um guerreiro implacável treinado por Darth Sidious antes de Darth Vader surgir, famoso por sua agilidade letal e seu sabre de luz de lâmina dupla."
          habilidades={['Dominio com sabre de lâmina dupla', 'Combate acrobático', 'Sobrevivência extrema']}
        />
      </div>
    </section>
  );
}

export default LadoSombrio;