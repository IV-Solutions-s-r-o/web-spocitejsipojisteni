import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Logo, SymbolMark } from "./Brand";
import { Arrow } from "./Calculator";
import { partners, type Partner } from "../data/partners";
import {
  GOOGLE_PROFILE_URL,
  placeholderReviews,
  reviews,
  reviewSummary,
  SHOW_REVIEW_PLACEHOLDERS,
  type Review,
} from "../data/reviews";
import { SITE } from "../config/site";
import { attachHoverPlayback, gradientVideoSources } from "../lib/hoverVideo";

export function scrollToId(id: string, focusSelector?: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  const target = focusSelector ? el.querySelector<HTMLElement>(focusSelector) : el;
  window.setTimeout(() => target?.focus({ preventScroll: true }), 450);
  history.replaceState(null, "", `#${id}`);
}

/* ------------------------------------------------------------------------ */
/* Header                                                                   */
/* ------------------------------------------------------------------------ */

const NAV = [
  { href: "#kalkulacka", label: "Dotazník" },
  { href: "#jak-to-funguje", label: "Jak to funguje" },
  { href: "#recenze", label: "Recenze" },
];

/**
 * Header leží průhledně nad gradientovým hero (bílé logo a ovládání).
 * Jakmile hero odroluje pod header, header se invertuje: bílá plocha,
 * černé logo a černé ovládání. Na stránkách bez hero je rovnou invertovaný.
 */
export function Header({ overlay }: { overlay: boolean }) {
  const [solid, setSolid] = useState(!overlay);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!overlay) {
      setSolid(true);
      return;
    }
    const update = () => {
      const hero = document.querySelector<HTMLElement>(".hero");
      const headerH = document.querySelector<HTMLElement>(".header")?.offsetHeight ?? 72;
      setSolid(!hero || hero.getBoundingClientRect().bottom <= headerH);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [overlay]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const inverted = solid || open;

  return (
    <header className={`header${inverted ? " is-solid" : " is-overlay"}${open ? " is-open" : ""}`}>
      <div className="header__bar">
      <div className="iv-container header__inner">
        <a className="header__brand" href="#top" aria-label="Spočítej si pojištění – Imperial Vision, na začátek stránky">
          <Logo variant="white" height={64} className="logo--on-dark" />
          <Logo variant="gradient" height={64} className="logo--on-light" decorative />
        </a>
        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? "Zavřít menu" : "Otevřít menu"}</span>
          <span className="header__burger" aria-hidden="true" />
        </button>
        <nav id="main-nav" className="header__nav" aria-label="Hlavní navigace">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn--line btn--sm" href="#kontakt" onClick={() => setOpen(false)}>
            Konzultace
          </a>
        </nav>
      </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------------ */
/* Hero                                                                     */
/* ------------------------------------------------------------------------ */

/* ------------------------------------------------------------------------ */
/* Úvodní gradientové video v hero                                          */
/* ------------------------------------------------------------------------ */

/** Délka úvodu (video přes celou obrazovku), pak se zmenší do bloku. */
const INTRO_MS = 700;
/** Pojistka: když se video nerozběhne (úsporný režim, chyba), obsah se ukáže i tak. */
const INTRO_FAILSAFE_MS = 6000;

/**
 * Gradientové video v hero (GRADIENT_loop_10s.mp4, 10 s, smyčka).
 *  1. Po načtení hraje přes celou obrazovku (0,7 s).
 *  2. Pak se `intro-playing` na <html> vymění za `intro-done`: video se plynule
 *     zmenší do zaobleného bloku, současně naběhne obsah hero i navigace a video
 *     se zastaví.
 *  3. Dál se přehrává jen při najetí myší na hero (hover), po odjetí se zastaví.
 * Jakákoli interakce (scroll, klávesa, dotyk) úvod okamžitě ukončí.
 */
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  // 1920 px pro desktop, 1280 px pro mobil/tablet; MP4 (H.264) + WebM (VP9)
  const [sources] = useState(gradientVideoSources);

  useEffect(() => {
    const video = ref.current;
    const root = document.documentElement;
    const hero = video?.closest<HTMLElement>(".hero");
    if (!video || !hero) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let done = false;
    // přehrávání na hover – až po skončení úvodu; 12 px ≈ odsazení bloku (--hero-inset)
    const hover = attachHoverPlayback(video, video.parentElement as HTMLElement, { margin: 12, enabled: () => done });
    const removeHover = hover.dispose;

    const finish = () => {
      if (done) return;
      done = true;
      root.classList.remove("intro-playing");
      root.classList.add("intro-done");
      if (!hover.isHovering()) video.pause();
    };

    if (reduced) {
      root.classList.remove("intro-playing");
      root.classList.add("intro-done");
      done = true;
      video.pause();
      return removeHover;
    }

    root.classList.add("intro-playing");
    const skip = () => finish();
    video.querySelector("source:last-of-type")?.addEventListener("error", finish);
    window.addEventListener("wheel", skip, { passive: true, once: true });
    window.addEventListener("touchstart", skip, { passive: true, once: true });
    window.addEventListener("keydown", skip, { once: true });
    let introTimer = 0;
    const startIntro = () => { introTimer = window.setTimeout(finish, INTRO_MS); };
    video.addEventListener("playing", startIntro, { once: true });
    const failsafe = window.setTimeout(finish, INTRO_FAILSAFE_MS);
    video.play().catch(finish);

    return () => {
      window.clearTimeout(failsafe);
      window.clearTimeout(introTimer);
      video.removeEventListener("playing", startIntro);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
      window.removeEventListener("keydown", skip);
      removeHover();
      root.classList.remove("intro-playing");
    };
  }, []);

  return (
    <div className="hero__media" aria-hidden="true">
      <video
        ref={ref}
        className="hero__video"
        poster="/assets/video/hero-first.webp"
        muted
        loop
        playsInline
        preload="auto"
        tabIndex={-1}
        disablePictureInPicture
      >
        <source src={sources.mp4} type="video/mp4" />
        <source src={sources.webm} type="video/webm" />
      </video>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroVideo />
      <div className="iv-container hero__inner">
        <h1 id="hero-title" className="hero__title" aria-label="Spočítej si pojištění.">
          {["Spočítej", "si", "pojištění."].map((w, i) => (
            <span
              key={w}
              className={`hero__word${i === 2 ? " hero__word--accent" : ""}`}
              aria-hidden="true"
              style={{ "--i": i } as CSSProperties}
            >
              {w}
            </span>
          ))}
        </h1>
        <p className="hero__lead hero__intro" style={{ "--i": 3 } as CSSProperties}>
          Chraňte to, na čem vám záleží. Životní pojištění, které <strong>dává smysl</strong> –
          zajistěte finanční jistotu sobě i své rodině.
        </p>
        <div className="hero__actions hero__intro" style={{ "--i": 4 } as CSSProperties}>
          <a className="btn btn--line" href="https://spocitejsipojisteni.cz/pojisteni">
            Zjistit cenu pojištění
            <Arrow />
          </a>
          <a className="btn btn--line btn--tint" href="#jak-to-funguje">Jak to funguje</a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* Partnerská loga – nekonečný slider                                       */
/* ------------------------------------------------------------------------ */

export function PartnerMarquee() {
  const items = partners;
  return (
    <section className="partners" aria-label="Partneři">
      {/* posun se zastaví při najetí myší / fokusu; při prefers-reduced-motion je statický */}
      <div className="marquee" style={{ "--marquee-duration": `${Math.max(40, items.length * 3.2)}s` } as CSSProperties}>
        <ul className="marquee__track" aria-label="Partneři">
          {items.map((p, i) => <PartnerLogo key={`a${i}`} partner={p} />)}
        </ul>
        {/* duplikát pro plynulou smyčku – skrytý pro čtečky */}
        <ul className="marquee__track" aria-hidden="true">
          {items.map((p, i) => <PartnerLogo key={`b${i}`} partner={p} />)}
        </ul>
      </div>
    </section>
  );
}

/** Loga partnerů zmenšená o 15 % oproti opticky vyrovnaným rozměrům v partners.ts. */
const LOGO_SCALE = 0.85;

function PartnerLogo({ partner }: { partner: Partner }) {
  return (
    <li className="marquee__item">
      {partner.logo ? (
        <img
          src={partner.logo}
          alt={partner.name}
          width={Math.round((partner.width ?? 100) * LOGO_SCALE)}
          height={Math.round((partner.height ?? 40) * LOGO_SCALE)}
          decoding="async"
        />
      ) : (
        <span className="logo-placeholder" title="Dočasný placeholder – logo partnera bude doplněno">
          <span className="logo-placeholder__mark" aria-hidden="true" />
          {partner.name}
        </span>
      )}
    </li>
  );
}

/* ------------------------------------------------------------------------ */
/* Vysvětlení refinancování                                                 */
/* ------------------------------------------------------------------------ */

const STEPS = [
  { n: "01", title: "Vyplňte základní informace", text: "Koho chcete pojistit, věk, zaměstnání, rodinnou situaci a požadovaný rozsah ochrany." },
  { n: "02", title: "Porovnejte nabídky pojišťoven", text: "Přehled variant, cen i rozsahu ochrany pro případ nemoci, úrazu, invalidity a dalších situací." },
  { n: "03", title: "Zanechte nám kontakt", text: "Náš specialista s vámi projde možnosti, pomůže vybrat vhodné řešení a poradí se sjednáním." },
];

export function Explainer() {
  return (
    <section id="jak-to-funguje" className="explainer" aria-labelledby="explainer-title">
      <div className="explainer__watermark-wrap" aria-hidden="true">
        <SymbolMark variant="white" className="explainer__watermark" />
      </div>
      <div className="iv-container">
        <div className="section-head explainer__head" data-reveal>
          <h2 id="explainer-title" className="h2">Potřebujete <span className="accent">životní pojištění?</span></h2>
          <p className="section-head__lead">
            Vyberte si životní pojištění, které <strong>odpovídá vašim potřebám</strong> i životní situaci.
          </p>
          <p className="section-head__lead">
            Porovnejte nabídky pojišťoven na jednom místě a zjistěte, kde získáte <strong>nejlepší poměr ceny,
            rozsahu ochrany a jistoty</strong> pro vás i vaše blízké.
          </p>
        </div>
      </div>
      <ol className="iv-container steps">
        {STEPS.map((s, i) => (
          <li key={s.n} className="steps__item parallax--desktop" data-reveal data-reveal-delay={String(i)} data-parallax={String(0.03 + i * 0.05)}>
            <span className="steps__n" aria-hidden="true">{s.n}</span>
            <h3 className="steps__title">{s.title}</h3>
            <p className="steps__text">{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="iv-container explainer__bridge" data-reveal>
        <a
          className="btn btn--primary"
          href="#kalkulacka"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("kalkulacka", "input");
          }}
        >
          Zjistit cenu pojištění
          <Arrow />
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* Recenze                                                                  */
/* ------------------------------------------------------------------------ */


export function Reviews() {
  const usingPlaceholders = reviews.length === 0 && SHOW_REVIEW_PLACEHOLDERS;
  /** Na webu se zobrazuje 8 recenzí (na počítači 4 + 4); ostatní jsou dostupné přes odkaz na Google. */
  const VISIBLE_REVIEWS = 8;
  const list = (reviews.length > 0 ? reviews : usingPlaceholders ? placeholderReviews : []).slice(0, VISIBLE_REVIEWS);

  return (
    <section id="recenze" className="reviews" aria-labelledby="reviews-title">
      <div className="iv-container">
        <div className="reviews__head" data-reveal>
          <div>
            <h2 id="reviews-title" className="h2">Spokojení klienti jsou naší <span className="accent">nejlepší vizitkou.</span></h2>
          </div>
          {reviewSummary && (
            <p className="reviews__summary">
              <span className="reviews__avg">
                {reviewSummary.average.toLocaleString("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
              </span>
              <span>
                <Stars rating={reviewSummary.average} />
                <span className="reviews__count">{reviewSummary.count} recenzí na Google</span>
              </span>
            </p>
          )}
        </div>

        {usingPlaceholders && (
          <p className="placeholder-note" role="note">
            Testovací ukázka rozložení – skutečné recenze z Google budou doplněny. Níže nejsou zobrazeny žádné reálné
            recenze.
          </p>
        )}

        {list.length > 0 ? (
          <ul className="reviews__list">
            {list.map((r, i) => <ReviewCard key={i} index={i} review={r} />)}
          </ul>
        ) : (
          <p className="reviews__empty">Recenze budou brzy doplněny.</p>
        )}

        {(SITE.integrations.googleReviewsUrl ?? GOOGLE_PROFILE_URL) && (
          <a className="link" href={SITE.integrations.googleReviewsUrl ?? GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer">
            Všechny recenze na Google <span className="sr-only">(otevře se v novém okně)</span>
          </a>
        )}
      </div>
    </section>
  );
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const textId = `review-text-${index}`;
  /* „Zobrazit celou recenzi“ jen tehdy, když se text opravdu nevejde do 5 řádků */
  const textRef = useRef<HTMLParagraphElement>(null);
  const [long, setLong] = useState(review.text.length > 170 || review.text.split("\n").length > 3);
  useEffect(() => {
    const p = textRef.current;
    if (!p || expanded) return;
    const measure = () => setLong(p.scrollHeight > p.clientHeight + 2);
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(p);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro?.disconnect();
  }, [expanded]);
  return (
    <li className={`review${review.placeholder ? " review--placeholder" : ""}`} data-reveal data-reveal-delay={String(Math.min(index % 4, 3))}>
      <figure>
        <figcaption className="review__top">
          <span className="review__author">
            {review.author} <GoogleWord />
          </span>
          {review.rating !== null ? (
            <Stars rating={review.rating} />
          ) : (
            <span className="review__norating">Hodnocení doplní integrace</span>
          )}
        </figcaption>
        <blockquote className="review__text">
          <p ref={textRef} id={textId} className={`${long ? "is-clamped" : ""}${expanded ? " is-expanded" : ""}`}>{review.text}</p>
        </blockquote>
        {/* u krátkých recenzí tlačítko jen drží místo, aby měly všechny karty stejnou výšku */}
        <button
          type="button"
          className="link-btn review__more"
          aria-expanded={long ? expanded : undefined}
          aria-controls={long ? textId : undefined}
          hidden={!long}
          tabIndex={long ? undefined : -1}
          onClick={() => setExpanded((x) => !x)}
        >
          {expanded ? "Zobrazit méně" : "Zobrazit celou recenzi"}
        </button>
        {review.placeholder && <span className="badge">Testovací data</span>}
      </figure>
    </li>
  );
}

/** Barevné logo „Google“ (stejně jako na spocitejsiuver.cz/uspora). */
function GoogleWord() {
  return (
    <span className="gword" aria-label="Google">
      <i>G</i><i>o</i><i>o</i><i>g</i><i>l</i><i>e</i>
    </span>
  );
}

function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span className="stars" role="img" aria-label={`Hodnocení ${rating.toLocaleString("cs-CZ")} z 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className={i <= full ? "is-on" : ""}>
          <path d="M8 1.2l2.1 4.4 4.7.6-3.4 3.3.8 4.7L8 12l-4.2 2.2.8-4.7L1.2 6.2l4.7-.6z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}
