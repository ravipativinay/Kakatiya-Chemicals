export const COMPANY = {
  name: "Kakatiya Chemicals",
  tagline: "Your Trusted Chemical Trading Partner",
  description:
    "Leading B2B chemical trading platform connecting buyers and sellers across Andhra Pradesh, Telangana, and India. Solvents, industrial chemicals, and specialty compounds — sourced, stored, and delivered with trust.",
  phone: "+91 98765 43210",
  whatsapp: "+919876543210",
  email: "info@kakatiachemicals.in",
  address: "Madhapur, Hyderabad",
  states: ["Andhra Pradesh", "Telangana"],
  city: "Hyderabad",
  gst: "36XXXXXXXXXXXXX",
} as const;

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Puducherry",
] as const;

export const QUANTITY_UNITS = ["kg", "Litre", "MT (Tonne)", "Drum", "IBC"] as const;

export const PURITY_GRADES = [
  "Industrial Grade",
  "Commercial Grade",
  "LR (Lab Reagent)",
  "AR (Analytical Reagent)",
  "IP Grade",
  "Pharma Grade",
  "Custom Specification",
] as const;

export const PACKAGING_OPTIONS = [
  "200L Drum",
  "1000L IBC",
  "25 kg Bag",
  "50 kg Bag",
  "Bulk Tanker",
  "Custom Packaging",
] as const;

export const PAYMENT_TERMS = [
  "100% Advance",
  "50% Advance, 50% on Delivery",
  "Credit 15 Days",
  "Credit 30 Days",
  "Letter of Credit (L/C)",
  "Negotiable",
] as const;

export const COMPANY_TYPES = [
  "Manufacturer",
  "Trader / Distributor",
  "Importer",
  "Exporter",
  "Stockist",
] as const;

export const HOW_FOUND_OPTIONS = [
  "Google Search",
  "Referral",
  "IndiaMART",
  "TradeIndia",
  "Social Media",
  "Existing Customer",
  "Other",
] as const;
