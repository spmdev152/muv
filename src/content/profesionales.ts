/**
 * Copy of `/profesionales`.
 *
 * The page lists the physiotherapists MUV has confirmed, each with their
 * collegiate number and their photo. Names and numbers are written as they
 * appear in the public census of the Consejo General de Colegios de
 * Fisioterapeutas de España (checked on 4/12/2026). Full profiles (training,
 * areas of work) wait for MUV's data (#16): an unconfirmed fact is not
 * published, approximated or invented.
 *
 * The photos are MUV's own files: `JosedirectorMUV3cantos`, `CEOMUV` (that it
 * shows Álvaro Ortega Rienda was confirmed on 25/11/2026), `VallejoFisiodepor`,
 * `Gonzalofisioinvasiva` and `Nuria`.
 */

export const meta = {
  title: "Fisioterapeutas de las clínicas",
  description:
    "Fisioterapeutas de MUV Tres Cantos y MUV El Cañaveral, con su número de colegiado.",
} as const;

export const hero = {
  title: "Fisioterapeutas de cada clínica",
  lede: "Fisioterapeutas de MUV Tres Cantos y MUV El Cañaveral, con su número de colegiado.",
} as const;

/**
 * One card per physiotherapist, grouped by clinic; `location` is the clinic's
 * slug in `locations`. `inCharge` marks the one the legal notice names as the
 * person in charge of that clinic: exactly one per clinic.
 */
export const cards = [
  {
    location: "tres-cantos",
    inCharge: true,
    name: "José Luis González Coronado",
    role: "Fisioterapeuta y responsable de la clínica",
    collegiate: "Colegiado nº 15502",
    photo: "/img/team-jose.webp",
    photoAlt:
      "José Luis González Coronado, fisioterapeuta y responsable de MUV Tres Cantos",
  },
  {
    location: "el-canaveral",
    inCharge: true,
    name: "Álvaro Ortega Rienda",
    role: "Responsable sanitario",
    collegiate: "Colegiado nº 12868",
    photo: "/img/team-ceo.webp",
    photoAlt: "Álvaro Ortega Rienda, responsable sanitario de MUV El Cañaveral",
  },
  {
    location: "el-canaveral",
    inCharge: false,
    name: "Álvaro Vallejo López",
    role: "Fisioterapeuta",
    collegiate: "Colegiado nº 12500",
    photo: "/img/team-vallejo.webp",
    photoAlt: "Álvaro Vallejo López, fisioterapeuta de MUV El Cañaveral",
  },
  {
    location: "el-canaveral",
    inCharge: false,
    name: "Gonzalo Sánchez Sesma",
    role: "Fisioterapeuta",
    collegiate: "Colegiado nº 18262",
    photo: "/img/team-gonzalo.webp",
    photoAlt: "Gonzalo Sánchez Sesma, fisioterapeuta de MUV El Cañaveral",
  },
  {
    location: "el-canaveral",
    inCharge: false,
    name: "Nuria Alemany Casado",
    role: "Fisioterapeuta",
    collegiate: "Colegiado nº 19134",
    photo: "/img/team-nuria.webp",
    photoAlt: "Nuria Alemany Casado, fisioterapeuta de MUV El Cañaveral",
  },
] as const;
