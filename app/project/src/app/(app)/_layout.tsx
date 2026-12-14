import { Tabs } from "expo-router";
import type { ComponentType } from "react";

import type { IconProps } from "@/shared/components/icons/create-icon";
import { CreditCardIcon } from "@/shared/components/icons/credit-card-icon";
import { ExchangeIcon } from "@/shared/components/icons/exchange-icon";
import { KoinsIcon } from "@/shared/components/icons/koins-icon";
import { PersonIcon } from "@/shared/components/icons/person-icon";
import { RecordDocumentIcon } from "@/shared/components/icons/record-document-icon";
import { TabBar } from "@/shared/components/tab-bar";

const TABS: { name: string; title: string; Icon: ComponentType<IconProps> }[] = [
  { name: "index", title: "Inicio", Icon: ExchangeIcon },
  { name: "history", title: "Historial", Icon: RecordDocumentIcon },
  { name: "accounts", title: "Cuentas", Icon: CreditCardIcon },
  { name: "koins", title: "Koins", Icon: KoinsIcon },
  { name: "profile", title: "Perfil", Icon: PersonIcon },
];

export default function Layout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
      {TABS.map(({ name, title, Icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ focused }) => <Icon className={focused ? "text-secondary" : "text-gray-40"} />,
          }}
        />
      ))}
    </Tabs>
  );
}
