// src/components/Hero.tsx
import { SITE } from '@/lib/data'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero} aria-label="Inicio">
      {/* Fondo decorativo */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.dots} />
      </div>

      <div className="container">
        <div className={styles.grid}>
          {/* Texto */}
          <div className={styles.content}>
            {/* Badge urgencias */}
            <div className={styles.urgenciaBadge} role="status" aria-live="polite">
              <span className={styles.urgDot} aria-hidden="true" />
              Urgencias disponibles ahora
            </div>

            <h1 className={styles.title}>
              Tu veterinaria{' '}
              <em className={styles.titleAccent}>de confianza</em>{' '}
              en La Plata
            </h1>

            <p className={styles.subtitle}>
              Atención médica profesional para perros y gatos.
              Consultas, cirugía, vacunación y peluquería.
              Urgencias{' '}
              <strong>las 24 horas, todos los días.</strong>
            </p>

            {/* Acciones */}
            <div className={styles.actions}>
              <a href={SITE.phoneHref} className={styles.btnPrimary}>
                <span aria-hidden="true">📞</span>
                Llamar ahora — {SITE.phone}
              </a>
              <a href={SITE.whatsapp} className={styles.btnSecondary} target="_blank" rel="noopener noreferrer">
                <span aria-hidden="true">💬</span>
                WhatsApp
              </a>
            </div>

            {/* Stats */}
            <div className={styles.stats} role="list" aria-label="Datos de la clínica">
              <div className={styles.stat} role="listitem">
                <span className={styles.statNum}>24 hs</span>
                <span className={styles.statLabel}>Urgencias</span>
              </div>
              <div className={styles.statDivider} aria-hidden="true" />
              <div className={styles.stat} role="listitem">
                <span className={styles.statNum}>6+</span>
                <span className={styles.statLabel}>Servicios</span>
              </div>
              <div className={styles.statDivider} aria-hidden="true" />
              <div className={styles.stat} role="listitem">
                <span className={styles.statNum}>La Plata</span>
                <span className={styles.statLabel}>c/56 esq. 27</span>
              </div>
            </div>
          </div>

          {/* Visual card */}
          <div className={styles.visual} aria-hidden="true">
            <div className={styles.card}>
              <div className={styles.cardIcon}>🐾</div>
              <p className={styles.cardTitle}>El Fauno</p>
              <p className={styles.cardSub}>Veterinaria</p>
              <div className={styles.cardDivider} />
              <div className={styles.cardInfo}>
                <span>📍 Calle 56 Nº 1598 esq. 27</span>
                <span>📞 0221 452-7036</span>
                <span>🕐 Urgencias 24 hs</span>
              </div>
            </div>
            {/* Decorative paw prints */}
            <div className={styles.paw1}>🐾</div>
            <div className={styles.paw2}>🐾</div>
          </div>
        </div>
      </div>

      {/* Wave divisor */}
      <div className={styles.wave} aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z" fill="var(--sand-50)" />
        </svg>
      </div>
    </section>
  )
}
