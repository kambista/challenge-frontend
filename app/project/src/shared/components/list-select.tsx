import { Select } from "@/shared/components/base/select";

export type ListSelectOption = {
  label: string;
  value: string;
};

type ListSelectProps = {
  options: readonly ListSelectOption[];
  value: string | null;
  onValueChange: (value: string) => void;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  placeholder?: string;
  invalid?: boolean;
  disabled?: boolean;
  className?: string;
};

export function ListSelect({
  options,
  value,
  onValueChange,
  onOpenChange,
  title,
  placeholder,
  invalid,
  disabled,
  className,
}: ListSelectProps) {
  const selected = options.find((option) => option.value === value);

  return (
    <Select value={value} onValueChange={onValueChange} onOpenChange={onOpenChange}>
      <Select.Trigger
        label={selected?.label}
        placeholder={placeholder}
        invalid={invalid}
        disabled={disabled}
        className={className}
      />
      <Select.Sheet>
        {title && <Select.Header>{title}</Select.Header>}
        <Select.Content>
          {options.map((option) => (
            <Select.Option key={option.value} value={option.value} label={option.label} />
          ))}
        </Select.Content>
      </Select.Sheet>
    </Select>
  );
}
