import { createContext, type ReactNode, useContext } from "react";

import { useBoolean } from "@/shared/hooks/use-boolean";

type SelectContextValue = {
  value: string | null;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  select: (value: string) => void;
};

const SelectContext = createContext<SelectContextValue | null>(null);

export function useSelect() {
  const context = useContext(SelectContext);
  if (!context) throw new Error("Select parts must be rendered inside <Select>.");
  return context;
}

export type SelectProps = {
  value: string | null;
  onValueChange: (value: string) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
};

export function SelectRoot({ value, onValueChange, open: controlledOpen, onOpenChange, children }: SelectProps) {
  const ownOpen = useBoolean();
  const isOpen = controlledOpen ?? ownOpen.value;

  // The native sheet also reports its own dismissal, so repeated calls must not notify twice.
  const setOpen = (next: boolean) => {
    if (next === isOpen) return;
    if (controlledOpen === undefined) ownOpen.setValue(next);
    onOpenChange?.(next);
  };

  const contextValue: SelectContextValue = {
    value,
    isOpen,
    open: () => setOpen(true),
    close: () => setOpen(false),
    select: (next) => {
      onValueChange(next);
      setOpen(false);
    },
  };

  return <SelectContext.Provider value={contextValue}>{children}</SelectContext.Provider>;
}
