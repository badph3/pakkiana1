"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styles from "./LetterPortfolio.module.css";

type Work = {
  title: string;
  year: string;
  medium: string;
  text: string;
  image: string;
};

type EventItem = {
  date: string;
  place: string;
  title: string;
  note: string;
};

const ARTIST_COPY = "Alice Minervini";
const KICKER_COPY = "Lettera visiva digitale";
const TAGLINE_COPY =
  "Scorrere un pensiero, non navigare un sito.";
const QUOTE_COPY =
  "When can talking about our feelings become a political act? When it is part of a practice of consciousness raising that makes visible the impersonal and institutional structures that ideology normatively obscures from us.";
const QUOTE_AUTHOR = "— Mark Fisher";
const IMAGE_BASE_PATH =
  process.env.NODE_ENV === "production" ? "/pakkiana" : "";
const PLACEHOLDER_IMAGES = [
  `${IMAGE_BASE_PATH}/placeholders/pak1.jpeg`,
  `${IMAGE_BASE_PATH}/placeholders/pak2.jpeg`,
  `${IMAGE_BASE_PATH}/placeholders/pak3.jpeg`,
] as const;

const selectedWorks: Work[] = [
  {
    title: "Comizi d'Emigrazione",
    year: "2026",
    medium: "testo, corpo, assemblea",
    text: "Una pratica di parola condivisa dove l'intimità diventa spazio pubblico e posizione politica.",
    image: PLACEHOLDER_IMAGES[0],
  },
  {
    title: "Two Hours Ago I Fell in Love",
    year: "2025",
    medium: "video, voce, frammenti",
    text: "Un tempo affettivo scomposto in micro-scene: gesto, attesa, dichiarazione, tremore.",
    image: PLACEHOLDER_IMAGES[1],
  },
  {
    title: "Stitch of Intimacy",
    year: "2025",
    medium: "tessuto, memoria, prossimità",
    text: "Cucire il personale con il collettivo, senza cancellare la fragilità del margine.",
    image: PLACEHOLDER_IMAGES[2],
  },
];

const fullPortfolio: Work[] = [
  ...selectedWorks,
  {
    title: "Comizi d'Emigrazione · Studio",
    year: "2024",
    medium: "ricerca testuale",
    text: "Bozze, appunti e prove vocali in cui la lingua cerca una forma di appartenenza critica.",
    image: PLACEHOLDER_IMAGES[0],
  },
  {
    title: "Two Hours Ago I Fell in Love · Notes",
    year: "2024",
    medium: "diario performativo",
    text: "Una partitura sentimentale dove il desiderio si muove tra confessione e costruzione politica.",
    image: PLACEHOLDER_IMAGES[1],
  },
  {
    title: "Stitch of Intimacy · Archive",
    year: "2023",
    medium: "archivio visivo",
    text: "Tre immagini ricorrenti come lessico minimo: ripetizione, differenza, persistenza.",
    image: PLACEHOLDER_IMAGES[2],
  },
];

const events: EventItem[] = [
  {
    date: "Aprile 2026",
    place: "Milano",
    title: "Comizi d'Emigrazione · Public Reading",
    note: "Lettura performativa e conversazione aperta.",
  },
  {
    date: "Giugno 2026",
    place: "Torino",
    title: "Two Hours Ago I Fell in Love · Screening",
    note: "Proiezione in dialogo con pratiche transfemministe.",
  },
  {
    date: "Settembre 2026",
    place: "Roma",
    title: "Stitch of Intimacy · Collaboration",
    note: "Nuova collaborazione site-specific.",
  },
];

function FadeInSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <section className={className}>{children}</section>;
  }

  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}

export function LetterPortfolio() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroShift = useTransform(scrollYProgress, [0, 0.22], [0, reduce ? 0 : -42]);

  return (
    <main className={styles.page}>
      <div className={styles.progressLine}>
        <motion.span
          style={{ scaleY: scrollYProgress }}
          className={styles.progressFill}
        />
      </div>

      <FadeInSection className={styles.hero}>
        <p className={styles.kicker}>{KICKER_COPY}</p>
        <h1>{ARTIST_COPY}</h1>
        <p className={styles.tagline}>{TAGLINE_COPY}</p>

        <motion.div className={styles.heroImages} style={{ y: heroShift }}>
          {selectedWorks.map((work, index) => (
            <figure key={`${work.title}-${index}`} className={styles.heroFigure}>
              <Image
                src={work.image}
                alt={work.title}
                width={760}
                height={520}
                priority
              />
            </figure>
          ))}
        </motion.div>
      </FadeInSection>

      <FadeInSection className={styles.bio}>
        <p className={styles.aboutLabel}>About</p>
        <p>
          Una ricerca artistica che attraversa intimità, linguaggio e politica,
          con un ritmo lento, editoriale, dichiaratamente autoriale.
        </p>
        <blockquote className={styles.quote}>
          <p>{QUOTE_COPY}</p>
          <cite>{QUOTE_AUTHOR}</cite>
        </blockquote>
      </FadeInSection>

      <div className={styles.pause}>una pausa, poi la voce ritorna</div>

      <FadeInSection className={styles.selected}>
        <header>
          <p className={styles.eyebrow}>Opere selezionate</p>
          <h2>Tre lavori, un unico respiro narrativo</h2>
        </header>

        <div className={styles.workStack}>
          {selectedWorks.map((work, index) => (
            <motion.article
              key={`${work.title}-${work.image}-${index}`}
              className={styles.workCard}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={reduce ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: index * 0.07 }}
            >
              <details>
                <summary>
                  <span>{work.title}</span>
                  <span>
                    {work.year} · {work.medium}
                  </span>
                </summary>
                <div className={styles.workDetail}>
                  <Image
                    src={work.image}
                    alt={`Dettaglio ${work.title}`}
                    width={960}
                    height={620}
                  />
                  <p>{work.text}</p>
                </div>
              </details>
            </motion.article>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className={styles.exploration}>
        <header>
          <p className={styles.eyebrow}>Esplorazione</p>
          <h2>Portfolio completo</h2>
        </header>

        <div className={styles.timeline}>
          {fullPortfolio.map((work) => (
            <article key={`${work.title}-${work.year}`} className={styles.timelineItem}>
              <div className={styles.timelineMeta}>
                <span>{work.year}</span>
                <span>{work.medium}</span>
              </div>
              <div className={styles.timelineBody}>
                <h3>{work.title}</h3>
                <p>{work.text}</p>
              </div>
            </article>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className={styles.events}>
        <header>
          <p className={styles.eyebrow}>Eventi / Mostre / Collaborazioni</p>
          <h2>Agenda in divenire</h2>
        </header>

        <ul>
          {events.map((event) => (
            <li key={`${event.date}-${event.title}`}>
              <p className={styles.eventTitle}>{event.title}</p>
              <p>
                <strong>{event.date}</strong> · {event.place}
              </p>
              <p>{event.note}</p>
            </li>
          ))}
        </ul>
      </FadeInSection>

      <FadeInSection className={styles.contact}>
        <p className={styles.eyebrow}>Contatti</p>
        <h2>Write me a love letter at aliceminiervini@yahoo.com</h2>
        <a href="mailto:aliceminiervini@yahoo.com">aliceminiervini@yahoo.com</a>
        <div className={styles.socials}>
          <a href="https://www.instagram.com/p.akkiana/" target="_blank" rel="noreferrer">
            @p.akrivana
          </a>
          <a
            href="https://flash---art.it/contributor/alice-minervini/"
            target="_blank"
            rel="noreferrer"
          >
            Flash Art
          </a>
          <a href="https://castroprojects.it/alice-minervini/" target="_blank" rel="noreferrer">
            Castro Projects
          </a>
          <a
            href="https://www.cosmopolitan.com/it/lifecoach/news-attualita/a69517623/essere-pacchiane-e-un-atto-politico-transfemminista-intervista-alice-minervini/"
            target="_blank"
            rel="noreferrer"
          >
            Cosmopolitan
          </a>
        </div>
      </FadeInSection>
    </main>
  );
}
