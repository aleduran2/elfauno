// src/lib/data.ts
// Toda la información real de Veterinaria El Fauno
// Fuente: veterinariaelfauno.wixsite.com/elfauno

export const SITE = {
  name: 'Veterinaria El Fauno',
  tagline: 'Urgencias las 24 hs',
  shortName: 'El Fauno',
  email: 'elfaunovet@hotmail.com',
  phone: '0221 452-7036',
  phoneHref: 'tel:+542214527036',
  whatsapp: 'https://wa.me/5492214527036',
  address: {
    street: 'Calle 56 N° 1598 esq. 27',
    city: 'La Plata',
    province: 'Buenos Aires',
    country: 'Argentina',
    cp: '1900',
    full: 'Calle 56 N° 1598 esq. 27, La Plata, Buenos Aires',
    mapsUrl: 'https://maps.google.com/?q=Calle+56+1598+La+Plata+Buenos+Aires',
  },
  social: {
    facebook: 'https://www.facebook.com/pages/Veterinaria-El-Fauno-/465554753583464',
  },
  hours: [
    { days: 'Lunes a Viernes', hours: '09:00 – 20:00' },
    { days: 'Sábados', hours: '09:00 – 14:00' },
    { days: 'Urgencias', hours: '24 horas — todos los días' },
  ],
}

export const SERVICES = [
  {
    id: 'consultas',
    icon: '🩺',
    title: 'Consultas médicas',
    description: 'Atención clínica general para perros y gatos. Diagnóstico, tratamiento y seguimiento personalizado.',
  },
  {
    id: 'vacunacion',
    icon: '💉',
    title: 'Vacunación',
    description: 'Plan de vacunación completo para cachorros y adultos, según el calendario oficial.',
  },
  {
    id: 'cirugia',
    icon: '🔬',
    title: 'Cirugía',
    description: 'Intervenciones quirúrgicas con equipamiento adecuado y anestesia segura.',
  },
  {
    id: 'urgencias',
    icon: '🚨',
    title: 'Urgencias 24 hs',
    description: 'Atención de emergencias las 24 horas, los 365 días del año. Llamanos en cualquier momento.',
  },
  {
    id: 'peluqueria',
    icon: '✂️',
    title: 'Peluquería canina',
    description: 'Baño, corte y estética para tu mascota con profesionales especializados.',
  },
  {
    id: 'alimentos',
    icon: '🥩',
    title: 'Alimentos y productos',
    description: 'Venta de alimentos balanceados, antiparasitarios y accesorios para mascotas.',
  },
]

export const VACCINES = {
  canine: [
    { age: '45 días', vaccine: 'Quíntuple (Moquillo, Hepatitis, Parainfluenza, Parvovirus, Coronavirus)' },
    { age: '75 días', vaccine: 'Quíntuple (refuerzo)' },
    { age: '105 días', vaccine: 'Séxtuple (+ Leptospirosis)' },
    { age: '135 días', vaccine: 'Antirrábica' },
    { age: 'Adultos (anual)', vaccine: 'Antirrábica + Séxtuple' },
  ],
  feline: [
    { age: '2 meses', vaccine: 'Triple felina (Calicivirosis, Panleucopenia, Rinotraqueitis)' },
    { age: '3 meses', vaccine: 'Triple felina (refuerzo)' },
    { age: '4 meses', vaccine: 'Triple felina (refuerzo)' },
    { age: '5 meses', vaccine: 'Antirrábica' },
    { age: 'Adultos (anual)', vaccine: 'Triple felina + Antirrábica' },
  ],
}
