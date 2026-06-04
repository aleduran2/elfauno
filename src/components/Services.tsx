// src/components/Services.tsx
import { SERVICES } from '@/lib/data'
import styles from './Services.module.css'

export default function Services() {
  return (
    <section id="servicios" className={`section ${styles.services}`} aria-labelledby="services-heading">
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>¿Qué hacemos?</p>
          <h2 id="services-heading" className={styles.title}>
            Servicios para el{' '}
            <em>bienestar</em>{' '}
            de tu mascota
          </h2>
          <p className={styles.desc}>
            Contamos con el equipamiento y los profesionales para cuidar
            a tu perro o gato en cada etapa de su vida.
          </p>
        </div>

        <ul className={styles.grid} role="list" aria-label="Lista de servicios">
          {SERVICES.map((service, i) => (
            <li key={service.id} className={styles.card} style={{ '--delay': `${i * 60}ms` } as React.CSSProperties}>
              <div className={styles.cardIcon} aria-hidden="true">{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
            </li>
          ))}
        </ul>

        {/* Urgencias highlight */}
        <div className={styles.urgBox} role="complementary" aria-label="Información de urgencias">
          <div className={styles.urgContent}>
            <span className={styles.urgIcon} aria-hidden="true">🚨</span>
            <div>
              <p className={styles.urgTitle}>¿Emergencia con tu mascota?</p>
              <p className={styles.urgText}>
                Atendemos urgencias las <strong>24 horas, los 365 días del año.</strong> No esperes.
              </p>
            </div>
          </div>
          <a href="tel:+542214527036" className={styles.urgBtn}>
            Llamar: 0221 452-7036
          </a>
        </div>
      </div>
    </section>
  )
}
