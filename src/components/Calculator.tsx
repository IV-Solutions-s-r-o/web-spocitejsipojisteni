import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { NumberField, useTouched } from "./fields";
import {
  AGE_MAX,
  AGE_MIN,
  comparePension,
  DEFAULT_RETURN_PCT,
  PAYOUT_YEARS,
  PAYOUT_REAL_RETURN_PCT,
  PRODUCT_LABEL,
  type PensionErrors,
  type PensionField,
  type PensionInput,
  type Product,
  type ScenarioResult,
} from "../lib/pensionMath";
import { formatCZK, formatPercent, parseNumber } from "../lib/format";
import { prefersReducedMotion, tweenNumber } from "../lib/motion";
import { CALCULATOR_NOTICE } from "./Legal";

export type CalculationSummary = Record<string, string>;

interface CalculatorProps {
  onSummaryChange: (summary: CalculationSummary | null) => void;
  onRequestContact: () => void;
}

const PRODUCTS: { value: Product; label: string; note: string }[] = [
  { value: "dps", label: "DPS", note: "doplňkové penzijní spoření" },
  { value: "pp", label: "PP", note: "penzijní připojištění" },
  { value: "dip", label: "DIP", note: "dlouhodobý investiční produkt" },
  { value: "none", label: "Nemám", note: "zatím nespořím" },
];

/** Ilustrativní výchozí hodnoty – slouží jen k ukázce výpočtu. */
/** Předvyplněné zhodnocení pro penzijní připojištění (transformovaný fond). */
const PP_RETURN_PCT = 2;
const DEFAULTS = { age: 35, retireAge: "65", product: "dps" as Product, contribution: "500", newContribution: "1 700", newReturn: String(DEFAULT_RETURN_PCT) };

export function Calculator({ onSummaryChange }: CalculatorProps) {
  const [age, setAge] = useState(DEFAULTS.age);
  const [retireAge, setRetireAge] = useState(DEFAULTS.retireAge);
  const [product, setProduct] = useState<Product>(DEFAULTS.product);
  const [contribution, setContribution] = useState(DEFAULTS.contribution);
  const [employer, setEmployer] = useState("");
  const [saved, setSaved] = useState("");
  const [currentReturn, setCurrentReturn] = useState(String(DEFAULT_RETURN_PCT));
  const [newContribution, setNewContribution] = useState(DEFAULTS.newContribution);
  const [newReturn, setNewReturn] = useState(DEFAULTS.newReturn);
  const { touched, touch } = useTouched();

  const chooseProduct = (p: Product) => {
    /* Penzijní připojištění = transformovaný fond s velmi nízkým výnosem → předvyplníme 2 %. */
    if (p === "pp" && product !== "pp") setCurrentReturn(String(PP_RETURN_PCT));
    else if (p !== "pp" && product === "pp" && parseNumber(currentReturn) === PP_RETURN_PCT) setCurrentReturn(String(DEFAULT_RETURN_PCT));
    setProduct(p);
  };

  const input: PensionInput = {
    age,
    retireAge: parseNumber(retireAge),
    product,
    contribution: parseNumber(contribution),
    employer: parseNumber(employer),
    saved: parseNumber(saved),
    currentReturn: parseNumber(currentReturn),
    newContribution: parseNumber(newContribution),
    newReturn: parseNumber(newReturn),
  };
  const result = comparePension(input);
  const rawErrors: PensionErrors = result.ok ? {} : result.errors;
  const err = (k: PensionField): string | undefined => {
    const e = rawErrors[k];
    if (!e) return undefined;
    return input[k] === null && !touched[k] ? undefined : e;
  };
  const set = (k: PensionField, fn: (v: string) => void) => (v: string) => { fn(v); touch(k); };

  /* --- souhrn pro kontaktní formulář --------------------------------------- */
  const inputKey = JSON.stringify(input);
  const summary = useMemo<CalculationSummary | null>(() => (result.ok ? buildSummary(input, result) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [inputKey, result.ok]);
  useEffect(() => onSummaryChange(summary), [summary, onSummaryChange]);

  /* --- zpožděné oznámení pro čtečky obrazovky ----------------------------- */
  const [announcement, setAnnouncement] = useState("");
  const liveText = result.ok
    ? `Při současném nastavení ${formatCZK(result.current.total)}, po optimalizaci ${formatCZK(result.optimized.total)}.`
    : "Výsledek se zobrazí po doplnění platných údajů.";
  useEffect(() => {
    const t = window.setTimeout(() => setAnnouncement(liveText), 900);
    return () => window.clearTimeout(t);
  }, [liveText]);

  const none = product === "none";

  return (
    <div className="calc">
      <form className="calc__form" onSubmit={(e) => e.preventDefault()} noValidate aria-label="Penzijní kalkulačka">
        <div className="calc__group" data-reveal>
          <div className="calc__group-head">
            <span className="calc__step" aria-hidden="true">01</span>
            <h3 className="calc__group-title">Vaše současné spoření</h3>
          </div>

          <AgeField value={age} onChange={(v) => { setAge(v); touch("age"); }} error={err("age")} />

          <ChoiceField legend="Co si teď na důchod odkládáte?" value={product} onChange={chooseProduct} />

          {!none && (
            <div className="calc__pair">
              <NumberField
                label="Můj měsíční vklad"
                suffix="Kč"
                value={contribution}
                onChange={set("contribution", setContribution)}
                error={err("contribution")}
                hint={product === "dip" ? "DIP nemá státní příspěvek." : "Státní příspěvek dopočítáme sami."}
              />
              <NumberField
                label="Předpokládané zhodnocení"
                suffix="% p.a."
                decimals={2}
                value={currentReturn}
                onChange={set("currentReturn", setCurrentReturn)}
                error={err("currentReturn")}
                hint={
                  product === "pp"
                    ? "Transformované fondy (PP) mívají nízké zhodnocení, proto předvyplňujeme 2 %."
                    : "Ilustrativní, pro férové srovnání stejné jako níže."
                }
              />
            </div>
          )}
          <div className="calc__pair">
            <NumberField
              label="Příspěvek zaměstnavatele"
              suffix="Kč"
              optional
              value={employer}
              onChange={set("employer", setEmployer)}
              error={err("employer")}
            />
            <NumberField
              label="Už mám naspořeno"
              suffix="Kč"
              optional
              value={saved}
              onChange={set("saved", setSaved)}
              error={err("saved")}
            />
          </div>
        </div>

        <div className="calc__group" data-reveal data-reveal-delay="1">
          <div className="calc__group-head">
            <span className="calc__step" aria-hidden="true">02</span>
            <h3 className="calc__group-title">Nastavení s lepším zhodnocením</h3>
          </div>
          <div className="calc__pair">
            <NumberField
              label="Zvažovaný měsíční vklad"
              suffix="Kč"
              value={newContribution}
              onChange={set("newContribution", setNewContribution)}
              error={err("newContribution")}
              hint="Maximální státní příspěvek získáte od 1 700 Kč."
            />
            <NumberField
              label="Předpokládané zhodnocení"
              suffix="% p.a."
              decimals={2}
              value={newReturn}
              onChange={set("newReturn", setNewReturn)}
              error={err("newReturn")}
              hint="Např. dynamická strategie při dlouhém horizontu. Není zárukou výnosu."
            />
          </div>
          <NumberField
            label="Odchod do důchodu ve věku"
            suffix="let"
            value={retireAge}
            onChange={set("retireAge", setRetireAge)}
            error={err("retireAge")}
          />
        </div>
      </form>

      <Results result={result.ok ? result : null} product={product} />

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>

      <div className="calc__cta" data-reveal>
        <div>
          <h3 className="calc__cta-title">Chci mít promyšlenou penzi</h3>
          <p className="calc__cta-text">
            Nechte si nezávazně zkontrolovat nastavení své smlouvy s odborníkem z Imperial Vision.
          </p>
        </div>
        <a className="btn btn--primary" href="https://myslinaduchod.cz/penze">
          Chci zjistit své možnosti
          <Arrow />
        </a>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */

function AgeField({ value, onChange, error }: { value: number; onChange: (v: number) => void; error?: string }) {
  const id = useId();
  return (
    <div className={`field${error ? " field--invalid" : ""}`}>
      <div className="range__head">
        <label htmlFor={id} className="field__label">Váš věk</label>
        <output htmlFor={id} className="range__value">{value} let</output>
      </div>
      <input
        id={id}
        className="range"
        type="range"
        min={AGE_MIN}
        max={AGE_MAX}
        step={1}
        value={value}
        aria-valuetext={`${value} let`}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--range-fill": `${((value - AGE_MIN) / (AGE_MAX - AGE_MIN)) * 100}%` } as CSSProperties}
      />
      <div className="range__scale" aria-hidden="true"><span>{AGE_MIN}</span><span>{AGE_MAX}</span></div>
      {error && <p className="field__error">{error}</p>}
    </div>
  );
}

function ChoiceField({ legend, value, onChange }: { legend: string; value: Product; onChange: (p: Product) => void }) {
  const name = useId();
  return (
    <fieldset className="field field--group">
      <legend className="field__label">{legend}</legend>
      <div className="choices">
        {PRODUCTS.map((p) => (
          <label key={p.value} className={`choice${value === p.value ? " is-checked" : ""}`}>
            <input type="radio" name={name} value={p.value} checked={value === p.value} onChange={() => onChange(p.value)} />
            <span className="choice__label">{p.label}</span>
            <span className="choice__note">{p.note}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

type OkResult = Extract<ReturnType<typeof comparePension>, { ok: true }>;

function Results({ result, product }: { result: OkResult | null; product: Product }) {
  if (!result) {
    return (
      <aside className="results results--empty" aria-label="Výsledek výpočtu">
        <div className="results__body">
          <p className="results__eyebrow">Orientační výsledek</p>
          <p className="results__placeholder">Doplňte nebo opravte údaje vlevo – výsledek se přepočítá automaticky.</p>
        </div>
      </aside>
    );
  }
  const { current: c, optimized: o, difference: d } = result;
  const less = d < -0.5;

  return (
    <aside className="results" aria-label="Výsledek výpočtu" data-reveal data-reveal-delay="2">
      <div className="results__body">
        <p className="results__eyebrow">Orientační výsledek · za {result.years} let</p>

        <dl className="results__list results__list--top">
          <Row
            term="Naspoříte při současném nastavení"
            note={product === "none" ? "zatím nespoříte" : `${formatCZK(c.monthlyOwn)} měsíčně · státní příspěvek ${formatCZK(c.monthlyState)}`}
            value={<AnimatedCZK value={c.total} />}
          />
          <Row
            term="Naspoříte s lepším zhodnocením"
            note={`${formatCZK(o.monthlyOwn)} měsíčně · státní příspěvek ${formatCZK(o.monthlyState)}`}
            value={<AnimatedCZK value={o.total} />}
          />
        </dl>

        <div className="results__hero">
          <div className="results__kpi">
            <p className="results__kpi-label">{less ? "Naspoříte méně o" : "Můžete mít navíc"}</p>
            <p className={`results__kpi-value${less ? " is-negative" : ""}`}>
              <AnimatedCZK value={Math.abs(d)} offset={10_000} />
            </p>
          </div>
          <div className="results__kpi">
            <p className="results__kpi-label">Měsíčně po dobu {PAYOUT_YEARS} let</p>
            <p className="results__kpi-value">
              <AnimatedCZK value={o.monthlyPayout} offset={100} />
            </p>
            {product !== "none" && o.monthlyPayout - c.monthlyPayout > 0.5 && (
              <p className="results__kpi-note results__kpi-note--plus">
                o {formatCZK(o.monthlyPayout - c.monthlyPayout)} víc než při současném nastavení
              </p>
            )}
            <p className="results__kpi-note">
              Během čerpání se peníze dál zhodnocují o {PAYOUT_REAL_RETURN_PCT} % nad inflací (předpoklad dle EFPA).
            </p>
          </div>
        </div>

        <dl className="results__list results__list--small">
          <Row term="Vlastní vklady (s lepším zhodnocením)" value={<AnimatedCZK value={o.totalOwn} />} />
          <Row term="Státní příspěvky celkem" value={<AnimatedCZK value={o.totalState} />} />
          {o.totalEmployer > 0 && <Row term="Příspěvky zaměstnavatele" value={<AnimatedCZK value={o.totalEmployer} />} />}
          <Row term="Zhodnocení" value={<AnimatedCZK value={o.gains} />} />
          {o.taxSavingYear > 0 && <Row term="Daňová úspora ročně" value={<AnimatedCZK value={o.taxSavingYear} />} />}
        </dl>

        {result.notices.length > 0 && (
          <ul className="notices">
            {result.notices.map((n) => (
              <li key={n.text} className={`notice notice--${n.kind}`}>
                <span className="notice__icon" aria-hidden="true">{n.kind === "warning" ? "!" : "i"}</span>
                <span>
                  <span className="sr-only">{n.kind === "warning" ? "Upozornění: " : "Informace: "}</span>
                  {n.text}
                </span>
              </li>
            ))}
          </ul>
        )}

        <p className="results__disclaimer">
          {CALCULATOR_NOTICE} Zhodnocení je předpokládané a není zaručené; skutečný výnos se může lišit a hodnota
          investice může i klesat. Naspořená částka nezahrnuje poplatky ani inflaci; měsíční výplata počítá s tím, že
          se zůstatek během čerpání dál zhodnocuje o {PAYOUT_REAL_RETURN_PCT} % nad inflací. Výpočet vychází z pravidel
          státního příspěvku a daňového odpočtu platných v roce 2026 a počítá s převodem stávajících úspor do nového
          nastavení.
        </p>
      </div>
    </aside>
  );
}

/** Odkud se počítá při prvním zobrazení (podíl výsledné hodnoty) – ne od nuly. */
const COUNT_FROM = 0.6;

/** Částka v Kč s mikro „counter“ animací (převzato z kalkulačky spocitejsiuver.cz). */
function AnimatedCZK({ value, offset }: { value: number; offset?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [isStatic] = useState(() => prefersReducedMotion() || typeof IntersectionObserver === "undefined");
  const startOf = (v: number) => (offset !== undefined ? Math.max(0, v - offset) : Math.round(v * COUNT_FROM));
  const [visible, setVisible] = useState(isStatic);
  const [shown, setShown] = useState(() => (isStatic ? value : startOf(value)));
  const current = useRef(shown);
  const latest = useRef(value);
  latest.current = value;
  const justRevealed = useRef(false);

  useEffect(() => {
    if (isStatic || !ref.current) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.9) {
          window.clearTimeout(timer);
          timer = window.setTimeout(() => {
            justRevealed.current = true;
            setVisible(true);
          }, offset !== undefined ? 250 : 0);
        } else if (!entry.isIntersecting) {
          window.clearTimeout(timer);
          const start = startOf(latest.current);
          current.current = start;
          setShown(start);
          setVisible(false);
        }
      },
      { threshold: [0, 0.9] },
    );
    io.observe(ref.current);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isStatic, offset]);

  useEffect(() => {
    if (!visible) {
      if (!isStatic) { current.current = startOf(value); setShown(current.current); }
      return;
    }
    const duration = justRevealed.current ? (offset !== undefined ? 1600 : 1200) : 520;
    justRevealed.current = false;
    return tweenNumber(current.current, value, duration, (v) => {
      current.current = v;
      setShown(v);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, visible]);

  return <span ref={ref} className="counter">{formatCZK(shown)}</span>;
}

function Row({ term, value, note }: { term: string; value: ReactNode; note?: string }) {
  return (
    <div className="results__row">
      <dt>
        {term}
        {note && <span className="results__row-note">{note}</span>}
      </dt>
      <dd>{value}</dd>
    </div>
  );
}

export function Arrow() {
  return (
    <svg className="btn__icon" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <path d="M3 9h11M10 4.5 14.5 9 10 13.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

function scenarioLines(prefix: string, s: ScenarioResult, out: CalculationSummary) {
  out[`${prefix} – měsíční vklad`] = formatCZK(s.monthlyOwn);
  out[`${prefix} – státní příspěvek měsíčně`] = formatCZK(s.monthlyState);
  out[`${prefix} – naspořeno`] = formatCZK(s.total);
  out[`${prefix} – měsíčně po dobu ${PAYOUT_YEARS} let`] = formatCZK(s.monthlyPayout);
}

function buildSummary(input: PensionInput, r: OkResult): CalculationSummary {
  const out: CalculationSummary = {};
  out["Věk"] = `${input.age} let`;
  out["Současný produkt"] = PRODUCT_LABEL[input.product];
  if (input.employer) out["Příspěvek zaměstnavatele"] = formatCZK(input.employer);
  if (input.saved) out["Už naspořeno"] = formatCZK(input.saved);
  out["Odchod do důchodu"] = `${input.retireAge} let (za ${r.years} let)`;
  if (input.product !== "none") {
    out["Současné zhodnocení"] = formatPercent(input.currentReturn ?? 0);
    scenarioLines("Současné nastavení", r.current, out);
  }
  out["Zvažované zhodnocení"] = formatPercent(input.newReturn ?? 0);
  scenarioLines("Lepší nastavení", r.optimized, out);
  out["Rozdíl"] = formatCZK(r.difference);
  if (input.product !== "none") out["Měsíčně navíc oproti současnému"] = formatCZK(r.optimized.monthlyPayout - r.current.monthlyPayout);
  out["Výplata počítá"] = `${PAYOUT_YEARS} let čerpání, zůstatek se dál zhodnocuje ${PAYOUT_REAL_RETURN_PCT} % nad inflací (EFPA)`;
  return out;
}
