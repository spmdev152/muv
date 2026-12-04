import Link from "next/link";
import {
  LegalDocument,
  LegalSection,
  Pending,
  legalMetadata,
} from "@/components/sections/LegalDocument";
import { ownerAddress, ownersWithClinic } from "@/lib/legal";

const DOCTORALIA_PRIVACY_URL =
  "https://www.doctoralia.es/politica-de-privacidad-del-paciente";

export const metadata = legalMetadata({
  title: "Política de privacidad",
  description:
    "Cómo tratan las clínicas MUV los datos personales de quienes les escriben o les envían su currículum desde clinicamuv.com, y cómo ejercer sus derechos.",
  path: "/politica-de-privacidad",
});

export default function PoliticaDePrivacidadPage() {
  const clinics = ownersWithClinic();

  return (
    <LegalDocument
      title="Política de privacidad"
      description="Qué datos personales tratamos, para qué y qué derechos tiene sobre ellos."
      path="/politica-de-privacidad"
    >
      <LegalSection title="Responsables del tratamiento">
        <p>
          MUV es la marca con la que trabajan dos clínicas. Cada una tiene su
          propio titular, que es el responsable de los datos personales
          relacionados con ella:
        </p>
        <ul>
          {clinics.map(({ owner, clinic }) => (
            <li key={clinic.slug}>
              <strong>{clinic.name}:</strong>{" "}
              {owner.name ?? <Pending label="titular" />},{" "}
              {ownerAddress(owner, clinic)}. Contacto para protección de datos:{" "}
              {owner.email ? (
                <a href={`mailto:${owner.email}`}>{owner.email}</a>
              ) : (
                <Pending label="email" />
              )}
              .
            </li>
          ))}
        </ul>
        <p>
          Sus datos completos figuran en el{" "}
          <Link href="/aviso-legal">aviso legal</Link>. Esta política se refiere
          solo a los datos que se tratan a través de este sitio web. No cubre la
          historia clínica ni los datos que usted facilite en consulta.
        </p>
      </LegalSection>

      <LegalSection title="Qué datos tratamos y para qué">
        <p>
          <strong>Currículums enviados desde «Trabaje con nosotros».</strong>{" "}
          Nombre, email, teléfono, clínica y puesto que le interesan, número de
          colegiado, el currículum adjunto y el mensaje que escriba. El
          formulario los envía por correo electrónico y este sitio web no guarda
          copia. Se usan solo para valorar su perfil en los procesos de
          selección de la clínica que usted elija y contactar con usted si
          encaja. El responsable es el titular de esa clínica.
        </p>
        <p>
          <strong>Consultas por email, WhatsApp o teléfono.</strong> Los datos
          que nos facilite al escribirnos o llamarnos, para responderle y, si lo
          pide, gestionar su cita. El responsable es el titular de la clínica
          con la que contacte.
        </p>
        <p>
          <strong>Navegación.</strong> El servidor registra datos técnicos (como
          la dirección IP y el navegador) para mantener el sitio seguro y
          funcionando. No los usamos para identificarle ni para crear perfiles.
        </p>
        <p>
          <strong>Citas.</strong> Las citas se reservan en Doctoralia, en su web
          o en el calendario de Doctoralia que se abre desde «Pedir cita». En
          los dos casos los datos de la reserva los trata Doctoralia conforme a
          su{" "}
          <a
            href={DOCTORALIA_PRIVACY_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            política de privacidad
          </a>
          , y este sitio web no los recibe.
        </p>
      </LegalSection>

      <LegalSection title="Base legal">
        <ul>
          <li>
            <strong>Currículums:</strong> su consentimiento, que da al marcar la
            casilla del formulario (art. 6.1.a del RGPD).
          </li>
          <li>
            <strong>Consultas y citas:</strong> la aplicación, a petición suya,
            de medidas precontractuales y la prestación del servicio que
            solicita (art. 6.1.b del RGPD).
          </li>
          <li>
            <strong>Datos técnicos de navegación:</strong> el interés legítimo
            en la seguridad del sitio (art. 6.1.f del RGPD).
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Quién más interviene">
        <p>
          Para que el sitio funcione intervienen los proveedores de alojamiento
          web y de correo electrónico de MUV.
        </p>
        <p>
          Si nos escribe por WhatsApp, Meta trata los datos de la conversación
          conforme a sus propias condiciones, y puede transferirlos fuera del
          Espacio Económico Europeo.
        </p>
        <p>
          Si carga el mapa de una clínica, su navegador se conecta a Google
          Maps y Google recibe su dirección IP. El mapa no se carga hasta que
          usted lo pide.
        </p>
      </LegalSection>

      <LegalSection title="Sus derechos">
        <p>
          Puede acceder a sus datos, rectificarlos, suprimirlos, oponerse a su
          tratamiento, pedir que se limite, solicitar su portabilidad y retirar
          su consentimiento en cualquier momento, sin que ello afecte a la
          licitud del tratamiento anterior. Si nos ha enviado su currículum,
          puede pedir que lo eliminemos. Escriba al correo de la clínica
          correspondiente, que figura al principio de esta política, indicando
          qué derecho quiere ejercer.
        </p>
        <p>
          Si considera que no hemos atendido bien su solicitud, puede reclamar
          ante la{" "}
          <a
            href="https://www.aepd.es"
            target="_blank"
            rel="noopener noreferrer"
          >
            Agencia Española de Protección de Datos
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          Cómo usa este sitio las cookies se explica en la{" "}
          <Link href="/politica-de-cookies">política de cookies</Link>.
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
