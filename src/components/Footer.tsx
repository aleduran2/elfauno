// src/components/Footer.tsx
import { SITE } from '@/lib/data'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span aria-hidden="true">🐾</span>
              <span className={styles.logoText}>El Fauno Veterinaria</span>
            </div>
            <p className={styles.brandDesc}>
              Cuidado profesional para tu mascota en La Plata.
              Urgencias disponibles las 24 horas.
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Navegación del pie de página">
            <p className={styles.colTitle}>Secciones</p>
            <ul className={styles.links}>
              {['#servicios', '#vacunas', '#nosotros', '#contacto'].map((href) => (
                <li key={href}>
                  <a href={href} className={styles.link}>
                    {href.replace('#', '').charAt(0).toUpperCase() + href.replace('#', '').slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div>
            <p className={styles.colTitle}>Contacto</p>
            <ul className={styles.contactList}>
              <li><a href={SITE.phoneHref} className={styles.link}>📞 {SITE.phone}</a></li>
              <li><a href={`mailto:${SITE.email}`} className={styles.link}>📧 {SITE.email}</a></li>
              <li><a href={SITE.address.mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>📍 {SITE.address.street}, La Plata</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {year} Veterinaria El Fauno · La Plata, Buenos Aires
          </p>
          <div className={styles.socialRow}>
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Facebook">
              Facebook
            </a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="WhatsApp">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
