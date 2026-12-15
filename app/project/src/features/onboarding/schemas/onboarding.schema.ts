import * as yup from "yup";

import { documentValidation } from "@/entities/document/validation";
import { userValidation } from "@/entities/user/validation";

const mustAccept = (message: string) => yup.boolean().required().oneOf([true], message);

export const onboardingSchema = yup.object({
  fullName: userValidation.fullName,
  documentType: documentValidation.type,
  documentNumber: documentValidation.number,
  phone: userValidation.phone,
  birthDate: userValidation.birthDate,
  previousExchangePlace: yup.string().default(""),
  acceptedTerms: mustAccept("Acepta los términos y condiciones"),
  acceptedPrivacy: mustAccept("Acepta la política de tratamiento de datos"),
});

export type OnboardingFormValues = yup.InferType<typeof onboardingSchema>;
