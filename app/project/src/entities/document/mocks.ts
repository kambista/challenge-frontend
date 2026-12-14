import type { DocumentType } from "@/entities/document/types";

// TODO: temporal mock: swap with the catalogs from the api.
export const DOCUMENT_TYPE_OPTIONS: { label: string; value: DocumentType }[] = [
  { label: "DNI", value: "dni" },
  { label: "CE", value: "ce" },
  { label: "Pasaporte", value: "passport" },
];
