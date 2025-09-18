"use client";
import { cn } from "@/@lib/utils";
import { NavLink } from "@mantine/core";
import { IconFileUpload, IconQrcode } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export type Link = {
  label: string;
  href: string;
  icon: React.ComponentType;
};

interface NavLinksProps {
  onPathChange: (label: string) => void;
}
const paths = [
  {
    label: "Importar estudiantes",
    href: "/",
    icon: IconFileUpload
  },
  {
    label: "Plantillas para códigos QR",
    href: "/qr-templates",
    icon: IconQrcode
  }
];
export default function NavLinks({ onPathChange }: NavLinksProps) {
  const pathname = usePathname();
  const handleLinkChange = (label: string) => {
    onPathChange(label);
  };

  useEffect(() => {
    const currentPath = paths.find((path) => path.href === pathname);
    if (currentPath) {
      onPathChange(currentPath.label);
    }
  }, [pathname]);

  return (
    <>
      {paths.map((path) => {
        return (
          <NavLink
            leftSection={<path.icon size={20} />}
            variant="light"
            component={Link}
            key={path.label}
            label={path.label}
            href={path.href}
            onClick={() => handleLinkChange(path.label)}
            className={cn("mt-2 rounded-lg uppercase")}
          />
        );
      })}
    </>
  );
}
