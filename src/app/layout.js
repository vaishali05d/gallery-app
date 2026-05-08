import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata = {
  title: "PhotoVault — Your Personal Gallery",
  description: "Store, organize, and relive your memories",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geist.variable} antialiased`} style={{ backgroundColor: "#f0f7fa" }} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
