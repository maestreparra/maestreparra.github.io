type VitaCrmArtwork = {
  image: string;
  width: number;
  height: number;
  title: { es: string; en: string };
  description: { es: string; en: string };
};

export const vitaCrmDemoRepository = "https://github.com/maestreparra/vitacrm-portfolio-demo";

export const vitaCrmHero = {
  image: "hero",
  width: 1200,
  height: 900,
  alt: {
    es: "VitaCRM: paleta del sistema, acciones y pantalla de revisión de un servicio ficticio.",
    en: "VitaCRM: the system palette, actions, and a fictional service review screen.",
  },
};

export const vitaCrmArtwork: VitaCrmArtwork[] = [
  {
    image: "review",
    width: 1400,
    height: 1160,
    title: { es: "La persona asignada confirma el servicio", en: "The assigned driver confirms the service" },
    description: {
      es: "Contabilidad prepara el registro. El conductor asignado lo confirma, y el propietario puede consultar quién realizó cada acción. Si el propietario también conduce ese servicio, la aprobación queda bajo el rol de conductor.",
      en: "Accounting prepares the record. The assigned driver confirms it, and the owner can see who performed each action. An owner assigned to drive approves the service in the driver role.",
    },
  },
  {
    image: "system",
    width: 1400,
    height: 1160,
    title: { es: "Acción, foco y estado tienen señales distintas", en: "Action, focus, and status have distinct cues" },
    description: {
      es: "En la pantalla de revisión, el botón oscuro identifica la acción principal, el contorno violeta señala el foco de teclado y «Por revisar» explica qué falta para avanzar.",
      en: "On the review screen, the dark button identifies the primary action, the purple outline marks keyboard focus, and “Por revisar” tells the user what still needs review.",
    },
  },
  {
    image: "driver",
    width: 1200,
    height: 900,
    title: { es: "Una ruta desde el ZIP hasta la entrega", en: "One route from ZIP code to delivery" },
    description: {
      es: "Al iniciar un servicio, el código ZIP ayuda a completar ciudad y estado. Al cerrar la entrega, el conductor registra el odómetro final dentro del mismo servicio.",
      en: "At the start of a service, the ZIP code helps populate the city and state. At delivery, the driver records the final odometer reading in the same service.",
    },
  },
  {
    image: "accounting",
    width: 1080,
    height: 1350,
    title: { es: "La referencia llega al estado de cuenta", en: "The reference carries through to the statement" },
    description: {
      es: "Contabilidad puede seguir el servicio por su referencia. El estado del período reúne cobros y gastos y ofrece una descarga en Excel.",
      en: "Accounting can follow the service by its reference. The period statement brings collections and expenses together and offers an Excel download.",
    },
  },
  {
    image: "responsive",
    width: 1400,
    height: 1160,
    title: { es: "El mismo estado de cuenta en tres tamaños", en: "One statement across three screen sizes" },
    description: {
      es: "El menú pasa del lateral en escritorio a una barra bajo la cabecera en tablet y a la parte inferior en móvil. El período, los totales y los movimientos se conservan.",
      en: "Navigation moves from a desktop sidebar to a bar below the tablet header and to the bottom on mobile. The period, totals, and transactions stay consistent.",
    },
  },
];
