"use server";

import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import {
  buyerInquirySchema,
  sellerInquirySchema,
  type BuyerInquiryForm,
  type SellerInquiryForm,
} from "@/lib/validations";
import { COMPANY } from "@/lib/constants";
import nodemailer from "nodemailer";

export type SubmitResult =
  | { success: true; id?: string }
  | { success: false; error: string };

export async function submitBuyerInquiry(
  data: BuyerInquiryForm
): Promise<SubmitResult> {
  const parsed = buyerInquirySchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0]?.message ?? "Invalid form data" };
  }

  const supabase = getSupabase();
  if (!supabase || !isSupabaseConfigured()) {
    console.log("[Buyer Inquiry - Dev Mode]", JSON.stringify(parsed.data, null, 2));
    try {
      await sendNotificationEmail("buyer", parsed.data, "dev-mode");
    } catch (e) {
      // ignore email errors in dev
    }
    return { success: true, id: "dev-mode" };
  }

  const d = parsed.data;
  const { data: row, error } = await supabase
    .from("buyer_inquiries")
    .insert({
      full_name: d.fullName,
      company_name: d.companyName,
      designation: d.designation,
      mobile: d.mobile,
      alternate_mobile: d.alternateMobile,
      email: d.email,
      city: d.city,
      state: d.state,
      pincode: d.pincode,
      gst_number: d.gstNumber,
      chemical_name: d.chemicalName,
      cas_number: d.casNumber,
      trade_name: d.tradeName,
      quantity: d.quantity,
      quantity_unit: d.quantityUnit,
      purity_grade: d.purityGrade,
      application: d.application,
      quality_specs: d.qualitySpecs,
      accept_alternatives: d.acceptAlternatives,
      delivery_date: d.deliveryDate,
      delivery_location: d.deliveryLocation,
      packaging: d.packaging,
      packaging_count: d.packagingCount,
      incoterms: d.incoterms,
      budget_range: d.budgetRange,
      payment_terms: d.paymentTerms,
      sample_required: d.sampleRequired,
      documents_needed: d.documentsNeeded ?? [],
      documents_uploaded: d.documentsUploaded ?? [],
      how_found: d.howFound,
      additional_message: d.additionalMessage,
      inquiry_type: "buyer",
      status: "new",
    })
    .select("id")
    .single();

  if (error) {
    console.error("Supabase buyer insert error:", error);
    return { success: false, error: "Failed to submit inquiry. Please try again or call us." };
  }

  try {
    await sendNotificationEmail("buyer", parsed.data, row?.id);
  } catch (e) {
    console.error("Email send error (buyer):", e);
  }

  return { success: true, id: row?.id };
}

export async function submitSellerInquiry(
  data: SellerInquiryForm
): Promise<SubmitResult> {
  const parsed = sellerInquirySchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0]?.message ?? "Invalid form data" };
  }

  const supabase = getSupabase();
  if (!supabase || !isSupabaseConfigured()) {
    console.log("[Seller Inquiry - Dev Mode]", JSON.stringify(parsed.data, null, 2));
    try {
      await sendNotificationEmail("seller", parsed.data, "dev-mode");
    } catch (e) {
      // ignore
    }
    return { success: true, id: "dev-mode" };
  }

  const d = parsed.data;
  const { data: row, error } = await supabase
    .from("seller_inquiries")
    .insert({
      full_name: d.fullName,
      company_name: d.companyName,
      company_type: d.companyType,
      mobile: d.mobile,
      email: d.email,
      city: d.city,
      state: d.state,
      pincode: d.pincode,
      gst_number: d.gstNumber,
      warehouse_location: d.warehouseLocation,
      chemical_name: d.chemicalName,
      cas_number: d.casNumber,
      available_quantity: d.availableQuantity,
      quantity_unit: d.quantityUnit,
      purity_grade: d.purityGrade,
      batch_date: d.batchDate,
      shelf_life: d.shelfLife,
      coa_available: d.coaAvailable,
      specifications: d.specifications,
      packaging: d.packaging,
      moq: d.moq,
      documents_uploaded: d.documentsUploaded ?? [],
      quoted_price: d.quotedPrice,
      price_unit: d.priceUnit,
      price_valid_until: d.priceValidUntil,
      price_negotiable: d.priceNegotiable,
      payment_terms: d.paymentTerms,
      delivery_timeline: d.deliveryTimeline,
      can_deliver_to_godown: d.canDeliverToGodown,
      pricing_type: d.pricingType,
      stock_location: d.stockLocation,
      regular_supply: d.regularSupply,
      origin: d.origin,
      how_found: d.howFound,
      additional_message: d.additionalMessage,
      inquiry_type: "seller",
      status: "new",
    })
    .select("id")
    .single();

  if (error) {
    console.error("Supabase seller insert error:", error);
    return { success: false, error: "Failed to submit inquiry. Please try again or call us." };
  }

  try {
    await sendNotificationEmail("seller", parsed.data, row?.id);
  } catch (e) {
    console.error("Email send error (seller):", e);
  }

  return { success: true, id: row?.id };
}

async function sendNotificationEmail(type: "buyer" | "seller", data: any, id?: string | null) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.EMAIL_FROM || COMPANY.email;

  if (!host || !user || !pass) {
    // SMTP not configured — skip sending
    console.log("SMTP not configured — skipping email notification.");
    return;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // true for 465, false for other ports
    auth: {
      user,
      pass,
    },
  });

  const subject = type === "buyer" ? `New Buyer Inquiry — ${data.chemicalName}` : `New Seller Listing — ${data.chemicalName}`;

  const rows: Array<[string, string]> = [];
  // common fields
  rows.push(["Name", data.fullName || ""]);
  rows.push(["Company", data.companyName || ""]);
  rows.push(["Mobile", data.mobile || ""]);
  rows.push(["Email", data.email || ""]);
  rows.push(["Chemical", data.chemicalName || ""]);

  if (type === "buyer") {
    rows.push(["Quantity", `${data.quantity || ""} ${data.quantityUnit || ""}`]);
    rows.push(["Delivery Location", data.deliveryLocation || ""]);
    rows.push(["Budget", data.budgetRange || ""]);
  } else {
    rows.push(["Available Qty", `${data.availableQuantity || ""} ${data.quantityUnit || ""}`]);
    rows.push(["Quoted Price", `${data.quotedPrice || ""} ${data.priceUnit || ""}`]);
    rows.push(["Stock Location", data.stockLocation || ""]);
  }

  const htmlRows = rows.map(([k, v]) => `<tr><td style="padding:6px;border:1px solid #ddd;font-weight:600">${k}</td><td style="padding:6px;border:1px solid #ddd">${v}</td></tr>`).join("");

  const html = `
    <div>
      <p>New ${type === "buyer" ? "buyer inquiry" : "seller listing"} submitted${id ? ` (ID: ${id})` : ""}.</p>
      <table style="border-collapse:collapse;border:1px solid #ddd">${htmlRows}</table>
      <p style="margin-top:12px">View in dashboard or contact the submitter for next steps.</p>
    </div>
  `;

  const to = process.env.NOTIFY_TO || COMPANY.email;

  await transporter.sendMail({
    from,
    to,
    subject,
    html,
  });
}
