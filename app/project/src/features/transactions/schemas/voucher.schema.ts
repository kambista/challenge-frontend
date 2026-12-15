import * as yup from "yup";

import type { TransactionVoucher } from "@/entities/transaction/types";

export const MAX_VOUCHER_BYTES = 10 * 1024 * 1024;

export const VOUCHER_FILE_TYPES = [
  "image/*",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const voucherSchema = yup.object({
  voucher: yup
    .mixed<TransactionVoucher>()
    .required("Adjunta la constancia de tu transferencia")
    .test("voucher-size", "El archivo supera los 10 Mb", (file) => !file || file.size <= MAX_VOUCHER_BYTES),
});

export type VoucherFormValues = yup.InferType<typeof voucherSchema>;
