import { SelectRoot } from "@/shared/components/base/select/select-root";
import { SelectContent } from "@/shared/components/base/select/select-content";
import { SelectSheet } from "@/shared/components/base/select/select-sheet";
import { SelectHeader } from "@/shared/components/base/select/select-header";
import { SelectOption } from "@/shared/components/base/select/select-option";
import { SelectTrigger } from "@/shared/components/base/select/select-trigger";

export const Select = Object.assign(SelectRoot, {
  Trigger: SelectTrigger,
  Sheet: SelectSheet,
  Content: SelectContent,
  Header: SelectHeader,
  Option: SelectOption,
});

export { useSelect } from "@/shared/components/base/select/select-root";
export type { SelectProps } from "@/shared/components/base/select/select-root";
