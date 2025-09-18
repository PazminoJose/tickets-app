"use client";
import ColorSchemeManager from "@/@components/ColorSchema/ColorSchemeManager";
import { MantineProvider } from "@mantine/core";
import { Toaster } from "sonner";

interface ProvidersProps {
  children: React.ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <MantineProvider>
      <ColorSchemeManager />
      <Toaster richColors position="bottom-center" />
      {children}
    </MantineProvider>
  );
}
