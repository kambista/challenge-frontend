import * as yup from "yup";

import { documentRules } from "@/entities/document/rules";
import type { DocumentType } from "@/entities/document/types";

const NUMBER_MESSAGES: Record<DocumentType, string> = {
  dni: "El DNI debe tener 8 dígitos",
  ce: "El CE debe tener 9 dígitos",
  passport: "El pasaporte debe tener de 8 a 15 caracteres",
};

export const documentValidation = {
  type: yup.string().required("Selecciona el tipo"),
  number: yup
    .string()
    .trim()
    .required("Ingresa tu número de documento")
    .test("document-number", function (value) {
      const type: string = this.parent.documentType;
      if (!documentRules.isDocumentType(type) || documentRules.isValidNumber(type, value)) return true;
      return this.createError({ message: NUMBER_MESSAGES[type] });
    }),
};
