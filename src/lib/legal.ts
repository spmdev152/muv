import { fullAddress, locations, type Location } from "@/lib/locations";

/**
 * Owners of the two MUV clinics, for the legal notice, privacy and cookie
 * policies (#60). Required by LSSI-CE art. 10 and GDPR art. 13.
 *
 * MUV is a brand shared by two independent owners, as MUV confirmed on
 * 04/12/2026: a company owns El Cañaveral and a self-employed physiotherapist
 * owns Tres Cantos. Each owner answers for its clinic and is the controller of
 * the personal data related to it.
 *
 * PENDIENTE MUV: the Registro Mercantil entry of the company. An optional value
 * that is missing is left out of the page. While a required one is missing, the
 * legal pages show a visible "Pendiente" marker, are served with `noindex` and
 * stay out of the sitemap, so incomplete legal texts never reach Google.
 */
export type LegalOwner = {
  /** Slug of the owner's clinic in `locations`. */
  location: string;
  /** Razón social, or the full name of a self-employed owner. */
  name?: string;
  /** NIF. */
  taxId?: string;
  /** Domicilio social, only when it is not the clinic itself. */
  registeredAddress?: string;
  /** Registro Mercantil entry, only when the owner is a company. */
  commercialRegistry?: string;
  /** Mailbox of the owner, also for data-protection requests. */
  email?: string;
};

export const owners: LegalOwner[] = [
  {
    location: "el-canaveral",
    name: "Kinetic Care, S.L.",
    taxId: "B55384945",
    registeredAddress:
      "C/ Concejal Victorino Granizo, 69, portal 1, 28052 Madrid",
    commercialRegistry: undefined,
    email: "admin@clinicamuv.com",
  },
  {
    location: "tres-cantos",
    name: "José Luis González Coronado",
    taxId: "47517143V",
    email: "admintrescantos@clinicamuv.com",
  },
];

export const legal = {
  /** Last review of the three texts (YYYY-MM-DD). */
  updated: "2026-12-04",
};

export const LEGAL_PAGES = [
  { label: "Aviso legal", href: "/aviso-legal" },
  { label: "Política de privacidad", href: "/politica-de-privacidad" },
  { label: "Política de cookies", href: "/politica-de-cookies" },
] as const;

/** Each owner together with its clinic, in the order of `owners`. */
export function ownersWithClinic(): { owner: LegalOwner; clinic: Location }[] {
  return owners.flatMap((owner) => {
    const clinic = locations.find(
      (location) => location.slug === owner.location,
    );

    return clinic ? [{ owner, clinic }] : [];
  });
}

/** Legal address of an owner: its registered office or, failing that, its clinic. */
export function ownerAddress(owner: LegalOwner, clinic: Location): string {
  return owner.registeredAddress ?? fullAddress(clinic);
}

/** Whether every required owner field is filled in, so the pages can be indexed. */
export function isLegalComplete(): boolean {
  return (
    ownersWithClinic().length === locations.length &&
    owners.every((owner) => Boolean(owner.name && owner.taxId && owner.email))
  );
}
