// src/components/Navbar.tsx
'use client'
import { useState, useEffect } from 'react'
import { SITE } from '@/lib/data'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#vacunas', label: 'Vacunas' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`} role="banner">
      <nav className={styles.nav} aria-label="Navegación principal">
        <div className="container">
          <div className={styles.inner}>
            {/* Logo */}
            <a href="#inicio" className={styles.logo} aria-label="Veterinaria El Fauno — Inicio">
              <span className={styles.logoIcon} aria-hidden="true">🐾</span>
              <span className={styles.logoText}>
                <span className={styles.logoMain}>El Fauno</span>
                <span className={styles.logoSub}>Veterinaria</span>
              </span>
            </a>

            {/* Desktop links */}
            <ul className={styles.links} role="list">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={styles.link}>{l.label}</a>
                </li>
              ))}
            </ul>

            {/* CTA urgencias */}
            <a href={SITE.phoneHref} className={styles.cta} aria-label={`Llamar al ${SITE.phone}`}>
              <span className={styles.ctaDot} aria-hidden="true" />
              Urgencias 24 hs
            </a>

            {/* Hamburger */}
            <button
              className={styles.burger}
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            >
              <span className={`${styles.burgerLine} ${open ? styles.open : ''}`} />
              <span className={`${styles.burgerLine} ${open ? styles.open : ''}`} />
              <span className={`${styles.burgerLine} ${open ? styles.open : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`${styles.mobileMenu} ${open ? styles.mobileOpen : ''}`}
          aria-hidden={!open}
        >
          <ul role="list">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={styles.mobileLink} onClick={closeMenu}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={SITE.phoneHref} className={styles.mobileCta} onClick={closeMenu}>
                🚨 Urgencias — {SITE.phone}
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
