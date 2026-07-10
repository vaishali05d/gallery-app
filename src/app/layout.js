import { Instrument_Serif } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  title: "PhotoVault — Your Personal Gallery",
  description: "Store, organize, and relive your memories",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${instrumentSerif.variable} antialiased`} style={{ backgroundColor: "#f0f7fa" }} suppressHydrationWarning>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
