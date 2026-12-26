/**
 * Penzijní kalkulačka – výpočetní logika (bez UI).
 *
 * Pravidla platná v roce 2026 (zákon č. 427/2011 Sb. a č. 42/1994 Sb., ZDP § 15a):
 *  – Státní příspěvek (DPS i penzijní připojištění): od vlastního vkladu 500 Kč měsíčně,
 *    20 % z vkladu, nejvýše z 1 700 Kč → 100–340 Kč měsíčně. DIP státní příspěvek nemá.
 *  – Daňový odpočet: u DPS/PP jen část vlastních vkladů nad 1 700 Kč měsíčně (20 400 Kč ročně),
 *    u DIP celé vklady; limit 48 000 Kč ročně pro všechny produkty dohromady; daň 15 %.
 *  – Příspěvek zaměstnavatele se do státního příspěvku ani do odpočtu nezapočítává.
 *
 * Připravovaná změna („Lepší penzijko“, v Senátu 12/2026, účinnost navržena od 1. 4. 2027):
 * pro mladé do 30 let 40 % (max. 680 Kč). Kalkulačka ji zatím NEPOČÍTÁ – jen na ni upozorní.
 *
 * Model: měsíční vklady na konci měsíce, měsíční úročení odpovídající zadanému ročnímu
 * zhodnocení, nominálně, bez inflace a poplatků. Výsledek je orientační.
 */

export type Product = "dps" | "pp" | "dip" | "none";

export const PRODUCT_LABEL: Record<Product, string> = {
  dps: "Doplňkové penzijní spoření (DPS)",
  pp: "Penzijní připojištění (PP)",
  dip: "Dlouhodobý investiční produkt (DIP)",
  none: "Zatím nespořím",
};

/** Ilustrativní předpokládané roční zhodnocení (%), stejné pro současné i nové nastavení, aby bylo srovnání férové. Není zárukou výnosu. */
export const DEFAULT_RETURN_PCT = 6;

export const STATE = {
  minContribution: 500,
  maxBase: 1700,
  rate: 0.2,
  taxLimitYear: 48_000,
  taxRate: 0.15,
} as const;

export const AGE_MIN = 18;
export const AGE_MAX = 64;
/** Doba čerpání pro orientační měsíční částku (roky). */
export const PAYOUT_YEARS = 20;
/** Reálné zhodnocení (nad inflací) během čerpání – předpoklad podle EFPA. */
export const PAYOUT_REAL_RETURN_PCT = 2;

/** Měsíční částka, kterou lze z naspořené sumy vybírat PAYOUT_YEARS let, když se zůstatek dál zhodnocuje PAYOUT_REAL_RETURN_PCT % ročně (anuita, výplata na konci měsíce). */
export function monthlyPayout(total: number): number {
  const n = PAYOUT_YEARS * 12;
  const r = Math.pow(1 + PAYOUT_REAL_RETURN_PCT / 100, 1 / 12) - 1;
  if (total <= 0) return 0;
  if (Math.abs(r) < 1e-12) return total / n;
  return (total * r) / (1 - Math.pow(1 + r, -n));
}

export interface PensionInput {
  age: number | null;
  retireAge: number | null;
  product: Product;
  /** Aktuální vlastní měsíční vklad (Kč). */
  contribution: number | null;
  /** Příspěvek zaměstnavatele (Kč / měsíc), nepovinné. */
  employer: number | null;
  /** Už naspořeno (Kč), nepovinné. */
  saved: number | null;
  /** Předpokládané roční zhodnocení současného produktu (%). */
  currentReturn: number | null;
  /** Zvažovaný vlastní měsíční vklad (Kč). */
  newContribution: number | null;
  /** Předpokládané roční zhodnocení po optimalizaci (%). */
  newReturn: number | null;
}

export type PensionField = keyof Omit<PensionInput, "product">;
export type PensionErrors = Partial<Record<PensionField, string>>;

export interface ScenarioResult {
  monthlyOwn: number;
  monthlyEmployer: number;
  monthlyState: number;
  /** Roční daňová úspora (nevkládá se do spoření). */
  taxSavingYear: number;
  totalOwn: number;
  totalEmployer: number;
  totalState: number;
  startBalance: number;
  gains: number;
  total: number;
  /** Orientační měsíční částka při čerpání PAYOUT_YEARS let se zhodnocením PAYOUT_REAL_RETURN_PCT % nad inflací. */
  monthlyPayout: number;
}

export interface Notice {
  kind: "info" | "warning";
  text: string;
}

export type PensionResult =
  | {
      ok: true;
      years: number;
      months: number;
      current: ScenarioResult;
      optimized: ScenarioResult;
      difference: number;
      notices: Notice[];
    }
  | { ok: false; errors: PensionErrors };

/** Státní příspěvek za měsíc z vlastního vkladu (pravidla 2026). */
export function stateContribution(product: Product, own: number): number {
  if (product === "dip" || product === "none") return 0;
  if (own < STATE.minContribution) return 0;
  return Math.min(own, STATE.maxBase) * STATE.rate;
}

/** Roční daňová úspora z vlastních vkladů (pravidla 2026). */
export function taxSavingYear(product: Product, own: number): number {
  if (product === "none") return 0;
  const deductibleMonthly = product === "dip" ? own : Math.max(0, own - STATE.maxBase);
  return Math.min(deductibleMonthly * 12, STATE.taxLimitYear) * STATE.taxRate;
}

/** Budoucí hodnota: počáteční zůstatek + měsíční vklady na konci měsíce. */
export function futureValue(start: number, monthly: number, annualReturnPct: number, months: number): number {
  const r = Math.pow(1 + annualReturnPct / 100, 1 / 12) - 1;
  if (Math.abs(r) < 1e-12) return start + monthly * months;
  const g = Math.pow(1 + r, months);
  return start * g + (monthly * (g - 1)) / r;
}

function scenario(product: Product, own: number, employer: number, saved: number, ret: number, months: number): ScenarioResult {
  const monthlyState = stateContribution(product, own);
  const total = futureValue(saved, own + employer + monthlyState, ret, months);
  const totalOwn = own * months;
  const totalEmployer = employer * months;
  const totalState = monthlyState * months;
  return {
    monthlyOwn: own,
    monthlyEmployer: employer,
    monthlyState,
    taxSavingYear: taxSavingYear(product, own),
    totalOwn,
    totalEmployer,
    totalState,
    startBalance: saved,
    gains: total - saved - totalOwn - totalEmployer - totalState,
    total,
    monthlyPayout: monthlyPayout(total),
  };
}

export function comparePension(input: PensionInput): PensionResult {
  const errors: PensionErrors = {};
  const bad = (v: number | null) => v === null || Number.isNaN(v);
  const { age, retireAge, product } = input;

  if (bad(age)) errors.age = "Zadejte svůj věk.";
  else if (!Number.isInteger(age) || age! < AGE_MIN || age! > AGE_MAX) errors.age = `Zadejte věk ${AGE_MIN}–${AGE_MAX} let.`;
  if (bad(retireAge)) errors.retireAge = "Zadejte věk odchodu do důchodu.";
  else if (!Number.isInteger(retireAge) || retireAge! < 55 || retireAge! > 75) errors.retireAge = "Zadejte 55–75 let.";
  else if (!errors.age && retireAge! <= age!) errors.retireAge = "Věk odchodu musí být vyšší než současný věk.";

  const money = (k: PensionField, v: number | null, required: boolean, max: number) => {
    if (v === null) { if (required) errors[k] = "Doplňte částku."; return; }
    if (Number.isNaN(v)) errors[k] = "Zadejte platné číslo, např. 1 700.";
    else if (v < 0 || v > max) errors[k] = `Zadejte částku 0–${max.toLocaleString("cs-CZ")} Kč.`;
  };
  money("contribution", input.contribution, product !== "none", 100_000);
  money("employer", input.employer, false, 100_000);
  money("saved", input.saved, false, 50_000_000);
  money("newContribution", input.newContribution, true, 100_000);

  const pct = (k: PensionField, v: number | null, required: boolean) => {
    if (v === null) { if (required) errors[k] = "Doplňte zhodnocení."; return; }
    if (Number.isNaN(v)) errors[k] = "Zadejte platné číslo, např. 5,5.";
    else if (v < -5 || v > 15) errors[k] = "Zadejte −5 až 15 %.";
  };
  pct("currentReturn", input.currentReturn, product !== "none");
  pct("newReturn", input.newReturn, true);

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const months = (retireAge! - age!) * 12;
  const own = product === "none" ? 0 : input.contribution ?? 0;
  const employer = input.employer ?? 0;
  const saved = input.saved ?? 0;
  const curRet = product === "none" ? 0 : input.currentReturn ?? 0;
  // optimalizované řešení: DPS se státním příspěvkem (u DIP zůstává DIP), stávající zůstatek se převede
  const newProduct: Product = product === "dip" ? "dip" : "dps";

  const current = scenario(product, own, employer, saved, curRet, months);
  const optimized = scenario(newProduct, input.newContribution!, employer, saved, input.newReturn!, months);

  const notices: Notice[] = [];
  if ((product === "dps" || product === "pp") && own > 0 && own < STATE.minContribution)
    notices.push({ kind: "warning", text: `Při vkladu pod ${STATE.minContribution} Kč měsíčně nemáte nárok na státní příspěvek.` });
  if (newProduct !== "dip" && input.newContribution! > 0 && input.newContribution! < STATE.minContribution)
    notices.push({ kind: "warning", text: `Státní příspěvek získáte až od vkladu ${STATE.minContribution} Kč měsíčně.` });
  if (newProduct !== "dip" && input.newContribution! > STATE.maxBase)
    notices.push({ kind: "info", text: `Vklad nad ${STATE.maxBase.toLocaleString("cs-CZ")} Kč měsíčně si můžete odečíst ze základu daně (až 48 000 Kč ročně).` });
  if (product === "pp")
    notices.push({ kind: "info", text: "Penzijní připojištění (transformovaný fond) garantuje nezáporné zhodnocení, ale výnosy bývají nižší, než se v kalkulačce předpokládá. Převodem do DPS se garance ztrácí – proberte to s poradcem." });
  if (age! < 30)
    notices.push({ kind: "info", text: "Pro mladé do 30 let se připravuje zvýšení státního příspěvku na 40 % (návrh zákona, zatím neschválený Senátem). Kalkulačka počítá s pravidly platnými dnes." });
  if (months < 10 * 12)
    notices.push({ kind: "warning", text: "Při horizontu kratším než 10 let je dynamická strategie s vyšším zhodnocením rizikovější." });

  return {
    ok: true,
    years: retireAge! - age!,
    months,
    current,
    optimized,
    difference: optimized.total - current.total,
    notices,
  };
}
