export type ChemicalCategory =
  | "Solvents"
  | "Cleaning"
  | "Detergent"
  | "Agriculture"
  | "Acids & Bases"
  | "Industrial";

export interface Chemical {
  id: string;
  name: string;
  slug: string;
  casNumber: string;
  category: ChemicalCategory;
  description: string;
  applications: string[];
  purity: string;
  packaging: string[];
  featured?: boolean;
}

export const CHEMICALS: Chemical[] = [
  {
    id: "dmf",
    name: "DMF (Dimethylformamide)",
    slug: "dmf-dimethylformamide",
    casNumber: "68-12-2",
    category: "Solvents",
    description:
      "High-purity dimethylformamide — a versatile polar aprotic solvent widely used in pharmaceuticals, acrylic fibers, and polyurethane production.",
    applications: ["Pharma synthesis", "Coatings", "Textile processing", "PU resins"],
    purity: "99.5% - 99.9%",
    packaging: ["200L Drum", "1000L IBC", "Bulk Tanker"],
    featured: true,
  },
  {
    id: "ipa",
    name: "Isopropyl Alcohol (IPA)",
    slug: "isopropyl-alcohol-ipa",
    casNumber: "67-63-0",
    category: "Cleaning",
    description:
      "Premium isopropyl alcohol for lens cleaning, electronics, optical specs, and precision instrument sanitization. Meets industrial cleaning standards.",
    applications: ["Lens & specs cleaning", "Electronics", "Medical devices", "Surface sanitization"],
    purity: "99% - 99.9%",
    packaging: ["25L Can", "200L Drum", "1000L IBC"],
    featured: true,
  },
  {
    id: "labsa",
    name: "LABSA (Linear Alkyl Benzene Sulphonic Acid)",
    slug: "labsa-detergent",
    casNumber: "27176-87-0",
    category: "Detergent",
    description:
      "Key raw material for detergent and surfactant manufacturing. Used in laundry powders, dishwashing liquids, and household cleaners.",
    applications: ["Detergent manufacturing", "Liquid soaps", "Industrial cleaners", "Surfactants"],
    purity: "96% Active Matter",
    packaging: ["200L Drum", "Bulk Tanker"],
    featured: true,
  },
  {
    id: "urea",
    name: "Urea (Technical / Agri Grade)",
    slug: "urea-agriculture",
    casNumber: "57-13-6",
    category: "Agriculture",
    description:
      "High-nitrogen urea fertilizer and industrial grade urea for agriculture and chemical synthesis. Trusted by farmers across AP & Telangana.",
    applications: ["Fertilizer", "Crop nutrition", "Industrial synthesis", "Cattle feed supplement"],
    purity: "46% N (Agri) / 99% (Technical)",
    packaging: ["50 kg Bag", "Bulk"],
    featured: true,
  },
  {
    id: "glyphosate",
    name: "Glyphosate Technical",
    slug: "glyphosate-agriculture",
    casNumber: "1071-83-6",
    category: "Agriculture",
    description:
      "Broad-spectrum herbicide active ingredient for agrochemical formulations. Sourced from certified manufacturers with full documentation.",
    applications: ["Herbicide formulation", "Weed control", "Agrochemical blending"],
    purity: "95% - 98% TC",
    packaging: ["25 kg Bag", "200L Drum equivalent"],
    featured: true,
  },
  {
    id: "methanol",
    name: "Methanol (Methyl Alcohol)",
    slug: "methanol",
    casNumber: "67-56-1",
    category: "Solvents",
    description:
      "One of India's most traded industrial solvents. Used in formaldehyde production, biodiesel, paints, and chemical synthesis.",
    applications: ["Formaldehyde", "Biodiesel", "Paints & coatings", "Pharma"],
    purity: "99% - 99.9%",
    packaging: ["200L Drum", "1000L IBC", "Bulk Tanker"],
    featured: true,
  },
  {
    id: "acetone",
    name: "Acetone",
    slug: "acetone",
    casNumber: "67-64-1",
    category: "Solvents",
    description:
      "High-demand solvent for paints, coatings, adhesives, and pharmaceutical applications. Consistent quality with COA available.",
    applications: ["Paints & coatings", "Adhesives", "Pharma", "Nail polish remover"],
    purity: "99.5% - 99.9%",
    packaging: ["200L Drum", "1000L IBC"],
    featured: true,
  },
  {
    id: "toluene",
    name: "Toluene",
    slug: "toluene",
    casNumber: "108-88-3",
    category: "Solvents",
    description:
      "Aromatic solvent essential for paint, ink, rubber, and chemical industries. High purity grades available for specialized applications.",
    applications: ["Paints & inks", "Rubber", "TDI production", "Adhesives"],
    purity: "99% - 99.5%",
    packaging: ["200L Drum", "1000L IBC", "Bulk Tanker"],
    featured: true,
  },
  {
    id: "caustic-soda",
    name: "Caustic Soda (Sodium Hydroxide)",
    slug: "caustic-soda-naoh",
    casNumber: "1310-73-2",
    category: "Acids & Bases",
    description:
      "Among India's highest-volume traded chemicals. Used in textiles, paper, soap manufacturing, and water treatment.",
    applications: ["Textile processing", "Paper & pulp", "Soap making", "Water treatment"],
    purity: "Flakes 98% / Lye 32% / 50%",
    packaging: ["50 kg Bag", "200L Drum (Lye)", "Bulk Tanker"],
    featured: true,
  },
  {
    id: "ethyl-acetate",
    name: "Ethyl Acetate",
    slug: "ethyl-acetate",
    casNumber: "141-78-6",
    category: "Industrial",
    description:
      "Fast-evaporating solvent for coatings, printing inks, pharmaceuticals, and food flavoring. High purity with low moisture content.",
    applications: ["Coatings", "Printing inks", "Pharma extraction", "Food grade"],
    purity: "99% - 99.5%",
    packaging: ["200L Drum", "1000L IBC"],
    featured: true,
  },
];

export function getChemicalBySlug(slug: string): Chemical | undefined {
  return CHEMICALS.find((c) => c.slug === slug);
}

export function getChemicalNames(): string[] {
  return CHEMICALS.map((c) => c.name);
}

export const CATEGORY_COLORS: Record<ChemicalCategory, string> = {
  Solvents: "bg-blue-100 text-blue-800",
  Cleaning: "bg-cyan-100 text-cyan-800",
  Detergent: "bg-purple-100 text-purple-800",
  Agriculture: "bg-green-100 text-green-800",
  "Acids & Bases": "bg-red-100 text-red-800",
  Industrial: "bg-amber-100 text-amber-800",
};
