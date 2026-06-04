// src/components/Contact.tsx
'use client'
import { useState, FormEvent } from 'react'
import { SITE } from '@/lib/data'
import styles from './Contact.module.css'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')

    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      })

      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className={`section section--alt ${styles.contact}`} aria-labelledby="contact-heading">
      <div className="container">
        <div className={styles.grid}>
          {/* Info */}
          <div className={styles.info}>
            <p className={styles.eyebrow}>Contacto</p>
            <h2 id="contact-heading" className={styles.title}>
              Estamos para <em>ayudarte</em>
            </h2>
            <p className={styles.desc}>
              Escribinos con tu consulta o llamanos directamente.
              Para urgencias, contacto telefónico inmediato.
            </p>

            <ul className={styles.contactList} aria-label="Información de contacto">
              <li className={styles.contactItem}>
                <div className={styles.contactIcon} aria-hidden="true">📞</div>
                <div>
                  <p className={styles.contactLabel}>Teléfono / Urgencias</p>
                  <a href={SITE.phoneHref} className={styles.contactValue}>
                    {SITE.phone}
                  </a>
                </div>
              </li>
              <li className={styles.contactItem}>
                <div className={styles.contactIcon} aria-hidden="true">📧</div>
                <div>
                  <p className={styles.contactLabel}>Email</p>
                  <a href={`mailto:${SITE.email}`} className={styles.contactValue}>
                    {SITE.email}
                  </a>
                </div>
              </li>
              <li className={styles.contactItem}>
                <div className={styles.contactIcon} aria-hidden="true">📍</div>
                <div>
                  <p className={styles.contactLabel}>Dirección</p>
                  <a href={SITE.address.mapsUrl} target="_blank" rel="noopener noreferrer" className={styles.contactValue}>
                    {SITE.address.full}
                  </a>
                </div>
              </li>
            </ul>

            <div className={styles.hours}>
              <p className={styles.hoursTitle}>Horarios</p>
              {SITE.hours.map((h, i) => (
                <div key={i} className={styles.hoursRow}>
                  <span className={styles.hoursDay}>{h.days}</span>
                  <span className={styles.hoursTime}>{h.hours}</span>
                </div>
              ))}
            </div>

            <div className={styles.social}>
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.fbLink}
                aria-label="Veterinaria El Fauno en Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.5h-2.79V24C19.62 23.1 24 18.1 24 12.07z"/>
                </svg>
                Facebook
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.waLink}
                aria-label="Contactar por WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.47 14.38c-.3-.15-1.76-.87-2.04-.97s-.47-.15-.67.15-.77.97-.94 1.17-.35.22-.64.07a8.1 8.1 0 01-2.39-1.48 8.94 8.94 0 01-1.65-2.06c-.17-.3-.02-.46.13-.61s.3-.35.44-.52.2-.3.3-.5.05-.37-.02-.52-.67-1.61-.92-2.2c-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37s-1.04 1.02-1.04 2.48 1.07 2.88 1.22 3.08 2.1 3.2 5.08 4.49c.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42s.25-1.29.17-1.42-.27-.2-.57-.35zM12.05 21.8h-.02a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.73 1 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.46 4.44-9.9 9.91-9.9a9.84 9.84 0 016.99 2.9 9.9 9.9 0 012.9 7.01c0 5.46-4.45 9.86-9.91 9.86zm8.41-18.28A11.82 11.82 0 0012.04 0C5.38 0 0 5.39 0 12.05a12 12 0 001.6 6L0 24l6.14-1.61a11.97 11.97 0 005.9 1.5h.01C18.6 23.89 24 18.5 24 11.85a11.88 11.88 0 00-3.54-8.33z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

          {/* Formulario Netlify */}
          <div className={styles.formWrap}>
            {status === 'success' ? (
              <div className={styles.successMsg} role="alert">
                <span className={styles.successIcon} aria-hidden="true">✅</span>
                <h3>¡Mensaje enviado!</h3>
                <p>Te contactaremos a la brevedad. Para urgencias, llamanos al <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>
                <button onClick={() => setStatus('idle')} className={styles.resetBtn}>
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              /* netlify y data-netlify="true" habilitan Netlify Forms */
              <form
                name="elfauno-contacto"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className={styles.form}
                noValidate
              >
                {/* Campos ocultos requeridos por Netlify */}
                <input type="hidden" name="form-name" value="elfauno-contacto" />
                <p style={{ display: 'none' }}>
                  <label>No completar: <input name="bot-field" /></label>
                </p>

                <h3 className={styles.formTitle}>Envianos tu consulta</h3>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="nombre" className={styles.label}>
                      Nombre <span aria-hidden="true" className={styles.required}>*</span>
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      required
                      autoComplete="name"
                      className={styles.input}
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="telefono" className={styles.label}>
                      Teléfono
                    </label>
                    <input
                      id="telefono"
                      name="telefono"
                      type="tel"
                      autoComplete="tel"
                      className={styles.input}
                      placeholder="Ej: 0221 xxx-xxxx"
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.label}>
                    Email <span aria-hidden="true" className={styles.required}>*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={styles.input}
                    placeholder="tu@email.com"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="mascota" className={styles.label}>
                    Tipo de mascota
                  </label>
                  <select id="mascota" name="mascota" className={styles.select}>
                    <option value="">Seleccioná...</option>
                    <option value="perro">Perro</option>
                    <option value="gato">Gato</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="mensaje" className={styles.label}>
                    Consulta <span aria-hidden="true" className={styles.required}>*</span>
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    required
                    rows={4}
                    className={styles.textarea}
                    placeholder="Contanos en qué podemos ayudarte..."
                  />
                </div>

                {status === 'error' && (
                  <p className={styles.errorMsg} role="alert">
                    Hubo un error. Por favor intentá de nuevo o llamanos.
                  </p>
                )}

                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Enviando...' : 'Enviar consulta'}
                </button>

                <p className={styles.formNote}>
                  Para urgencias no esperes el formulario — llamanos directamente al{' '}
                  <a href={SITE.phoneHref}>{SITE.phone}</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
