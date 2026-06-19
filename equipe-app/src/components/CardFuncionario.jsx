import React from 'react';
import styles from './CardFuncionario.module.css';

export default function CardFuncionario({ nome, cargo, dataAdmissao, foto }) {
    return (
        <div className={styles.card}>
            <img src={foto} alt={'Foto de ' + nome} className={styles.foto} />
            <h3 className={styles.nome}>{nome}</h3>
            <p className={styles.texto}>
                <strong>Cargo:</strong> {cargo}
            </p>
            <p className={styles.texto}>
                <strong>Admissão:</strong> {dataAdmissao}
            </p>
        </div>
    );
}
