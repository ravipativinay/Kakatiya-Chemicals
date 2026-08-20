"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, Loader2 } from "lucide-react";
import {
  sellerInquirySchema,
  type SellerInquiryForm,
} from "@/lib/validations";
import {
  COMPANY,
  INDIAN_STATES,
  QUANTITY_UNITS,
  PACKAGING_OPTIONS,
  PAYMENT_TERMS,
  COMPANY_TYPES,
  HOW_FOUND_OPTIONS,
} from "@/lib/constants";
import { getChemicalNames } from "@/lib/chemicals";
import { submitSellerInquiry } from "@/app/actions/inquiries";
import { cn } from "@/lib/utils";
import supabase from "@/lib/browserSupabase";

export function SellerForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SellerInquiryForm>({
    resolver: zodResolver(sellerInquirySchema),
    defaultValues: {
      state: "Telangana",
      coaAvailable: "yes",
      priceNegotiable: "yes",
      packaging: [],
    },
  });

  type FileItem = { file: File; status: "pending" | "uploading" | "uploaded" | "failed"; url?: string; error?: string };

  const [fileItems, setFileItems] = useState<FileItem[]>([]);

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
  const ALLOWED_TYPES = ["application/pdf", "image/png", "image/jpeg", "image/webp"];

  const onFileChange = (files: FileList | null) => {
    if (!files) return;
    const items: FileItem[] = [];
    for (const f of Array.from(files)) {
      if (f.size > MAX_FILE_SIZE) {
        items.push({ file: f, status: "failed", error: "File too large (max 10MB)" });
        continue;
      }
      if (!ALLOWED_TYPES.includes(f.type)) {
        items.push({ file: f, status: "failed", error: "Unsupported file type" });
        continue;
      }
      items.push({ file: f, status: "pending" });
    }
    setFileItems((s) => [...s, ...items]);
  };

  const uploadFiles = async () => {
    const uploadedUrls: string[] = [];
    for (let i = 0; i < fileItems.length; i++) {
      const item = fileItems[i];
      if (item.status === "uploaded") {
        if (item.url) uploadedUrls.push(item.url);
        continue;
      }
      if (item.status === "failed") continue;
      setFileItems((prev) => prev.map((p, idx) => (idx === i ? { ...p, status: "uploading" } : p)));
      try {
        const key = `inquiries/seller/${Date.now()}_${crypto.randomUUID()}_${item.file.name}`;
        const { error: upErr } = await supabase.storage.from("inquiries").upload(key, item.file);
        if (upErr) throw upErr;
        uploadedUrls.push(key);
        setFileItems((prev) => prev.map((p, idx) => (idx === i ? { ...p, status: "uploaded", url: key } : p)));
      } catch (e: any) {
        setFileItems((prev) => prev.map((p, idx) => (idx === i ? { ...p, status: "failed", error: e?.message ?? String(e) } : p)));
        throw e;
      }
    }
    return uploadedUrls;
  };

  const onSubmit = async (data: SellerInquiryForm) => {
    setServerError("");
    if (result.success) {
      setSubmitted(true);
    } else {
      setServerError(result.error);
    }
  };


  if (submitted) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
        <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
        <h3 className="mt-4 font-display text-2xl font-bold text-green-900">
          Listing Submitted Successfully!
        </h3>
        <p className="mt-2 text-green-700">
          Our team will review your offer and contact you within 2 hours.
        </p>
        <p className="mt-4 text-sm text-green-600">
          For urgent listings, call us at{" "}
          <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="font-semibold underline">
            {COMPANY.phone}
          </a>
        </p>
      </div>
    );
  }

  const chemicalNames = getChemicalNames();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
      {serverError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <fieldset className="space-y-6">
        <legend className="font-display text-lg font-semibold text-slate-900">
          1. Contact &amp; Company Details
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="form-label">Full Name *</label>
            <input {...register("fullName")} className="form-input" placeholder="Your full name" />
            {errors.fullName && <p className="form-error">{errors.fullName.message}</p>}
          </div>
          <div>
            <label className="form-label">Company Name *</label>
            <input {...register("companyName")} className="form-input" placeholder="Company name" />
            {errors.companyName && <p className="form-error">{errors.companyName.message}</p>}
          </div>
          <div>
            <label className="form-label">Company Type *</label>
            <select {...register("companyType")} className="form-select">
              <option value="">Select type</option>
              {COMPANY_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {errors.companyType && <p className="form-error">{errors.companyType.message}</p>}
          </div>
          <div>
            <label className="form-label">Mobile Number *</label>
            <input {...register("mobile")} className="form-input" placeholder="9876543210" />
            {errors.mobile && <p className="form-error">{errors.mobile.message}</p>}
          </div>
          <div>
            <label className="form-label">Email *</label>
            <input {...register("email")} type="email" className="form-input" placeholder="you@company.com" />
            {errors.email && <p className="form-error">{errors.email.message}</p>}
          </div>
          <div>
            <label className="form-label">City *</label>
            <input {...register("city")} className="form-input" placeholder="City" />
            {errors.city && <p className="form-error">{errors.city.message}</p>}
          </div>
          <div>
            <label className="form-label">State *</label>
            <select {...register("state")} className="form-select">
              {INDIAN_STATES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label">Pincode *</label>
            <input {...register("pincode")} className="form-input" placeholder="500081" maxLength={6} />
            {errors.pincode && <p className="form-error">{errors.pincode.message}</p>}
          </div>
          <div>
            <label className="form-label">GST Number</label>
            <input {...register("gstNumber")} className="form-input" placeholder="Optional" />
          </div>
          <div>
            <label className="form-label">Factory / Warehouse Location</label>
            <input {...register("warehouseLocation")} className="form-input" placeholder="Where stock is located" />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="font-display text-lg font-semibold text-slate-900">
          2. Product Offered
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="form-label">Chemical Name *</label>
            <input
              {...register("chemicalName")}
              className="form-input"
              placeholder="e.g. DMF, Methanol, Toluene"
              list="seller-chemical-list"
            />
            <datalist id="seller-chemical-list">
              {chemicalNames.map((n) => (
                <option key={n} value={n} />
              ))}
            </datalist>
            {errors.chemicalName && <p className="form-error">{errors.chemicalName.message}</p>}
          </div>
          <div>
            <label className="form-label">CAS Number</label>
            <input {...register("casNumber")} className="form-input" placeholder="e.g. 68-12-2" />
          </div>
          <div>
            <label className="form-label">Available Quantity *</label>
            <input {...register("availableQuantity")} className="form-input" placeholder="e.g. 5" />
            {errors.availableQuantity && <p className="form-error">{errors.availableQuantity.message}</p>}
          </div>
          <div>
            <label className="form-label">Quantity Unit *</label>
            <select {...register("quantityUnit")} className="form-select">
              <option value="">Select unit</option>
              {QUANTITY_UNITS.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
            {errors.quantityUnit && <p className="form-error">{errors.quantityUnit.message}</p>}
          </div>
          <div>
            <label className="form-label">Purity / Grade *</label>
            <input {...register("purityGrade")} className="form-input" placeholder="e.g. 99.5% AR Grade" />
            {errors.purityGrade && <p className="form-error">{errors.purityGrade.message}</p>}
          </div>
          <div>
            <label className="form-label">COA Available? *</label>
            <select {...register("coaAvailable")} className="form-select">
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
          <div>
            <label className="form-label">Manufacturing / Batch Date</label>
            <input {...register("batchDate")} className="form-input" placeholder="e.g. Jan 2026" />
          </div>
          <div>
            <label className="form-label">Shelf Life / Expiry</label>
            <input {...register("shelfLife")} className="form-input" placeholder="e.g. 24 months" />
          </div>
          <div>
            <label className="form-label">Minimum Order Quantity (MOQ)</label>
            <input {...register("moq")} className="form-input" placeholder="e.g. 1 MT" />
          </div>
          <div className="sm:col-span-2">
            <label className="form-label">Specifications *</label>
            <textarea
              {...register("specifications")}
              rows={3}
              className="form-input"
              placeholder="Assay %, moisture, color, impurities, etc."
            />
            {errors.specifications && <p className="form-error">{errors.specifications.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <label className="form-label">Packaging Available *</label>
            <div className="mt-2 flex flex-wrap gap-3">
              {PACKAGING_OPTIONS.map((pkg) => (
                <label key={pkg} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    value={pkg}
                    {...register("packaging")}
                    className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                  {pkg}
                </label>
              ))}
            </div>
            {errors.packaging && <p className="form-error">{errors.packaging.message}</p>}
            <div className="mt-4">
              <label className="form-label">Upload Documents (COA / MSDS / TDS)</label>
              <input
                type="file"
                multiple
                accept="application/pdf,image/*"
                onChange={(e) => onFileChange(e.target.files)}
                className="mt-2"
              />
              {fileItems.length > 0 && (
                <div className="mt-2 space-y-2">
                  {fileItems.map((it, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-medium">{it.file.name}</div>
                        <div className="text-xs text-slate-500">{(it.file.size / 1024 / 1024).toFixed(2)} MB</div>
                        {it.error && <div className="text-xs text-red-600">{it.error}</div>}
                      </div>
                      <div className="text-sm">
                        {it.status === "pending" && <span className="text-slate-600">Pending</span>}
                        {it.status === "uploading" && <span className="text-blue-600">Uploading...</span>}
                        {it.status === "uploaded" && <a href={it.url} target="_blank" rel="noreferrer" className="text-green-600 underline">View</a>}
                        {it.status === "failed" && <span className="text-red-600">Failed</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="font-display text-lg font-semibold text-slate-900">
          3. Pricing &amp; Terms
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="form-label">Your Quoted Price *</label>
            <input {...register("quotedPrice")} className="form-input" placeholder="e.g. 85" />
            {errors.quotedPrice && <p className="form-error">{errors.quotedPrice.message}</p>}
          </div>
          <div>
            <label className="form-label">Price Per Unit *</label>
            <select {...register("priceUnit")} className="form-select">
              <option value="">Select</option>
              <option value="per kg">Per kg</option>
              <option value="per litre">Per Litre</option>
              <option value="per MT">Per MT (Tonne)</option>
              <option value="per drum">Per Drum</option>
            </select>
            {errors.priceUnit && <p className="form-error">{errors.priceUnit.message}</p>}
          </div>
          <div>
            <label className="form-label">Price Valid Until</label>
            <input {...register("priceValidUntil")} type="date" className="form-input" />
          </div>
          <div>
            <label className="form-label">Price Negotiable? *</label>
            <select {...register("priceNegotiable")} className="form-select">
              <option value="yes">Yes</option>
              <option value="no">No, fixed price</option>
            </select>
          </div>
          <div>
            <label className="form-label">Payment Terms Offered</label>
            <select {...register("paymentTerms")} className="form-select">
              <option value="">Select</option>
              {PAYMENT_TERMS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label">Delivery Timeline *</label>
            <input {...register("deliveryTimeline")} className="form-input" placeholder="e.g. Immediate, 7 days" />
            {errors.deliveryTimeline && <p className="form-error">{errors.deliveryTimeline.message}</p>}
          </div>
          <div>
            <label className="form-label">Can Deliver to Our Godown?</label>
            <select {...register("canDeliverToGodown")} className="form-select">
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No, ex-factory only</option>
            </select>
          </div>
          <div>
            <label className="form-label">Pricing Type</label>
            <select {...register("pricingType")} className="form-select">
              <option value="">Select</option>
              <option value="Ex-Factory">Ex-Factory</option>
              <option value="FOR Destination">FOR Destination</option>
              <option value="CIF">CIF</option>
            </select>
          </div>
          <div>
            <label className="form-label">Stock Location *</label>
            <input {...register("stockLocation")} className="form-input" placeholder="City where material is" />
            {errors.stockLocation && <p className="form-error">{errors.stockLocation.message}</p>}
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="font-display text-lg font-semibold text-slate-900">
          4. Additional Information
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="form-label">Regular Supply Possible?</label>
            <input {...register("regularSupply")} className="form-input" placeholder="e.g. Yes, 10 MT/month" />
          </div>
          <div>
            <label className="form-label">Import / Domestic</label>
            <select {...register("origin")} className="form-select">
              <option value="">Select</option>
              <option value="Domestic">Domestic (Indian)</option>
              <option value="Import">Imported</option>
              <option value="Both">Both Available</option>
            </select>
          </div>
          <div>
            <label className="form-label">How did you find us?</label>
            <select {...register("howFound")} className="form-select">
              <option value="">Select</option>
              {HOW_FOUND_OPTIONS.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="form-label">Additional Message</label>
            <textarea
              {...register("additionalMessage")}
              rows={4}
              className="form-input"
              placeholder="Any other details about your offer..."
            />
          </div>
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn("btn-primary w-full py-4 text-base", isSubmitting && "opacity-70")}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Seller Listing"
        )}
      </button>
    </form>
  );
}
