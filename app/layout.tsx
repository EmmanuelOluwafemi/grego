import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { ConvexClientProvider } from "@/providers/convex-client-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { ReduxProvider } from "@/redux/provider";
import { profileQuery } from "@/query/config";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Coderabit - AI-Powered Code Reviews",
    template: "%s | Coderabit",
  },
  description: "Cut code review time & bugs in half. Instantly. Supercharge your team to ship faster with the most advanced AI code reviews.",
  keywords: ["code review", "AI", "developer tools", "code quality", "software development"],
  authors: [{ name: "Coderabit" }],
  icons: {
    icon: "/convex.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Coderabit - AI-Powered Code Reviews",
    description: "Cut code review time & bugs in half. Instantly.",
    siteName: "Coderabit",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coderabit - AI-Powered Code Reviews",
    description: "Cut code review time & bugs in half. Instantly.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const rawProfile = await profileQuery();

  const profile = rawProfile ? rawProfile._valueJSON : null;

  return (
    <html lang="en" className={inter.variable}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ConvexClientProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <ReduxProvider preloadedState={{ profile: { currentUser: profile } }}>{children}</ReduxProvider>
          </ThemeProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
