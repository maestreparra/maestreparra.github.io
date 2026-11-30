import Image from "next/image";
import type { Locale } from "@/i18n/locales";
import styles from "./CaseStudyTemplate.module.css";

const assetPath = "/images/case-studies/vitalink";
const colors = [
  { hex: "#0A2F44", es: "Azul marino", en: "Navy" },
  { hex: "#D42E2E", es: "Rojo", en: "Red" },
  { hex: "#D4A5E8", es: "Lavanda", en: "Lavender" },
] as const;

export function VitalinkVisualEvidence({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const screens = [
    {
      title: "VitaLink Courier",
      image: "courier-home.webp",
      width: 1280,
      height: 800,
      alt: es ? "Inicio de Courier con titular de mensajería médica y botón de cotización." : "Courier homepage with a medical delivery headline and quote button.",
      caption: es ? "La portada presenta la mensajería médica urgente y da acceso directo a cotización y despacho." : "The homepage introduces expedited medical delivery and gives visitors direct access to quotes and dispatch.",
    },
    {
      title: "VitaLink Express",
      image: "express-home.webp",
      width: 1280,
      height: 800,
      alt: es ? "Inicio de Express con una furgoneta de reparto y accesos a cotización y contacto." : "Express homepage with a delivery van and quote and contact options.",
      caption: es ? "Express distingue la oferta de entrega general desde la portada y organiza los servicios por sector." : "Express introduces its general delivery offering on the homepage and organizes services by industry.",
    },
    {
      title: es ? "Solicitud de cotización" : "Quote request",
      image: "express-quote.webp",
      width: 1280,
      height: 1061,
      wide: true,
      alt: es ? "Formulario completo de cotización de Express, con campos vacíos y un bloque de contacto directo a la derecha." : "Full Express quote form with blank fields and the Direct Contact panel on the right.",
      caption: es ? "La página reúne el formulario completo y el contacto directo con Ronald para quien prefiere conversar primero." : "The page pairs the full intake form with a way to reach Ronald directly for visitors who prefer to talk first.",
    },
    {
      title: "Ask VitaLink",
      image: "courier-chat.webp",
      width: 620,
      height: 540,
      alt: es ? "Chat de VitaLink abierto con un aviso de privacidad, tres preguntas sugeridas y el campo para escribir." : "Open VitaLink chat with a privacy notice, three suggested questions, and a message field.",
      caption: es ? "El saludo del asistente sugiere preguntas sobre servicios, cobertura y cotizaciones, y pide evitar datos sensibles." : "The assistant opens with suggested questions about services, coverage, and quotes, plus a reminder to keep sensitive details out of the chat.",
    },
    {
      title: es ? "Selector de idioma" : "Language switcher",
      image: "courier-language.webp",
      width: 620,
      height: 540,
      alt: es ? "Menú de idioma abierto desde el icono de globo, con opciones de inglés y español." : "Language menu opened from the globe icon, with English and Spanish options.",
      caption: es ? "El selector de la cabecera permite pasar de inglés a español desde la propia página." : "The header switcher lets visitors choose English or Spanish from the page they are reading.",
    },
  ];

  return (
    <section className={styles.section} aria-labelledby="vitalink-visual-heading">
      <div className={styles.inner}>
        <h2 id="vitalink-visual-heading" className={styles.heading}>
          {es ? "De la identidad a las pantallas" : "From identity to interface"}
        </h2>
        <div className={styles.vitalinkBrand}>
          <Image
            src={`${assetPath}/logo-primary.webp`}
            width={793}
            height={613}
            alt={es ? "Logotipo principal de VitaLink Courier con una V dentro de un círculo." : "Primary VitaLink Courier logo with a V inside a circle."}
            className={styles.vitalinkImage}
          />
          <div className={styles.vitalinkBrandCopy}>
            <h3 className={styles.cardTitle}>{es ? "Identidad y sistema visual" : "Identity and visual system"}</h3>
            <p className={styles.body}>
              {es
                ? "El Brand Book documenta el logotipo y la paleta. El Design System traduce esa identidad a una jerarquía de titulares en Montserrat Bold y texto en Inter, con patrones para navegación, botones y campos de formulario."
                : "The Brand Book documents the logo and palette. The Design System carries that identity into Montserrat Bold headings, Inter body text, and patterns for navigation, buttons, and form fields."}
            </p>
            <ul className={styles.vitalinkPalette} aria-label={es ? "Paleta de marca" : "Brand palette"}>
              {colors.map((color) => (
                <li key={color.hex}>
                  <span style={{ backgroundColor: color.hex }} aria-hidden="true" />
                  {color[locale]} <code>{color.hex}</code>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <h3 className={styles.cardTitle}>{es ? "Los dos sitios públicos" : "The two public websites"}</h3>
        <div className={styles.vitalinkScreens}>
          {screens.map((screen) => (
            <figure key={screen.image} className={screen.wide ? styles.vitalinkScreenWide : styles.vitalinkScreen}>
              <Image
                src={`${assetPath}/${screen.image}`}
                width={screen.width}
                height={screen.height}
                alt={screen.alt}
                className={styles.vitalinkImage}
              />
              <figcaption>
                <strong>{screen.title}</strong>
                <p>{screen.caption}</p>
                <a className={styles.vitalinkImageLink} href={`${assetPath}/${screen.image}`}>
                  {es ? `Ampliar captura: ${screen.title}` : `Enlarge screenshot: ${screen.title}`}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className={styles.body}>
          {es ? "Capturas de los sitios públicos en inglés, noviembre de 2026." : "English-language captures of the public websites, November 2026."}
        </p>
      </div>
    </section>
  );
}
