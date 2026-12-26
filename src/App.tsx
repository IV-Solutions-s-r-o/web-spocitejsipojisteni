import { useCallback, useEffect, useState } from "react";
import type { CalculationSummary } from "./components/Calculator";
import { SITE } from "./config/site";
import { Explainer, Header, Hero, PartnerMarquee, Reviews } from "./components/Sections";
import { FinalCta, Footer, LegalPage } from "./components/Closing";
import { CookieConsent } from "./components/CookieConsent";
import { initMotion } from "./lib/motion";

/** Jednoduché hash routování pro právní stránky (#/slug). Bez další závislosti. */
function useLegalRoute(): string | null {
  const read = () => (window.location.hash.startsWith("#/") ? window.location.hash.slice(2) : null);
  const [slug, setSlug] = useState<string | null>(read);
  useEffect(() => {
    const onHash = () => {
      const next = read();
      setSlug(next);
      if (next) window.scrollTo(0, 0);
      else if (window.location.hash.length > 1) {
        // návrat z právní stránky na kotvu (např. #kalkulacka) – po vykreslení dorolovat
        const id = window.location.hash.slice(1);
        window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 0);
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return slug;
}

export function App() {
  const legal = useLegalRoute();
  const [summary, setSummary] = useState<CalculationSummary | null>(null);
  const onSummaryChange = useCallback((s: CalculationSummary | null) => setSummary(s), []);

  useEffect(() => initMotion(), []);

  useEffect(() => {
    document.title = legal ? `${legalTitle(legal)} | Imperial Vision` : "Spočítej si pojištění | Imperial Vision";
    if (legal) document.getElementById("main")?.focus();
  }, [legal]);

  return (
    <>
      {!legal && <a className="skip-link" href="#kalkulacka">Přeskočit na dotazník</a>}
      <Header overlay={!legal} />
      {legal ? (
        <LegalPage slug={legal} />
      ) : (
        <main id="main">
          <Hero />
          <PartnerMarquee />
          <Explainer />
          <CalcSection onSummaryChange={onSummaryChange} />
          <Reviews />
          <FinalCta summary={summary} />
        </main>
      )}
      <Footer />
      <CookieConsent />
    </>
  );
}

export function legalTitle(slug: string) {
  return (
    { "ochrana-osobnich-udaju": "Ochrana osobních údajů", cookies: "Zásady používání cookies", "pravni-informace": "Právní informace" }[
      slug
    ] ?? "Stránka nenalezena"
  );
}

/** Sekce s dotazníkem (GHL) – sdílená webem i verzí pro GoHighLevel. Id „kalkulacka“ zůstává kvůli kotvám. */
export function CalcSection(_: { onSummaryChange: (s: CalculationSummary | null) => void }) {
  const url = SITE.integrations.surveyUrl;
  useEffect(() => {
    if (!url || document.querySelector('script[data-iv-form-embed]')) return;
    const s = document.createElement("script");
    s.src = "https://link.apisystem.tech/js/form_embed.js";
    s.async = true;
    s.dataset.ivFormEmbed = "1";
    document.body.appendChild(s);
  }, [url]);
  const id = url ? url.split("/").pop() : undefined;
  return (
    <section id="kalkulacka" className="calc-section survey-section" aria-labelledby="calc-title" tabIndex={-1}>
      <div className="iv-container">
        <div className="section-head" data-reveal>
          <h2 id="calc-title" className="h2">Najděte si životní pojištění <span className="accent">na míru.</span></h2>
          <p className="section-head__lead">
            Odpovězte na pár otázek – zabere to zhruba dvě minuty. Na zdravotní stav se v dotazníku neptáme,
            ten se řeší až při sjednání.
          </p>
        </div>
        <div className="survey-embed" data-reveal>
          {url ? (
            <iframe src={url} id={id} title="Dotazník – životní pojištění" scrolling="no" style={{ border: "none", width: "100%", minHeight: 560, overflow: "hidden" }} />
          ) : (
            <p className="placeholder-note" role="note">Dotazník bude doplněn.</p>
          )}
        </div>
      </div>
    </section>
  );
}
