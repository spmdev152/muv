import Link from "next/link";
import {
  LegalDocument,
  LegalSection,
  Pending,
  legalMetadata,
} from "@/components/sections/LegalDocument";
import { cards } from "@/content/profesionales";
import { ownerAddress, ownersWithClinic } from "@/lib/legal";
import { fullAddress, phoneHref } from "@/lib/locations";

const HEALTH_REGISTRY_URL =
  "https://www.comunidad.madrid/servicios/salud/registro-centros-servicios-establecimientos-sanitarios";

export const metadata = legalMetadata({
  title: "Aviso legal",
  description:
    "Datos de los titulares de las clínicas MUV, información sobre su actividad sanitaria y condiciones de uso de clinicamuv.com.",
  path: "/aviso-legal",
});

export default function AvisoLegalPage() {
  return (
    <LegalDocument
      title="Aviso legal"
      description="Quién está detrás de este sitio web y en qué condiciones puede usarlo."
      path="/aviso-legal"
    >
      <LegalSection title="Titulares">
        <p>
          MUV es la marca con la que trabajan dos clínicas de fisioterapia. Cada
          una tiene su propio titular, que responde de ella y de los servicios
          que presta. En cumplimiento del artículo 10 de la Ley 34/2002, de
          servicios de la sociedad de la información y de comercio electrónico
          (LSSI-CE), estos son sus datos:
        </p>
        {ownersWithClinic().map(({ owner, clinic }) => {
          // The physiotherapist in charge, as published on `/profesionales`.
          const manager = cards.find(
            (card) => card.location === clinic.slug && card.inCharge,
          );

          return (
            <div key={clinic.slug}>
              <h3 className="text-xl text-olive-800">{clinic.name}</h3>
              <ul className="mt-3">
                <li>
                  <strong>Titular:</strong>{" "}
                  {owner.name ?? <Pending label="titular" />}
                </li>
                <li>
                  <strong>NIF:</strong>{" "}
                  {owner.taxId ?? <Pending label="NIF" />}
                </li>
                <li>
                  <strong>Domicilio:</strong> {ownerAddress(owner, clinic)}
                </li>
                {owner.registeredAddress && (
                  <li>
                    <strong>Clínica:</strong> {fullAddress(clinic)}
                  </li>
                )}
                {owner.commercialRegistry && (
                  <li>
                    <strong>Datos registrales:</strong>{" "}
                    {owner.commercialRegistry}
                  </li>
                )}
                <li>
                  <strong>Email:</strong>{" "}
                  {owner.email ? (
                    <a href={`mailto:${owner.email}`}>{owner.email}</a>
                  ) : (
                    <Pending label="email" />
                  )}
                </li>
                {clinic.phone && (
                  <li>
                    <strong>Teléfono:</strong>{" "}
                    <a href={phoneHref(clinic)}>{clinic.phone}</a>
                  </li>
                )}
                {clinic.healthRegistry && (
                  <li>
                    <strong>Centro sanitario:</strong> nº de registro{" "}
                    {clinic.healthRegistry}
                  </li>
                )}
                {manager && (
                  <li>
                    <strong>{manager.role}:</strong> {manager.name}.{" "}
                    {manager.collegiate}.
                  </li>
                )}
              </ul>
            </div>
          );
        })}
      </LegalSection>

      <LegalSection title="Actividad sanitaria">
        <p>
          Las dos clínicas son centros sanitarios autorizados e inscritos en el{" "}
          <a href={HEALTH_REGISTRY_URL} target="_blank" rel="noopener noreferrer">
            Registro de Centros, Servicios y Establecimientos Sanitarios de la
            Comunidad de Madrid
          </a>
          , con los números de registro indicados arriba.
        </p>
        <p>
          La fisioterapia es una profesión sanitaria regulada (Ley 44/2003, de
          ordenación de las profesiones sanitarias). Los fisioterapeutas al
          frente de cada clínica y su número de colegiado figuran en{" "}
          <Link href="/profesionales">Profesionales</Link>.
        </p>
      </LegalSection>

      <LegalSection title="Condiciones de uso">
        <p>
          El acceso a este sitio web es gratuito y supone la aceptación de estas
          condiciones. La persona usuaria se compromete a hacer un uso adecuado
          de los contenidos y a no emplearlos para actividades ilícitas o
          contrarias a la buena fe.
        </p>
        <p>
          Los contenidos de salud tienen una finalidad divulgativa y no
          sustituyen la valoración, el diagnóstico ni el tratamiento de un
          profesional sanitario. Puede consultar cómo los elaboramos en nuestra{" "}
          <Link href="/politica-editorial">política editorial</Link>.
        </p>
      </LegalSection>

      <LegalSection title="Reserva de citas y enlaces externos">
        <p>
          Las citas se reservan en Doctoralia, en su web o en el calendario de
          Doctoralia que se abre desde «Pedir cita». Doctoralia es una
          plataforma de un tercero con sus propias condiciones y política de
          privacidad. Este sitio enlaza también a WhatsApp, Google Maps y otros
          servicios externos. MUV no controla esos sitios y no responde de sus
          contenidos ni de su disponibilidad.
        </p>
      </LegalSection>

      <LegalSection title="Propiedad intelectual e industrial">
        <p>
          Los textos, fotografías, logotipos, diseño y código de este sitio web
          pertenecen a sus titulares o a terceros que han autorizado su uso.
          Queda prohibida su reproducción, distribución o transformación sin
          autorización expresa, salvo para uso personal y privado.
        </p>
      </LegalSection>

      <LegalSection title="Responsabilidad">
        <p>
          MUV procura que la información de este sitio sea exacta y esté
          actualizada, y la corrige en cuanto detecta un error. No se hace
          responsable de los daños derivados de interrupciones del servicio,
          virus o fallos técnicos ajenos a su control.
        </p>
      </LegalSection>

      <LegalSection title="Protección de datos y cookies">
        <p>
          El tratamiento de sus datos personales se explica en la{" "}
          <Link href="/politica-de-privacidad">política de privacidad</Link>, y
          el uso de cookies, en la{" "}
          <Link href="/politica-de-cookies">política de cookies</Link>.
        </p>
      </LegalSection>

      <LegalSection title="Legislación aplicable">
        <p>
          Estas condiciones se rigen por la legislación española. Para cualquier
          controversia serán competentes los juzgados y tribunales de Madrid,
          salvo que la normativa de consumidores establezca otro fuero.
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
