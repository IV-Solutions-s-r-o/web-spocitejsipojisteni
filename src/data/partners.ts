/**
 * Partnerská loga pro slider – dodaná Imperial Vision (složka „Partneri“, 34 log).
 *
 * Soubory jsou v /public/assets/partners/ (PNG, černá na průhledném pozadí,
 * oříznuté o prázdné okraje). `width` × `height` je opticky vyrovnaná velikost
 * v px: loga mají podobnou vizuální plochu bez ohledu na poměr stran.
 *
 * Nové logo: uložte soubor do /public/assets/partners/ a přidejte řádek níže.
 */

export interface Partner {
  name: string;
  /** Cesta k logu. Bez loga se zobrazí neutrální placeholder. */
  logo?: string;
  /** Zobrazená šířka a výška v px (opticky vyrovnané). */
  width?: number;
  height?: number;
  placeholder?: boolean;
}

/**
 * spocitejsipojisteni.cz: životní pojišťovny (barevná loga z GHL, složka „Loga ŽP“).
 */
export const partners: Partner[] = [
  { name: "Allianz pojišťovna", logo: "/assets/partners/zp/allianz.webp", width: 136, height: 34 },
  { name: "Česká podnikatelská pojišťovna (ČPP)", logo: "/assets/partners/zp/cpp.webp", width: 97, height: 47 },
  { name: "ČSOB Pojišťovna", logo: "/assets/partners/zp/csob.webp", width: 61, height: 48 },
  { name: "Generali Česká pojišťovna", logo: "/assets/partners/zp/generali.webp", width: 89, height: 48 },
  { name: "Kooperativa", logo: "/assets/partners/zp/kooperativa.webp", width: 86, height: 48 },
  { name: "MetLife", logo: "/assets/partners/zp/metlife.webp", width: 146, height: 31 },
  { name: "NN Životní pojišťovna", logo: "/assets/partners/zp/nn.webp", width: 88, height: 48 },
  { name: "UNIQA", logo: "/assets/partners/zp/uniqa.webp", width: 63, height: 48 },
  { name: "Komerční pojišťovna", logo: "/assets/partners/zp/kb.webp", width: 128, height: 36 },
  { name: "Simplea", logo: "/assets/partners/zp/simplea.webp", width: 124, height: 37 },
  { name: "YOUPLUS Životní pojišťovna", logo: "/assets/partners/zp/youplus.webp", width: 125, height: 37 },
  { name: "MAXIMA pojišťovna", logo: "/assets/partners/zp/maxima.webp", width: 145, height: 32 },
];
