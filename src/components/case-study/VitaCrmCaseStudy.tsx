import Image from "next/image";
import type { Locale } from "@/i18n/locales";
import { getRoutePath } from "@/i18n/routes";
import { vitaCrmArtwork, vitaCrmCase as c, vitaCrmDemoRepository } from "@/content/vitacrm";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHero } from "@/components/ui/PageHero";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { DecisionList } from "@/components/ui/DecisionList";
import { FactGrid } from "@/components/ui/FactGrid";
import { LimitationsPanel } from "@/components/ui/LimitationsPanel";
import { ExternalLinkGroup } from "@/components/ui/ExternalLinkGroup";
import study from "./CaseStudyTemplate.module.css";
import editorial from "./RonaldParraCaseStudyTemplate.module.css";
import styles from "./VitaCrmCaseStudy.module.css";
import type { ReactNode } from "react";

const artworkDirectory = "/images/case-studies/vitacrm";

function CaseSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className={study.section} aria-labelledby={id}>
      <div className={study.inner}>
        <h2 id={id} className={study.heading}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function CaseFigure({ art, locale }: { art: (typeof vitaCrmArtwork)[keyof typeof vitaCrmArtwork]; locale: Locale }) {
  const source = `${artworkDirectory}/${art.image}.png`;
  return (
    <figure className={editorial.evidenceCard}>
      <a
        href={source}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={locale === "es" ? `Abrir imagen: ${art.title.es}` : `Open image: ${art.title.en}`}
        className={styles.artwork}
      >
        <Image
          src={source}
          width={art.width}
          height={art.height}
          alt={art.alt[locale]}
          className={styles.image}
          sizes="(max-width: 767px) 100vw, 560px"
        />
      </a>
      <figcaption className={editorial.evidenceCaption}>
        <h3 className={editorial.evidenceTitle}>{art.title[locale]}</h3>
        <p>{art.description[locale]}</p>
      </figcaption>
    </figure>
  );
}

export function VitaCrmCaseStudy({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const { review, system, driver, accounting, responsive, demo } = vitaCrmArtwork;

  return (
    <>
      <a className="skip-link" href="#main-content">{es ? "Saltar al contenido principal" : "Skip to main content"}</a>
      <SiteHeader locale={locale} currentRouteKey="vitacrm" />
      <main id="main-content">
        <section className={study.section}>
          <div className={study.inner}>
            <Breadcrumbs
              ariaLabel={es ? "Ruta de navegación" : "Breadcrumb"}
              parentLabel={es ? "PROYECTOS" : "WORK"}
              parentHref={getRoutePath("work", locale)}
              currentLabel="VITACRM"
            />
            <StatusLabel label={c.hero.status[locale]} />
            <PageHero
              headingId="vitacrm-heading"
              eyebrow={c.hero.eyebrow[locale]}
              title={c.hero.title[locale]}
              introduction={c.hero.introduction[locale]}
            />
            <div className={study.snapshot}>
              <p className={study.snapshotLabel}>{es ? "ROL Y ALCANCE" : "ROLE AND SCOPE"}</p>
              <p className={study.role}>{c.hero.role}</p>
              <p className={study.scope}>{c.hero.scope[locale]}</p>
            </div>
          </div>
        </section>

        <CaseSection id="vitacrm-context" title={es ? "Contexto y responsabilidades" : "Context and responsibilities"}>
          <div className={study.contextCards}>
            {c.context.map((item, index) => (
              <article className={`${study.contextCard} ${index === 0 ? study.contextCardEmphasis : ""}`} key={item.title.en}>
                <h3 className={study.cardTitle}>{item.title[locale]}</h3>
                <p className={study.cardBody}>{item.body[locale]}</p>
              </article>
            ))}
          </div>
        </CaseSection>

        <section className={`${editorial.section} ${editorial.phaseSection}`} aria-labelledby="vitacrm-evolution">
          <div className={editorial.inner}>
            <p className={editorial.label}>{es ? "EVOLUCIÓN DEL PROYECTO" : "PROJECT EVOLUTION"}</p>
            <h2 id="vitacrm-evolution" className={editorial.heading}>
              {es ? "Del proceso operativo al sistema digital" : "From operational workflow to digital system"}
            </h2>
            <ol className={`${editorial.phaseGrid} ${styles.phaseGrid}`}>
              {c.phases.map((item, index) => (
                <li className={editorial.phaseCard} key={item.title.en}>
                  <span className={editorial.phaseIndex} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className={editorial.phaseTitle}>{item.title[locale]}</h3>
                  <p className={editorial.phaseBody}>{item.body[locale]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CaseSection id="vitacrm-decisions" title={es ? "Decisiones de producto" : "Product decisions"}>
          <DecisionList decisions={c.decisions.map(item => ({ title: item.title[locale], body: item.body[locale] }))} />
        </CaseSection>

        <CaseSection id="vitacrm-screens" title={es ? "Pantallas de VitaCRM" : "VitaCRM screens"}>
          <p className={study.body}>
            {es ? "Recorridos de conducción, contabilidad y revisión con datos ficticios." : "Driver, accounting, and review workflows with fictional data."}
          </p>
          <div className={editorial.evidenceGrid}>
            <CaseFigure art={review} locale={locale} />
            <CaseFigure art={driver} locale={locale} />
            <CaseFigure art={accounting} locale={locale} />
            <CaseFigure art={system} locale={locale} />
          </div>
        </CaseSection>

        <CaseSection id="vitacrm-evaluation" title={es ? "Evaluación y selección" : "Evaluation and selection"}>
          <div className={study.contextCards}>
            {c.evaluation.map(item => (
              <article className={study.contextCard} key={item.title.en}>
                <h3 className={study.cardTitle}>{item.title[locale]}</h3>
                <p className={study.cardBody}>{item.body[locale]}</p>
              </article>
            ))}
          </div>
          <FactGrid facts={[
            { value: "Angular · TypeScript", label: es ? "Interfaz web responsive" : "Responsive web interface" },
            { value: "NestJS · PostgreSQL", label: es ? "Servicios y registros del piloto" : "Pilot services and records" },
            { value: "Node.js · SQLite", label: es ? "Entorno de la demo pública" : "Public demo environment" },
          ]} />
        </CaseSection>

        <CaseSection id="vitacrm-verification" title={es ? "Evidencia técnica verificable" : "Verifiable technical evidence"}>
          <div className={editorial.evidenceGrid}>
            <CaseFigure art={responsive} locale={locale} />
            <CaseFigure art={demo} locale={locale} />
          </div>
          <ul className={styles.verification}>
            {c.verification.map((item) => (
              <li className={editorial.phaseCard} key={item.title.en}>
                <h3 className={editorial.phaseTitle}>{item.title[locale]}</h3>
                <p className={editorial.phaseBody}>{item.body[locale]}</p>
              </li>
            ))}
          </ul>
          <aside className={editorial.attribution} aria-labelledby="vitacrm-credit">
            <h3 id="vitacrm-credit" className={editorial.attributionTitle}>{es ? "Atribución y procedencia" : "Attribution and provenance"}</h3>
            <p className={editorial.attributionBody}>{c.attribution[locale]}</p>
          </aside>
        </CaseSection>

        <section className={study.section} aria-labelledby="vitacrm-summary">
          <div className={study.inner}>
            <div className={study.outcome}>
              <p className={study.sectionLabelInverse}>{es ? "ESTADO ACTUAL" : "CURRENT SCOPE"}</p>
              <h2 id="vitacrm-summary" className={study.outcomeTitle}>{es ? "Resumen del trabajo" : "Project summary"}</h2>
              <p className={study.outcomeBody}>{c.summary[locale]}</p>
            </div>
            <LimitationsPanel title={es ? "Alcance del piloto y continuidad" : "Pilot scope and continued work"} body={c.limits[locale]} />
            <ExternalLinkGroup
              title={es ? "Explorar VitaCRM" : "Explore VitaCRM"}
              body={es ? "Abre el simulador o consulta el README y el código de la demo reducida." : "Open the simulator or see the README and source for the reduced demo."}
              actions={[
                { label: es ? "Abrir simulador" : "Open simulator", href: "https://app.vitalinkcouriers.com/", variant: "primary", external: true },
                { label: es ? "Ver README y código" : "View README and code", href: vitaCrmDemoRepository, variant: "secondary", external: true },
                { label: es ? "Ver caso VitaLink" : "View the VitaLink case", href: getRoutePath("vitalink", locale), variant: "secondary", external: false },
              ]}
            />
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
