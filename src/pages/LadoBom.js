import React from 'react';
import CardPersonagem from '../components/CardPersonagem';
import styles from './LadoBom.module.css';

import fotoLuke from '../Assets/LukeSkywalker.jpg';
import fotoLeia from '../Assets/LeiaOrgana.jpg';
import fotoHan from '../Assets/HanSolo.jpg';

function LadoBom() {
  return (
    <section className={styles.pagina}>
      <div className={styles.cabecalho}>
        <h1 className={styles.titulo}>Lado Bom da força/rebeldes</h1>
        <p className={styles.subtitulo}>
          Aqui veremos os heróis que lutaram para livrar a galaxia do imperio.
        </p>
      </div>

      <div className={styles.grid}>
        <CardPersonagem
          nome="Luke Skywalker"
          titulo="Mestre Jedi"
          lado="bom"
          afiliacao="Aliança Rebelde / Ordem Jedi"
          planeta="Tatooine"
          foto={fotoLuke}
          descricao="Luke saiu de um jovem fazendeiro de tatooine para o maior heroi jedi da galaxia dominando a força e as artes de sabre de luz (ainda descobriu ser filho de LORD VADER)"
          habilidades={['Luta com sabre de luz', 'Piloto', 'Domínio da Força']}
        />

        <CardPersonagem
          nome="Leia Organa"
          titulo="Princesa e General da Resistência"
          lado="bom"
          afiliacao="Aliança Rebelde / Nova República"
          planeta="Alderaan"
          foto={fotoLeia}
          descricao="A princesa leia de alderaan ja nasceu destinada a liderar a aliança rebelde contra a maldade do impiedoso imperio galactico"
          habilidades={['Estratégia militar', 'Diplomacia galáctica', 'Sensivel a Força']}
        />

        <CardPersonagem
          nome="Han Solo"
          titulo="Capitão da Millennium Falcon"
          lado="bom"
          afiliacao="Aliança Rebelde"
          planeta="Corellia"
          foto={fotoHan}
          descricao="Um ex-contrabandista muito carismatico que de maneira meio inusitada se tornou um dos maiores herois da galaxia pilotando a nave mais epica de todas, millenium falcon ao lado de seu grande amigo chewbacca"
          habilidades={['Pilo veterano', 'Atirador de blaster', 'Labia']}
        />
      </div>
    </section>
  );
}

export default LadoBom;