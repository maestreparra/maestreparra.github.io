type VitaCrmArtwork = {
  image: string;
  width: number;
  height: number;
  title: { es: string; en: string };
  alt: { es: string; en: string };
  description: { es: string; en: string };
};

export const vitaCrmDemoRepository = "https://github.com/maestreparra/vitacrm-portfolio-demo";

export const vitaCrmArtwork = {
  review: {
    image: "review",
    alt: { es: "Dos pantallas de VitaCRM con la revisión del conductor y el historial visible para el propietario.", en: "Two VitaCRM screens showing the driver review and the history visible to the owner." },
    width: 1400,
    height: 1160,
    title: { es: "La persona asignada confirma el servicio", en: "The assigned driver confirms the service" },
    description: {
      es: "Contabilidad prepara el registro. El conductor asignado lo confirma, y el propietario puede consultar quién realizó cada acción. Si el propietario también conduce ese servicio, la aprobación queda bajo el rol de conductor.",
      en: "Accounting prepares the record. The assigned driver confirms it, and the owner can see who performed each action. An owner assigned to drive approves the service in the driver role.",
    },
  },
  system: {
    image: "system",
    alt: { es: "Botones primario y secundario, contorno violeta de foco y aviso de revisión en una pantalla móvil.", en: "Primary and secondary buttons, a purple focus outline, and a review notice on a mobile screen." },
    width: 1400,
    height: 1160,
    title: { es: "Acción, foco y estado tienen señales distintas", en: "Action, focus, and status have distinct cues" },
    description: {
      es: "En la pantalla de revisión, el botón oscuro identifica la acción principal, el contorno violeta señala el foco de teclado y «Por revisar» explica qué falta para avanzar.",
      en: "On the review screen, the dark button identifies the primary action, the purple outline marks keyboard focus, and “Por revisar” tells the user what still needs review.",
    },
  },
  driver: {
    image: "driver",
    alt: { es: "Captura de inicio de servicio con dos códigos ZIP y pantalla de confirmación con el odómetro final.", en: "Service start screen with two ZIP codes and a delivery confirmation screen with the final odometer." },
    width: 1200,
    height: 900,
    title: { es: "Una ruta desde el ZIP hasta la entrega", en: "One route from ZIP code to delivery" },
    description: {
      es: "Al iniciar un servicio, el código ZIP ayuda a completar ciudad y estado. Al cerrar la entrega, el conductor registra el odómetro final dentro del mismo servicio.",
      en: "At the start of a service, the ZIP code helps populate the city and state. At delivery, the driver records the final odometer reading in the same service.",
    },
  },
  accounting: {
    image: "accounting",
    alt: { es: "Formulario de registro asistido al lado del estado de cuenta móvil que conserva la referencia del servicio.", en: "Assisted service entry next to the mobile statement that retains the service reference." },
    width: 1080,
    height: 1350,
    title: { es: "La referencia llega al estado de cuenta", en: "The reference carries through to the statement" },
    description: {
      es: "Contabilidad puede seguir el servicio por su referencia. El estado del período reúne cobros y gastos y ofrece una descarga en Excel.",
      en: "Accounting can follow the service by its reference. The period statement brings collections and expenses together and offers an Excel download.",
    },
  },
  responsive: {
    image: "responsive",
    alt: { es: "El mismo estado de cuenta con menú lateral en escritorio, superior en tablet e inferior en móvil.", en: "The same statement with a desktop sidebar, a top tablet menu, and bottom mobile navigation." },
    width: 1400,
    height: 1160,
    title: { es: "El mismo estado de cuenta en tres tamaños", en: "One statement across three screen sizes" },
    description: {
      es: "El menú pasa del lateral en escritorio a una barra bajo la cabecera en tablet y a la parte inferior en móvil. El período, los totales y los movimientos se conservan.",
      en: "Navigation moves from a desktop sidebar to a bar below the tablet header and to the bottom on mobile. The period, totals, and transactions stay consistent.",
    },
  },
  demo: {
    image: "demo-statement",
    width: 1280,
    height: 900,
    title: { es: "Estado de cuenta en la demo ejecutable", en: "Statement in the running demo" },
    alt: {
      es: "Captura de Chromium del estado de cuenta ficticio con un servicio, dos gastos y el enlace Descargar Excel.",
      en: "Chromium capture of the fictional statement with one service, two expenses, and the Excel download link.",
    },
    description: {
      es: "Abrí Contabilidad en la demo local, consulté el período de ejemplo y descargué su archivo XLSX. La captura corresponde al navegador y el archivo superó la comprobación de integridad.",
      en: "I opened Accounting in the local demo, viewed the sample period, and downloaded its XLSX file. This is a browser capture, and the workbook passed its integrity check.",
    },
  },
} satisfies Record<string, VitaCrmArtwork>;

const copy = (es: string, en: string) => ({ es, en });

export const vitaCrmCase = {
  hero: {
    status: copy("CASO DOCUMENTADO · PILOTO WEB", "DOCUMENTED CASE · WEB PILOT"),
    eyebrow: copy("CASO DE ESTUDIO · OPERACIÓN DE MENSAJERÍA", "CASE STUDY · COURIER OPERATIONS"),
    title: copy("VitaCRM: de la ruta al cierre contable.", "VitaCRM: from the route to the statement."),
    introduction: copy(
      "Diseñé y llevé a una aplicación web responsive el flujo con el que VitaLink Couriers puede registrar un servicio, confirmar su entrega y explicar sus cobros y gastos desde el mismo registro.",
      "I designed and brought to a responsive web application the workflow VitaLink Couriers can use to record a service, confirm delivery, and explain its collections and expenses from a shared record.",
    ),
    role: "Product Design · UX Design · UX Engineering",
    scope: copy(
      "Giomar Maestre · Discovery operativo, diseño de flujos por rol, prototipos, sistema de interfaz, implementación web y validación del piloto.",
      "Giomar Maestre · Operational discovery, role-based workflow design, prototyping, interface system, web implementation, and pilot validation.",
    ),
  },
  context: [
    {
      title: copy("El reto operativo", "The operational challenge"),
      body: copy(
        "El conductor registra la ruta y los datos de entrega en momentos distintos de la jornada. Contabilidad necesita reconstruir después qué servicio originó cada cobro o gasto. Al revisar las hojas de cálculo aparecieron referencias repetidas, totales que diferían del detalle y conceptos clasificados de más de una manera. El problema era conservar la procedencia de cada dato hasta el estado de cuenta.",
        "The driver captures route and delivery details at different points in the day. Accounting later needs to trace each collection or expense to the service behind it. Spreadsheet review exposed repeated references, totals that differed from their line items, and inconsistent categories. The design problem was preserving the origin of each value all the way to the statement.",
      ),
    },
    {
      title: copy("Mi responsabilidad", "My responsibility"),
      body: copy(
        "Traduje los escenarios y restricciones de VitaLink en recorridos, permisos y criterios de aceptación. Definí qué debía introducir cada rol, qué podía quedar como borrador y qué debía confirmarse antes de afectar el estado de cuenta. Diseñé los prototipos para tres tamaños, participé en la implementación y contrasté flujos y entregables contra los criterios acordados.",
        "I turned VitaLink’s scenarios and constraints into journeys, permissions, and acceptance criteria. I defined what each role needed to enter, what could remain a draft, and what needed confirmation before reaching the statement. I designed prototypes for three screen sizes, contributed to implementation, and checked flows and deliverables against the agreed criteria.",
      ),
    },
  ],
  phases: [
    {
      title: copy("Entender el trabajo real", "Understand the work"),
      body: copy("Mapeé el ciclo del servicio y revisé hojas históricas a nivel de movimiento. Separé datos de ruta, gastos operativos, cobros, comprobantes y decisiones que todavía necesitaban validación contable.", "I mapped the service lifecycle and reviewed historical worksheets at the transaction level. I separated route data, operating expenses, collections, receipts, and decisions still requiring accounting review."),
    },
    {
      title: copy("Reducir el alcance a un recorrido comprobable", "Scope a journey that could be verified"),
      body: copy("El discovery consideró el ciclo completo de mensajería. Para el primer piloto elegí un recorrido de extremo a extremo: iniciar y cerrar el servicio, registrar sus movimientos y consultar un período desde otra cuenta autorizada.", "Discovery considered the full courier lifecycle. For the first pilot I selected an end-to-end slice: start and close a service, record its movements, and review a period from another authorized account."),
    },
    {
      title: copy("Prototipar los roles y la interfaz", "Prototype roles and the interface"),
      body: copy("En Figma recorrí los estados de borrador, revisión, confirmación y cierre. Adapté la navegación a móvil, tablet y escritorio e incorporé estados para datos incompletos y correcciones.", "In Figma I worked through draft, review, confirmation, and closure states. I adapted navigation for mobile, tablet, and desktop and accounted for incomplete data and corrections."),
    },
    {
      title: copy("Construir, comprobar y documentar", "Build, verify, and document"),
      body: copy("El primer incremento validó persistencia y lectura por roles. El piloto amplió los recorridos con comprobantes, exportación y práctica alojada. El repositorio de portafolio conserva un ejemplo reducido que cualquier lector puede ejecutar.", "The first increment validated persistence and role-scoped reads. The pilot added receipt, export, and hosted practice journeys. The portfolio repository preserves a smaller version that any reader can run."),
    },
  ],
  decisions: [
    {
      title: copy("Separar quién registra de quién confirma", "Separate preparation from confirmation"),
      body: copy("Contabilidad puede preparar el registro asistido. Confirma el conductor asignado, y el propietario revisa ambas acciones en el historial. Si el propietario también conduce, la acción se atribuye a ese rol. Así la responsabilidad queda visible junto a los datos.", "Accounting can prepare an assisted record. The assigned driver confirms it, and the owner can inspect both events in the history. When the owner is the assigned driver, the action is recorded in that role. Responsibility remains visible alongside the data."),
    },
    {
      title: copy("Pedir el dato en el momento en que se conoce", "Ask for information when it is available"),
      body: copy("Al iniciar el servicio, los ZIP ayudan a identificar origen y destino. Al confirmar la entrega, se registra el odómetro final y se valida contra la lectura inicial. Las millas estimadas sirven para planificar y las del odómetro documentan el recorrido.", "At the start of the service, ZIP codes help identify origin and destination. At delivery, the final odometer is checked against the departure reading. Estimated miles support planning, while odometer miles document the trip."),
    },
    {
      title: copy("Vincular el cierre con el movimiento original", "Keep the statement traceable to the original movement"),
      body: copy("La referencia del servicio permanece en el detalle y en el estado de cuenta. El período seleccionado gobierna los movimientos y la exportación. Para el histórico, el trabajo de conciliación propuso conservar procedencia, diferencias y datos pendientes antes de aprobar cualquier carga.", "The service reference remains visible in the record and the statement. The selected period governs the movements and export. For historical records, reconciliation work proposed retaining provenance, discrepancies, and missing information before approving any import."),
    },
    {
      title: copy("Mantener las acciones y la navegación reconocibles", "Keep actions and navigation recognizable"),
      body: copy("El botón principal, el foco de teclado y el estado del registro tienen señales distintas. Cambia la ubicación del menú según el ancho, mientras destinos, período y movimientos conservan su significado.", "The primary action, keyboard focus, and record status have distinct cues. Navigation moves with the viewport, while destinations, periods, and transactions retain their meaning."),
    },
  ],
  evaluation: [
    {
      title: copy("Una web responsive para el piloto", "One responsive web app for the pilot"),
      body: copy("El discovery comparó Angular, React y Next.js en frontend y opciones relacionales y documentales para los datos. El piloto quedó en Angular y TypeScript, con NestJS y PostgreSQL. La selección permitió trabajar con el patrón de interfaz existente y representar servicios, eventos y movimientos relacionados de forma explícita.", "Discovery compared Angular, React, and Next.js for the frontend and relational and document-oriented storage options. The pilot used Angular and TypeScript with NestJS and PostgreSQL. The choice let the team reuse the interface patterns and represent related services, events, and movements explicitly."),
    },
    {
      title: copy("Una demo independiente para evaluación", "An independent demo for evaluation"),
      body: copy("El repositorio público emplea una interfaz Angular, un servidor local Node.js y SQLite con datos ficticios y reiniciables. El simulador alojado ofrece un conjunto más amplio de recorridos de práctica. La aplicación operativa mantiene cuentas y datos bajo acceso autorizado.", "The public repository uses an Angular interface, a local Node.js server, and SQLite with resettable fictional data. The hosted simulator offers a wider set of practice flows. The operational app keeps accounts and records behind authorized access."),
    },
  ],
  verification: [
    {
      title: copy("Permisos, entrega y persistencia", "Permissions, delivery, and persistence"),
      body: copy("Volví a ejecutar las tres pruebas de la demo. Comprueban la aprobación por el rol asignado, el rechazo de un odómetro que retrocede, la persistencia del borrador y la restauración de los datos de ejemplo.", "I reran the demo’s three tests. They check approval by the assigned role, rejection of a decreasing odometer, draft persistence, and restoration of the sample data."),
    },
    {
      title: copy("Estado de cuenta y exportación", "Statement and export"),
      body: copy("La verificación del piloto con registros ficticios documentó la consulta por período y la descarga de un archivo Excel real. El ejemplo de diseño muestra el mismo estado de cuenta en escritorio, tablet y móvil.", "Pilot verification with fictional records documented period-based statements and an actual Excel download. The design example shows the same statement on desktop, tablet, and mobile."),
    },
    {
      title: copy("Cobertura de documentación", "Documentation coverage"),
      body: copy("Las fuentes de trabajo documentan discovery, roles y permisos, flujo de servicio, diseño responsive, criterios del piloto y verificación. El README público describe el alcance, las capas técnicas, la instalación y los recorridos que se pueden reproducir.", "The working sources document discovery, roles and permissions, the service flow, responsive design, pilot acceptance criteria, and verification. The public README describes scope, technical layers, installation, and reproducible journeys."),
    },
  ],
  summary: copy(
    "El piloto conecta la captura de campo con una revisión atribuible y un estado de cuenta que conserva el vínculo con el servicio. El caso documenta esa entrega y ofrece formas de recorrerla con datos de ejemplo.",
    "The pilot connects field capture to attributable review and a statement that retains the link to the service. This case documents that delivery and offers ways to explore it with sample data.",
  ),
  limits: copy(
    "La conciliación del histórico orientó el diseño. La carga masiva de registros reales, la validación de un cierre fiscal y el seguimiento GPS pertenecen a trabajo posterior. Las pruebas de la demo verifican el flujo, los permisos y la persistencia en ese entorno.",
    "Historical reconciliation informed the design. Bulk import of real records, fiscal-close validation, and GPS tracking belong to later work. Demo tests verify workflow, permissions, and persistence within that environment.",
  ),
  attribution: copy(
    "VitaCRM se desarrolló para VitaLink Couriers LLC. El equipo del cliente aportó el contexto operativo y los criterios del proceso. Mi aporte abarcó Product Design, UX Design y UX Engineering. Las imágenes de portafolio y los ejemplos de verificación usan registros ficticios.",
    "VitaCRM was developed for VitaLink Couriers LLC. The client team contributed operational context and process criteria. My contribution covered Product Design, UX Design, and UX Engineering. Portfolio artwork and verification examples use fictional records.",
  ),
};
