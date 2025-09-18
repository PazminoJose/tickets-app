import AppLayout from "@/@components/AppLayout/AppLayout";
import Providers from "@/@providers/Providers";
import { mantineHtmlProps } from "@mantine/core";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ticket App",
  description: "An app to manage tickets"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <body>
        <Providers>
          <AppLayout>{children}</AppLayout>
        </Providers>
      </body>
    </html>
  );
}
