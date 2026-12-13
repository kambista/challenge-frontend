import { nw } from "@/shared/styles/nw";
import { cn } from "@/shared/utils/cn";
import type { ReactNode } from "react";
import { ScrollView } from "react-native";

type SelectContentProps = {
  className?: string;
  children: ReactNode;
};

export function SelectContent({ className, children }: SelectContentProps) {
  return (
    <ScrollView
      className="shrink grow-0"
      contentContainerClassName={cn(nw`py-[5px]`, className)}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}
