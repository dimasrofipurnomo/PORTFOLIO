import type { Metadata } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { MobileHeader, MobileNav } from "@/components/layout/MobileNav";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/BackToTop";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import "../globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const { locale } = resolvedParams;
  const t = await getTranslations({ locale, namespace: "Metadata.home" });

  return {
    title: t("title"),
    description: t("description"),
    icons: {
      icon: "/dimas_profile.png",
      shortcut: "/dimas_profile.png",
      apple: "/dimas_profile.png",
    },
    metadataBase: new URL("https://www.dimasrofi.my.id"),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        id: "/id",
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `https://www.dimasrofi.my.id/${locale}`,
      siteName: "Dimas Rofi' Purnomo",
      images: [
        {
          url: "/dimas_profile.png",
          width: 1200,
          height: 630,
          alt: "Dimas Rofi' Purnomo",
        },
      ],
      locale: locale === "id" ? "id_ID" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["/dimas_profile.png"],
    },
  };
}


interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const resolvedParams = await params;
  const { locale } = resolvedParams;
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${geistMono.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {/* Desktop Fixed Header */}
            <Navbar />

            {/* Mobile Fixed Header */}
            <MobileHeader />

            {/* Page content container with responsive padding to prevent overlap with fixed navbars */}
            <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 pt-14 pb-16 md:pt-16 md:pb-0">
              {children}
            </main>

            {/* Footer */}
            <Footer />

            {/* Mobile Fixed Bottom Navigation */}
            <MobileNav />

            {/* Back to top button */}
            <BackToTop />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>

      <GoogleAnalytics gaId="G-VFFTWGSY5B" />
      
    </html>
  );
}
