import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { sfMono, sfPro } from "@/lib/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Dreamers Hub",
  description:
    "A hub for dreamers to post what they've built and test their designs in the real world.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sfPro.variable} ${sfMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
