/**
 * Google recenze – Imperial Vision s.r.o. (nám. T. G. Masaryka 2433, Zlín).
 *
 * Skutečné recenze převzaté z veřejného profilu na Mapách Google (aktualizováno 25. 12. 2026)
 * (originální znění v češtině, beze změn). Bez přihlášení Google zobrazuje jen
 * 5 z celkem 17 recenzí – zbývající doplňte z Google Business Profile nebo
 * napojením na Google Places API (viz README → „Recenze“).
 *
 * Datum je relativní údaj tak, jak ho Google zobrazoval v den převzetí.
 * Recenze nikdy neupravujte ani nevymýšlejte.
 */

export interface Review {
  author: string;
  /** Hodnocení 1–5; null, pokud není k dispozici. */
  rating: number | null;
  text: string;
  /** ISO datum (YYYY-MM-DD), je-li známé. */
  date: string | null;
  /** Relativní datum z Google (např. „před 2 měsíci“) ke dni převzetí. */
  relativeDate?: string;
  url?: string;
  source: "google";
  placeholder?: boolean;
}

export interface ReviewSummary {
  /** Průměrné hodnocení z Google – jen ze skutečných dat. */
  average: number;
  count: number;
  /** Den, ke kterému byl souhrn ověřen. */
  checkedAt: string;
}

/** Profil firmy na Mapách Google (CID 0x3b8a91490547ec1b). */
export const GOOGLE_PROFILE_URL = "https://maps.google.com/?cid=4290401337831058459";

export const reviews: Review[] = [
  {
    author: "Michaela K",
    rating: 5,
    relativeDate: "před 3 měsíci",
    date: null,
    source: "google",
    text:
      "Se službami Imperial Vision jsme nemohli být spokojenější! Profesionalita, flexibilita, rychlé jednání a naprosto skvělý přístup. Sjednávali jsme hypotéku a všechno šlo hladce díky paní Zollerové a panu Kolínkovi, kterým nevadilo nám cokoliv vysvětlit i víckrát, abych proces dobře pochopili a navíc nám zajistili skvělou úrokovou sazbu, se kterou jsme ani nepočítali! Moc doporučujeme a určitě se na Imperial Vision v budoucnu znovu obrátíme!",
  },
  {
    author: "Martin Vachata",
    rating: 5,
    relativeDate: "před 3 měsíci",
    date: null,
    source: "google",
    text: "Vynikající, rychlý a pragmatický přístup celého týmu, flexibilita a dostupnost při zajištění financování a dalších služeb (pojištění, atp.). Doporučuji.",
  },
  {
    author: "Marie Štefkovičová",
    rating: 5,
    relativeDate: "před 3 měsíci",
    date: null,
    source: "google",
    text:
      "Vřele doporučuji Jiřího Kolínka s jeho týmem z Imperial Vision.\nSe vším ohledně pojistné události mi pomohli, i když jsme sjednali smlouvu již před lety. Jednají mile s ochotou, což v této době velmi oceňuji. Pojistná událost byla vyřízena velmi rychle k mému překvapení.\nZa mě bezkonkurenční kolektiv pracovníků s vynikajícím vedoucím. Tento kolektiv za jejich služby by měl být náležitě odměněn.\n\nTímto moc děkuji.\n\nS pozdravem\n\nMarie Štefkovičová",
  },
  {
    author: "Tony Trubiroha",
    rating: 5,
    relativeDate: "před 2 měsíci",
    date: null,
    source: "google",
    text: "Mohu jen doporučit, vstřícný přístup, srozumitelné vysvětlení, byl jsem spokojený",
  },
  {
    author: "Hana Marková",
    rating: 5,
    relativeDate: "před 9 měsíci",
    date: null,
    source: "google",
    text: "Profesionální přístup i komunikace, doporučuji 😊",
  },
  {
    author: "Tereza Sucháčková",
    rating: 5,
    relativeDate: "před 7 měsíci",
    date: null,
    source: "google",
    text:
      "Pavel Kolaja, super člověk. Je to můj dlouholetý finanční poradce, na kterého se můžu ve všem spolehnout. Cokoliv potřebuju řešit nebo poradit, během krátké chvíle mi přijde několik možností a vždy vybereme tu nejlepší variantu. Za mě nejlepší finanční poradce🍀 můžu jenom doporučit.\nPavle, díky za vše👌🏼",
  },
  {
    author: "Daniela Drabkova",
    rating: 5,
    relativeDate: "před 6 lety",
    date: null,
    source: "google",
    text:
      "Pojištění auta, úrazovka a i hypotéka... Tohle všechno jsme s manželem řešili přes tuhle firmu a nemůžeme si vynachválit jejich naprosto profesionální přístup a hlavně ZÁJEM o to nám opravdu pomoci vyjednat skvělé podmínky. Pomohli nám pochopit o co přesně jde - zejména co se týče úrazovky a hypotéky. Naprosto doporučuji!",
  },
  {
    author: "Milan Havránek",
    rating: 5,
    relativeDate: "před 9 lety",
    date: null,
    source: "google",
    text:
      "Poptával jsem pojištění odpovědnosti firmy a povinné ručení na auto. Srovnali mi všechny nabídky pojišťoven a pomohli mi vybrat tu nejvýhodnější. Doporučuju",
  },
];

/** Souhrn z Google profilu ke dni 31. 10. 2026. */
export const reviewSummary: ReviewSummary | null = { average: 5.0, count: 17, checkedAt: "2026-10-31" };

/** Testovací ukázky se zobrazí jen tehdy, když je pole `reviews` prázdné. */
export const SHOW_REVIEW_PLACEHOLDERS = false;

export const placeholderReviews: Review[] = [1, 2, 3].map((i) => ({
  author: `Testovací autor ${i}`,
  rating: null,
  text: "Testovací text – zde se zobrazí skutečná recenze z Google profilu Imperial Vision.",
  date: null,
  source: "google",
  placeholder: true,
}));
