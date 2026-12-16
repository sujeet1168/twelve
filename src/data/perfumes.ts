export type PerfumeFamily =
  | "Aquatic & Fresh"
  | "Woody & Amber"
  | "Floral & Botanical"
  | "Spiced & Oud";

export type OlfactoryStage = "top" | "heart" | "base";

export interface OlfactoryNotes {
  top: string;
  heart: string;
  base: string;
}

export interface Perfume {
  id: number;
  no: string;
  name: string;
  family: PerfumeFamily;
  liquidTop: string;
  liquidBot: string;
  meniscus: string;
  price10: number;
  price50: number;
  notes: OlfactoryNotes;
  desc: string;
}

export interface PourChapter {
  kicker: string;
  word: string;
  caption: string;
  topColor: string;
  botColor: string;
  meniscus: string;
}

export const PERFUME_FAMILIES: readonly PerfumeFamily[] = [
  "Aquatic & Fresh",
  "Woody & Amber",
  "Floral & Botanical",
  "Spiced & Oud",
] as const;

export const PERFUMES: readonly Perfume[] = [
  {
    id: 1,
    no: "NO. 01",
    name: "Azure Tide",
    family: "Aquatic & Fresh",
    liquidTop: "#1e508a",
    liquidBot: "#081b36",
    meniscus: "#5897de",
    price10: 899,
    price50: 2899,
    notes: { top: "Sea Salt", heart: "Blue Cypress", base: "Driftwood" },
    desc: "Cold Atlantic sea spray over wet mineral slate, crushed sea fennel, and crisp white cedar.",
  },
  {
    id: 2,
    no: "NO. 02",
    name: "Petrichor",
    family: "Aquatic & Fresh",
    liquidTop: "#2c4c63",
    liquidBot: "#12222e",
    meniscus: "#6a9ab8",
    price10: 949,
    price50: 2999,
    notes: { top: "Rainwater", heart: "Wet Slate", base: "Vetiver Root" },
    desc: "First monsoon rain striking sun-baked granite, wild green fern, and cold silver mineral.",
  },
  {
    id: 3,
    no: "NO. 03",
    name: "Salt Hour",
    family: "Aquatic & Fresh",
    liquidTop: "#1e6e75",
    liquidBot: "#0b2f33",
    meniscus: "#5cc2cc",
    price10: 899,
    price50: 2899,
    notes: { top: "Bergamot", heart: "Marine Kelp", base: "White Amber" },
    desc: "Late afternoon coastal mist, sun-bleached driftwood, crushed sea herbs, and clean skin musk.",
  },
  {
    id: 4,
    no: "NO. 04",
    name: "Ember Field",
    family: "Woody & Amber",
    liquidTop: "#a84d18",
    liquidBot: "#471c05",
    meniscus: "#e3874f",
    price10: 999,
    price50: 3199,
    notes: { top: "Wild Saffron", heart: "Charred Cedar", base: "Resin Amber" },
    desc: "Smoldering dry heather at dusk, toasted cedarwood planks, and warm golden labdanum.",
  },
  {
    id: 5,
    no: "NO. 05",
    name: "Santal Monolith",
    family: "Woody & Amber",
    liquidTop: "#8c5a2b",
    liquidBot: "#3b220b",
    meniscus: "#cfa070",
    price10: 1099,
    price50: 3399,
    notes: { top: "Cardamom", heart: "Mysore Sandal", base: "Papyrus" },
    desc: "Creamy architectural sandalwood carved with dry papyrus, crushed cardamom pod, and iris butter.",
  },
  {
    id: 6,
    no: "NO. 06",
    name: "Smoked Hinoki",
    family: "Woody & Amber",
    liquidTop: "#6e583a",
    liquidBot: "#291f12",
    meniscus: "#b59d7b",
    price10: 1049,
    price50: 3299,
    notes: { top: "Yuzu Peel", heart: "Hinoki Cypress", base: "Oakmoss" },
    desc: "Steamed Japanese cypress timber, charred incense smoke, bitter yuzu zest, and forest moss.",
  },
  {
    id: 7,
    no: "NO. 07",
    name: "Neroli Glass",
    family: "Floral & Botanical",
    liquidTop: "#c48d25",
    liquidBot: "#573b06",
    meniscus: "#f2c56b",
    price10: 949,
    price50: 2999,
    notes: { top: "Bitter Orange", heart: "Tunisian Neroli", base: "Petitgrain" },
    desc: "Sunlit orange blossom distilled in cold spring water with crushed green leaves and white tea.",
  },
  {
    id: 8,
    no: "NO. 08",
    name: "Iris Concrete",
    family: "Floral & Botanical",
    liquidTop: "#5b5682",
    liquidBot: "#221f36",
    meniscus: "#9d97cc",
    price10: 1099,
    price50: 3499,
    notes: { top: "Angelica Seed", heart: "Florentine Iris", base: "Ambrette" },
    desc: "Cool chalky iris pallida over smooth architectural concrete, violet leaf, and powdery ambrette.",
  },
  {
    id: 9,
    no: "NO. 09",
    name: "Figue Noir",
    family: "Floral & Botanical",
    liquidTop: "#4a6b38",
    liquidBot: "#1b2b12",
    meniscus: "#8cb574",
    price10: 949,
    price50: 2999,
    notes: { top: "Crushed Fig Leaf", heart: "Green Fig Sap", base: "Cedar Bark" },
    desc: "Snapped wild fig branches dripping milky green sap, sun-warmed bark, and black tea leaf.",
  },
  {
    id: 10,
    no: "NO. 10",
    name: "Velvet Oud",
    family: "Spiced & Oud",
    liquidTop: "#6b2727",
    liquidBot: "#290a0a",
    meniscus: "#b85c5c",
    price10: 1199,
    price50: 3799,
    notes: { top: "Pink Pepper", heart: "Damask Rose", base: "Aged Agarwood" },
    desc: "Dark fermented agarwood wrapped in smoky crimson rose petals, black clove, and benzoin.",
  },
  {
    id: 11,
    no: "NO. 11",
    name: "Black Cardamom",
    family: "Spiced & Oud",
    liquidTop: "#423732",
    liquidBot: "#171210",
    meniscus: "#8a7870",
    price10: 1099,
    price50: 3499,
    notes: { top: "Black Pepper", heart: "Roasted Cardamom", base: "Guaiac Wood" },
    desc: "Smoky roasted Malabar cardamom pods crushed with dark coffee bean, birch tar, and guaiac.",
  },
  {
    id: 12,
    no: "NO. 12",
    name: "Saffron Suede",
    family: "Spiced & Oud",
    liquidTop: "#9c3c1c",
    liquidBot: "#3d1305",
    meniscus: "#de7c5b",
    price10: 1149,
    price50: 3599,
    notes: { top: "Kashmiri Saffron", heart: "Brushed Suede", base: "Tonka Bean" },
    desc: "Supple matte black suede infused with red saffron threads, incense resin, and dark tonka.",
  },
] as const;

export const POUR_CHAPTERS: readonly PourChapter[] = [
  {
    kicker: "01 / 03 • Architectural Extrait",
    word: "twel:ve",
    caption:
      "Cold Atlantic sea spray over wet mineral slate, crushed sea fennel, and crisp white cedar.",
    topColor: "#1e508a",
    botColor: "#081b36",
    meniscus: "#5897de",
  },
  {
    kicker: "02 / 03 • Coastal Mineral",
    word: "SALT HOUR",
    caption:
      "Sea spray over sun-warmed driftwood. Crushed fennel, mineral kelp, white cedar.",
    topColor: "#1e6e75",
    botColor: "#0b2f33",
    meniscus: "#5cc2cc",
  },
  {
    kicker: "03 / 03 • Resinous Dusk",
    word: "EMBER FIELD",
    caption:
      "Dry heather after harvest. Charred vetiver root, wild saffron, warm resinous amber.",
    topColor: "#a84d18",
    botColor: "#471c05",
    meniscus: "#e3874f",
  },
] as const;

export function getPerfumeById(id: number): Perfume {
  return PERFUMES.find((perfume) => perfume.id === id) ?? PERFUMES[0];
}
