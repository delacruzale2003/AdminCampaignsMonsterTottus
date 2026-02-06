import {
  
  IconHome,
  IconList,
  
  IconGift,
  IconBuildingStore

} from "@tabler/icons-react";

import { FloatingDock } from "./ui/floating-dock";

export function FloatingDockDemo() {
  const links = [
    {
      title: "Home",
      icon: (
        <IconHome className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/",
    },

    {
      title: "Tiendas",
      icon: (
        <IconBuildingStore className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/tiendas",
    },
    {
      title: "Registros",
      icon: (
        <IconList className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "/registros",
    },
    
    {
      title: "Entrega Premio",
      icon: (
        <IconGift className="h-full w-full text-neutral-800 dark:text-neutral-800" />
      ),
      href: "/entrega-premio",
    }
  ];

  return (
  <div className="fixed bottom-4 left-0 right-0 flex items-center justify-center z-50">
    <FloatingDock
      mobileClassName="translate-y-0" // ajusta según tu diseño
      items={links}
    />
  </div>
  );
}
