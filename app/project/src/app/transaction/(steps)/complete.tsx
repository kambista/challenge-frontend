import { Controller } from "react-hook-form";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BANKS } from "@/entities/bank/mocks";
import { getCurrenciesForOperation } from "@/entities/exchange/utils";
import { SOURCE_FUNDS } from "@/entities/source-fund/mocks";
import { useTransactionQuote } from "@/entities/transaction/transaction.store";
import { AddBankAccountSheet } from "@/features/bank-accounts/components/add-bank-account-sheet";
import { DestinationAccountSelect } from "@/features/transactions/components/destination-account-select";
import { QuoteSummary } from "@/features/transactions/components/quote-summary";
import { useTransactionDetailsForm } from "@/features/transactions/hooks/use-transaction-details-form";
import { Button } from "@/shared/components/base/button";
import { FormField } from "@/shared/components/base/form-field";
import { Text } from "@/shared/components/base/text";
import { HighlightCard } from "@/shared/components/highlight-card";
import { ListSelect } from "@/shared/components/list-select";
import { useBoolean } from "@/shared/hooks/use-boolean";
import { nw } from "@/shared/styles/nw";

const BANK_OPTIONS = BANKS.map((bank) => ({ label: bank.name, value: bank.id }));
const SOURCE_FUND_OPTIONS = SOURCE_FUNDS.map((fund) => ({ label: fund.name, value: fund.id }));

export default function CompleteTransactionScreen() {
  const quote = useTransactionQuote();
  const isAddingAccount = useBoolean();
  const { control, onSubmit, canSubmit, selectDestinationAccount } = useTransactionDetailsForm();

  if (!quote) return null;

  const { destination } = getCurrenciesForOperation(quote.operation);

  return (
    <SafeAreaView className="flex-1 bg-gray-10" edges={["bottom"]}>
      <ScrollView
        contentContainerClassName={nw`grow gap-4 px-6 pb-6 pt-6`}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <QuoteSummary quote={quote} />

        <HighlightCard variant="info">
          Tiempo estimado de espera <Text className={infoHighlightCn}>BCP, Interbank, BanBif, Pichincha:</Text> 15
          minutos. <Text className={infoHighlightCn}>Otros bancos:</Text> 1 día hábil
        </HighlightCard>

        <Controller
          control={control}
          name="originBankId"
          render={({ field, fieldState }) => (
            <FormField label="¿Desde qué banco nos envías tu dinero?" error={fieldState.error?.message}>
              <ListSelect
                title="¿Desde qué banco nos envías tu dinero?"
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

        <Controller
          control={control}
          name="destinationAccountId"
          render={({ field, fieldState }) => (
            <FormField label="¿En qué cuenta deseas recibir tu dinero?" error={fieldState.error?.message}>
              <DestinationAccountSelect
                currency={destination}
                value={field.value || null}
                onValueChange={field.onChange}
                onOpenChange={(open) => !open && field.onBlur()}
                onAddAccount={isAddingAccount.setTrue}
                invalid={!!fieldState.error?.message}
              />
            </FormField>
          )}
        />

        <HighlightCard variant="warning">
          Recuerda que las cuentas deben estar <Text className={warningHighlightCn}>a tu nombre.</Text> Kambista no
          transfiere a <Text className={warningHighlightCn}>cuentas de terceros</Text>
        </HighlightCard>

        <Controller
          control={control}
          name="sourceFundId"
          render={({ field, fieldState }) => (
            <FormField label="Origen de fondos" error={fieldState.error?.message}>
              <ListSelect
                title="Origen de fondos"
                placeholder="Selecciona"
                options={SOURCE_FUND_OPTIONS}
                value={field.value || null}
                onValueChange={field.onChange}
                onOpenChange={(open) => !open && field.onBlur()}
                invalid={!!fieldState.error?.message}
              />
            </FormField>
          )}
        />

        <View className="mt-auto pt-4">
          <Button title="Continuar" disabled={!canSubmit} onPress={onSubmit} />
        </View>
      </ScrollView>

      <AddBankAccountSheet
        visible={isAddingAccount.value}
        onClose={isAddingAccount.setFalse}
        defaultCurrency={destination}
        onSaved={(account) => {
          // An account in the other currency can't receive this transaction, so it is only saved.
          if (account.currency === destination) selectDestinationAccount(account.id);
        }}
      />
    </SafeAreaView>
  );
}

const infoHighlightCn = nw`text-xs font-bold text-blue-dark`;
const warningHighlightCn = nw`text-xs font-bold text-brown-dark`;
