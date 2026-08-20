import { z } from "zod";

const phoneRegex = /^(\+91[\-\s]?)?[6-9]\d{9}$/;

export const buyerInquirySchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  companyName: z.string().min(2, "Company name is required"),
  designation: z.string().optional(),
  mobile: z.string().regex(phoneRegex, "Enter valid Indian mobile number"),
  alternateMobile: z.string().optional(),
  email: z.string().email("Valid email required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(1, "State is required"),
  pincode: z.string().regex(/^\d{6}$/, "Enter valid 6-digit pincode"),
  gstNumber: z.string().optional(),

  chemicalName: z.string().min(2, "Chemical name is required"),
  casNumber: z.string().optional(),
  tradeName: z.string().optional(),
  quantity: z.string().min(1, "Quantity is required"),
  quantityUnit: z.string().min(1, "Unit is required"),
  purityGrade: z.string().min(1, "Purity/grade is required"),
  application: z.string().optional(),
  qualitySpecs: z.string().optional(),
  acceptAlternatives: z.enum(["yes", "no"]).optional(),

  deliveryDate: z.string().optional(),
  deliveryLocation: z.string().min(2, "Delivery location is required"),
  packaging: z.string().optional(),
  packagingCount: z.string().optional(),
  incoterms: z.string().optional(),
  budgetRange: z.string().optional(),
  paymentTerms: z.string().optional(),
  sampleRequired: z.enum(["yes", "no"]).optional(),
  documentsNeeded: z.array(z.string()).optional(),
  documentsUploaded: z.array(z.string()).optional(),

  howFound: z.string().optional(),
  additionalMessage: z.string().optional(),
});

export const sellerInquirySchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  companyName: z.string().min(2, "Company name is required"),
  companyType: z.string().min(1, "Company type is required"),
  mobile: z.string().regex(phoneRegex, "Enter valid Indian mobile number"),
  email: z.string().email("Valid email required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(1, "State is required"),
  pincode: z.string().regex(/^\d{6}$/, "Enter valid 6-digit pincode"),
  gstNumber: z.string().optional(),
  warehouseLocation: z.string().optional(),

  chemicalName: z.string().min(2, "Chemical name is required"),
  casNumber: z.string().optional(),
  availableQuantity: z.string().min(1, "Quantity is required"),
  quantityUnit: z.string().min(1, "Unit is required"),
  purityGrade: z.string().min(1, "Purity/grade is required"),
  batchDate: z.string().optional(),
  shelfLife: z.string().optional(),
  coaAvailable: z.enum(["yes", "no"]),
  specifications: z.string().min(10, "Please provide specifications"),
  packaging: z.array(z.string()).min(1, "Select at least one packaging option"),
  moq: z.string().optional(),
  documentsUploaded: z.array(z.string()).optional(),

  quotedPrice: z.string().min(1, "Price is required"),
  priceUnit: z.string().min(1, "Price unit is required"),
  priceValidUntil: z.string().optional(),
  priceNegotiable: z.enum(["yes", "no"]),
  paymentTerms: z.string().optional(),
  deliveryTimeline: z.string().min(1, "Delivery timeline is required"),
  canDeliverToGodown: z.enum(["yes", "no"]).optional(),
  pricingType: z.string().optional(),
  stockLocation: z.string().min(2, "Stock location is required"),

  regularSupply: z.string().optional(),
  origin: z.string().optional(),
  howFound: z.string().optional(),
  additionalMessage: z.string().optional(),
});

export type BuyerInquiryForm = z.infer<typeof buyerInquirySchema>;
export type SellerInquiryForm = z.infer<typeof sellerInquirySchema>;
