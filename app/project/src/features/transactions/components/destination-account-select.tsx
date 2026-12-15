import { useRef } from "react";
import { Pressable, View } from "react-native";

import { getBankAlias } from "@/entities/bank/utils";
import { useBankAccounts } from "@/entities/bank-account/bank-account.store";
import { maskAccountNumber } from "@/entities/bank-account/utils";
import type { Currency } from "@/entities/exchange/types";
import { Select, useSelect } from "@/shared/components/base/select";
import { Text } from "@/shared/components/base/text";
import { AddSquareIcon } from "@/shared/components/icons/add-square-icon";
import { nw } from "@/shared/styles/nw";
import { cn } from "@/shared/utils/cn";

type DestinationAccountSelectProps = {
  /** Only the accounts in this currency can receive the transaction. */
  currency: Currency;
  value: string | null;
  onValueChange: (accountId: string) => void;
  onOpenChange?: (open: boolean) => void;
  /** Runs once the list has closed, so the caller can open its own add-account sheet. */
  onAddAccount: () => void;
  invalid?: boolean;
};

export function DestinationAccountSelect({
  currency,
  value,
  onValueChange,
  onOpenChange,
  onAddAccount,
  invalid,
}: DestinationAccountSelectProps) {
  const accounts = useBankAccounts(currency);
  const selected = accounts.find((account) => account.id === value);
  // Two modals can't be on screen at once on iOS, so the add-account sheet waits for this list to close.
  const addAccountRequested = useRef(false);

  const handleClosed = () => {
    if (!addAccountRequested.current) return;
    addAccountRequested.current = false;
    onAddAccount();
  };

  return (
    <Select value={value} onValueChange={onValueChange} onOpenChange={onOpenChange}>
      <Select.Trigger
        label={selected && `${selected.alias} - ${getBankAlias(selected.bankId)}`}
        placeholder="Selecciona"
        invalid={invalid}
      />
      <Select.Sheet onClosed={handleClosed}>
        <Select.Header>Selecciona tu cuenta destino</Select.Header>
        <Select.Content>
          {accounts.map((account) => (
            <Select.Option
              key={account.id}
              value={account.id}
              accessibilityLabel={`${account.alias}, ${getBankAlias(account.bankId)}, ${account.currency}`}
            >
              {({ selected: isSelected }) => (
                <View className="mx-4 gap-1 border-b border-gray-30 px-5 py-3">
                  <Text className={cn(nw`text-secondary`, isSelected && nw`font-semibold`)}>
                    {account.alias} - {getBankAlias(account.bankId)} - {account.currency}
                  </Text>
                  <Text className="text-xs text-gray-60">{maskAccountNumber(account.number)}</Text>
                </View>
              )}
            </Select.Option>
          ))}
          <AddAccountAction
            onPress={() => {
              addAccountRequested.current = true;
            }}
          />
        </Select.Content>
      </Select.Sheet>
    </Select>
  );
}

function AddAccountAction({ onPress }: { onPress: () => void }) {
  const { close } = useSelect();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        onPress();
        close();
      }}
      className="mx-4 flex-row items-center gap-4 px-5 py-4"
    >
      <AddSquareIcon size={32} />
      <Text className="text-secondary">Agregar cuenta</Text>
    </Pressable>
  );
}
