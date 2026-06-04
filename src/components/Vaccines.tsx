// src/components/Vaccines.tsx
import { VACCINES } from '@/lib/data'
import styles from './Vaccines.module.css'

export default function Vaccines() {
  return (
    <section id="vacunas" className={`section section--alt ${styles.vaccines}`} aria-labelledby="vaccines-heading">
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Calendario oficial</p>
          <h2 id="vaccines-heading" className={styles.title}>
            Plan de <em>vacunación</em>
          </h2>
          <p className={styles.desc}>
            Mantené a tu mascota protegida con el esquema completo de vacunación.
            Consultanos por el estado vacunal de tu perro o gato.
          </p>
        </div>

        <div className={styles.tables}>
          {/* Perros */}
          <div className={styles.tableBlock}>
            <div className={styles.tableHeader}>
              <span aria-hidden="true">🐶</span>
              <h3 className={styles.tableTitle}>Perros</h3>
            </div>
            <div className={styles.tableWrap} role="region" aria-label="Calendario de vacunación canina">
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">Edad</th>
                    <th scope="col">Vacuna</th>
                  </tr>
                </thead>
                <tbody>
                  {VACCINES.canine.map((row, i) => (
                    <tr key={i}>
                      <td className={styles.age}>
                        <span className={styles.ageBadge}>{row.age}</span>
                      </td>
                      <td>{row.vaccine}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Gatos */}
          <div className={styles.tableBlock}>
            <div className={styles.tableHeader}>
              <span aria-hidden="true">🐱</span>
              <h3 className={styles.tableTitle}>Gatos</h3>
            </div>
            <div className={styles.tableWrap} role="region" aria-label="Calendario de vacunación felina">
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">Edad</th>
                    <th scope="col">Vacuna</th>
                  </tr>
                </thead>
                <tbody>
                  {VACCINES.feline.map((row, i) => (
                    <tr key={i}>
                      <td className={styles.age}>
                        <span className={styles.ageBadge}>{row.age}</span>
                      </td>
                      <td>{row.vaccine}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <p className={styles.note}>
          * Este calendario es orientativo. El veterinario puede ajustarlo según el historial y condición de cada mascota.
        </p>
      </div>
    </section>
  )
}
