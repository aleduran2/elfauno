// src/components/About.tsx
import { SITE } from '@/lib/data'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="nosotros" className={`section section--dark ${styles.about}`} aria-labelledby="about-heading">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>Quiénes somos</p>
            <h2 id="about-heading" className={styles.title}>
              Tu veterinaria de barrio,{' '}
              <em>con tecnología de hoy</em>
            </h2>
            <p className={styles.text}>
              Veterinaria El Fauno nació en La Plata para brindar atención de calidad,
              cercana y accesible para todos los vecinos y sus mascotas.
              Contamos con profesionales capacitados y equipamiento adecuado para
              resolver desde una consulta de rutina hasta una emergencia nocturna.
            </p>
            <p className={styles.text}>
              Nuestra prioridad es la salud y bienestar de tu perro o gato.
              Atendemos urgencias las <strong>24 horas</strong> porque sabemos que
              los imprevistos no tienen horario.
            </p>

            <div className={styles.features}>
              {[
                { icon: '🏥', text: 'Equipamiento médico actualizado' },
                { icon: '👨‍⚕️', text: 'Profesionales veterinarios certificados' },
                { icon: '🔬', text: 'Diagnóstico clínico preciso' },
                { icon: '❤️', text: 'Trato humano y cálido' },
              ].map((f, i) => (
                <div key={i} className={styles.feature}>
                  <span aria-hidden="true">{f.icon}</span>
                  <span>{f.text}</span>
                </div>
              ))}
            </div>

            <a href={SITE.address.mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.mapLink}>
              <span aria-hidden="true">📍</span>
              Ver en Google Maps — {SITE.address.full}
            </a>
          </div>

          <div className={styles.side} aria-hidden="true">
            <div className={styles.bigCard}>
              <div className={styles.bigIcon}>🐾</div>
              <p className={styles.bigTitle}>Urgencias</p>
              <p className={styles.bigPhone}>{SITE.phone}</p>
              <p className={styles.bigLabel}>disponibles las 24 hs</p>
            </div>
            <div className={styles.smallCards}>
              <div className={styles.smallCard}>
                <span>🐶</span>
                <span>Perros</span>
              </div>
              <div className={styles.smallCard}>
                <span>🐱</span>
                <span>Gatos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
