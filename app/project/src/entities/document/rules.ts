import type { DocumentType } from "@/entities/document/types";

const NUMBER_PATTERNS: Record<DocumentType, RegExp> = {
  dni: /^\d{8}$/,
  ce: /^\d{9}$/,
  passport: /^[a-zA-Z0-9]{8,15}$/,
};

export const documentRules = {
  isDocumentType: (value: string): value is DocumentType => Object.hasOwn(NUMBER_PATTERNS, value),
  isValidNumber: (type: DocumentType, value: string) => NUMBER_PATTERNS[type].test(value),
};
