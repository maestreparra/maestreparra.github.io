import Image from "next/image";
import type { Locale } from "@/i18n/locales";
import { getRoutePath } from "@/i18n/routes";
import { vitaCrmArtwork, vitaCrmDemoRepository, vitaCrmHero } from "@/content/vitacrm";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { ExternalLinkGroup } from "@/components/ui/ExternalLinkGroup";
import styles from "./VitaCrmCaseStudy.module.css";

const artworkDirectory = "/images/case-studies/vitacrm";

export function VitaCrmCaseStudy({ locale }: { locale: Locale }) {
  const es = locale === "es";

  return (
    <>
      <a className="skip-link" href="#main-content">{es ? "Saltar al contenido principal" : "Skip to main content"}</a>
      <SiteHeader locale={locale} currentRouteKey="vitacrm" />
      <main id="main-content" className={styles.main}>
        <Breadcrumbs
          ariaLabel={es ? "Ruta de navegación" : "Breadcrumb"}
          parentLabel={es ? "PROYECTOS" : "WORK"}
          parentHref={getRoutePath("work", locale)}
          currentLabel="VITACRM"
        />
        <div className={styles.hero}>
          <div className={styles.intro}>
            <PageHero
              headingId="vitacrm-heading"
              eyebrow={es ? "CASO DE ESTUDIO · LOGÍSTICA" : "CASE STUDY · LOGISTICS"}
              title={es ? "VitaCRM: un servicio, un registro compartido." : "VitaCRM: one service, one shared record."}
              introduction={es
                ? "Una aplicación web para VitaLink Couriers LLC que conecta a conducción, contabilidad y propiedad en el seguimiento de rutas, entregas, cobros y gastos."
                : "A web application for VitaLink Couriers LLC that brings drivers, accounting staff, and owners together to track routes, deliveries, collections, and expenses."}
            />
            <p className={styles.role}>Giomar Maestre · Product Design, UX Design & UX Engineering</p>
          </div>
          <Image
            src={`${artworkDirectory}/${vitaCrmHero.image}.png`}
            width={vitaCrmHero.width}
            height={vitaCrmHero.height}
            alt={vitaCrmHero.alt[locale]}
            className={styles.image}
            priority
          />
        </div>

        <section aria-labelledby="vitacrm-evidence-heading" className={styles.section}>
          <h2 id="vitacrm-evidence-heading">
            {es ? "Decisiones de diseño, en pantalla" : "Design decisions, on screen"}
          </h2>
          <p>{es
            ? "Diseñé los recorridos por rol, el sistema de interfaz y la navegación responsive en Figma, y llevé esas decisiones a Angular. Las láminas usan datos ficticios."
            : "I designed the role journeys, interface system, and responsive navigation in Figma, then brought those decisions into Angular. The artwork uses fictional data."}</p>
          <div className={styles.gallery}>
            {vitaCrmArtwork.map((art) => {
              const source = `${artworkDirectory}/${art.image}.png`;
              return (
                <figure className={styles.figure} key={art.image}>
                  <a
                    href={source}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={es ? `Abrir lámina de VitaCRM: ${art.title.es}` : `Open VitaCRM artwork: ${art.title.en}`}
                    className={styles.artwork}
                  >
                    <Image
                      src={source}
                      width={art.width}
                      height={art.height}
                      alt={art.title[locale]}
                      className={styles.image}
                      sizes="(max-width: 767px) 100vw, 570px"
                    />
                  </a>
                  <figcaption>
                    <h3>{art.title[locale]}</h3>
                    <p>{art.description[locale]}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="vitacrm-implementation-heading" className={styles.section}>
          <h2 id="vitacrm-implementation-heading">{es ? "Del prototipo a la aplicación" : "From prototype to application"}</h2>
          <p>{es
            ? "La aplicación operativa usa Angular y TypeScript en el frontend y NestJS y PostgreSQL para los registros. El simulador alojado permite explorar recorridos de prueba. La demo pública en GitHub se ejecuta localmente con SQLite y registros ficticios, y recrea una parte de los flujos."
            : "The operational application uses Angular and TypeScript on the frontend and NestJS and PostgreSQL for its records. The hosted simulator provides sample journeys. The public GitHub demo runs locally with SQLite and fictional records and recreates a subset of the workflows."}</p>
          <ExternalLinkGroup
            title={es ? "Explorar VitaCRM" : "Explore VitaCRM"}
            body={es ? "Prueba los recorridos de ejemplo o consulta cómo ejecutar la demo." : "Try the sample journeys or see how to run the demo."}
            actions={[
              { label: es ? "Abrir simulador" : "Open simulator", href: "https://app.vitalinkcouriers.com/", variant: "primary", external: true },
              { label: es ? "Ver demo y código" : "View demo and code", href: vitaCrmDemoRepository, variant: "secondary", external: true },
              { label: es ? "Ver caso VitaLink" : "View the VitaLink case", href: getRoutePath("vitalink", locale), variant: "secondary", external: false },
            ]}
          />
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
