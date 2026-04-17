import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/providers/theme-provider";
import LayoutWrapper from "@/providers/layout-wrapper";
import localFont from "next/font/local";

const satoshi = localFont({
  src: [
    { path: "../../public/fonts/satoshi/Satoshi-Light.woff2", weight: "300" },
    { path: "../../public/fonts/satoshi/Satoshi-Regular.woff2", weight: "400" },
    { path: "../../public/fonts/satoshi/Satoshi-Medium.woff2", weight: "500" },
    { path: "../../public/fonts/satoshi/Satoshi-Bold.woff2", weight: "700" },
    { path: "../../public/fonts/satoshi/Satoshi-Black.woff2", weight: "900" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mistercom",
  description: "Modern Product Engineering Studio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${satoshi.className} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <LayoutWrapper>{children}</LayoutWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
