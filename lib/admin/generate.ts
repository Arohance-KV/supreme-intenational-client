import { useMutation } from '@tanstack/react-query';
import { adminFetch } from './api';

// SuperAdmin catalogue/quotation generation with per-product additional-charge options.
// Docs are not persisted server-side, so the result is just a PDF URL.

// Shown per product as its own line (not added to the product price);
// gstInclusive → "(incl. GST)", otherwise "+ GST".
export interface AdditionalCharge {
  label: string;
  amount: number;
  gstInclusive: boolean;
}

export interface ProductVariant {
  label: string;
  price: number;
}

interface GenerateBody {
  productIds: string[];
  charges: AdditionalCharge[];
  variants: Record<string, ProductVariant[]>;
  prices?: Record<string, number>; // per-document offer price by productId; never saved to the product
  salesContactId?: string; // admin id whose phone is printed next to the office number
}

export interface CatalogueResult {
  pdfUrl: string;
  catalogueNumber: string;
}

export interface QuotationResult {
  pdfUrl: string;
  quotationNumber: string;
}

export function useAdminGenerateCatalogue() {
  return useMutation<CatalogueResult, Error, GenerateBody>({
    mutationFn: (body) =>
      adminFetch<CatalogueResult>('/admin/generate/catalogue', { method: 'POST', body }),
  });
}

export function useAdminGenerateQuotation() {
  return useMutation<QuotationResult, Error, GenerateBody>({
    mutationFn: (body) =>
      adminFetch<QuotationResult>('/admin/generate/quotation', { method: 'POST', body }),
  });
}
