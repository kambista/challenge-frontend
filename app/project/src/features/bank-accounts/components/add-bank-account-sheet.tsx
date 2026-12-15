import { Controller, useWatch } from "react-hook-form";
import { useWindowDimensions, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BANK_ACCOUNT_TYPE_NAMES, BANK_ACCOUNT_TYPES } from "@/entities/bank-account/constants";
import type { BankAccount } from "@/entities/bank-account/types";
import { BANKS } from "@/entities/bank/mocks";
import type { Currency } from "@/entities/exchange/types";
import { useAddBankAccountForm } from "@/features/bank-accounts/hooks/use-add-bank-account-form";
import { BottomSheet } from "@/shared/components/base/bottom-sheet";
import { Button } from "@/shared/components/base/button";
import { Checkbox } from "@/shared/components/base/checkbox";
import { FormField } from "@/shared/components/base/form-field";
import { SegmentedControl } from "@/shared/components/base/segmented-control";
import { Text } from "@/shared/components/base/text";
import { TextField } from "@/shared/components/base/text-field";
import { HighlightCard } from "@/shared/components/highlight-card";
import { ListSelect } from "@/shared/components/list-select";
import { nw } from "@/shared/styles/nw";

const BANK_OPTIONS = BANKS.map((bank) => ({ label: bank.name, value: bank.id }));
const ACCOUNT_TYPE_OPTIONS = BANK_ACCOUNT_TYPES.map((type) => ({ label: BANK_ACCOUNT_TYPE_NAMES[type], value: type }));
const CURRENCY_OPTIONS = [
  { label: "Soles", value: "PEN" },
  { label: "Dólares", value: "USD" },
] as const satisfies readonly { label: string; value: Currency }[];

const TITLE_CURRENCY: Record<Currency, string> = { PEN: "soles", USD: "dólares" };

const FOCUSED_FIELD_MARGIN = 24;

type AddBankAccountSheetProps = {
  visible: boolean;
  onClose: () => void;
  defaultCurrency: Currency;
  onSaved?: (account: BankAccount) => void;
};

export function AddBankAccountSheet({ visible, onClose, defaultCurrency, onSaved }: AddBankAccountSheetProps) {
  return (
    <BottomSheet visible={visible} onClose={onClose}>
      {/* The sheet unmounts its content when closed, so every opening starts with an empty form. */}
      <AddBankAccountForm
        defaultCurrency={defaultCurrency}
        onSaved={(account) => {
          onSaved?.(account);
          onClose();
        }}
      />
    </BottomSheet>
  );
}

type AddBankAccountFormProps = {
  defaultCurrency: Currency;
  onSaved: (account: BankAccount) => void;
};

function AddBankAccountForm({ defaultCurrency, onSaved }: AddBankAccountFormProps) {
  const { height } = useWindowDimensions();
  const { bottom: bottomInset } = useSafeAreaInsets();
  const { control, onSubmit, canSubmit } = useAddBankAccountForm({ defaultCurrency, onSaved });
  const currency = useWatch({ control, name: "currency" });

  return (
    <View style={{ maxHeight: height * 0.9 }}>
      <BottomSheet.DragArea>
        <View className="px-4 pt-[30px]">
          <Text className="border-b border-gray-30 px-[6px] pb-6 text-xl font-bold text-secondary">
            Agregar cuenta {TITLE_CURRENCY[currency]}
          </Text>
        </View>
      </BottomSheet.DragArea>
      <KeyboardAwareScrollView
        className="shrink grow-0"
        bottomOffset={FOCUSED_FIELD_MARGIN}
        extraKeyboardSpace={-bottomInset}
        contentContainerClassName={nw`gap-4 px-[22px] pb-6 pt-4`}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text className="pb-1.5 text-secondary">
          La cuenta que registres <Text className="font-bold text-secondary">debe estar a tu nombre</Text> (titular de
          este perfil en Kambista)
        </Text>
        <Controller
          control={control}
          name="type"
          render={({ field, fieldState }) => (
            <FormField label="Tipo de cuenta bancaria" error={fieldState.error?.message}>
              <ListSelect
                title="Tipo de cuenta bancaria"
                placeholder="Selecciona"
                options={ACCOUNT_TYPE_OPTIONS}
                value={field.value ?? null}
                onValueChange={field.onChange}
                onOpenChange={(open) => !open && field.onBlur()}
                invalid={!!fieldState.error?.message}
              />
            </FormField>
          )}
        />

        <Controller
          control={control}
          name="bankId"
          render={({ field, fieldState }) => (
            <FormField label="Entidad financiera" error={fieldState.error?.message}>
              <ListSelect
                title="Entidad financiera"
                placeholder="Selecciona"
                options={BANK_OPTIONS}
                value={field.value || null}
                onValueChange={field.onChange}
                onOpenChange={(open) => !open && field.onBlur()}
                invalid={!!fieldState.error?.message}
              />
            </FormField>
          )}
        />

        <HighlightCard variant="info">
          Operamos en Lima con todos los bancos. Y en provincia con el BCP y cuentas digitales Interbank.
        </HighlightCard>

        <Controller
          control={control}
          name="currency"
          render={({ field }) => (
            <FormField label="Moneda">
              <SegmentedControl options={CURRENCY_OPTIONS} value={field.value} onValueChange={field.onChange} />
            </FormField>
          )}
        />

        <Controller
          control={control}
          name="number"
          render={({ field, fieldState }) => (
            <FormField label="Número de cuenta" error={fieldState.error?.message}>
              <TextField
                placeholder="Escribe tu cuenta de destino"
                keyboardType="number-pad"
                invalid={!!fieldState.error?.message}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
              />
            </FormField>
          )}
        />

        <Controller
          control={control}
          name="alias"
          render={({ field, fieldState }) => (
            <FormField label="Ponle nombre a tu cuenta" error={fieldState.error?.message}>
              <TextField
                placeholder="Escribe un alias"
                invalid={!!fieldState.error?.message}
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
              />
            </FormField>
          )}
        />

        <Controller
          control={control}
          name="isOwnAccount"
          render={({ field }) => (
            <Checkbox checked={field.value} onCheckedChange={field.onChange} label="Declaro que esta cuenta es mía" />
          )}
        />

        <Button title="Guardar cuenta" className="mt-8" disabled={!canSubmit} onPress={onSubmit} />
      </KeyboardAwareScrollView>
    </View>
  );
}
