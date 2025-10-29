import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CvProvider } from "./(context)/CvContext";
import ThemeProvider from "./(components)/ThemeProvider";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI CV Builder",
  description: "Build your perfect CV with the help of AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CvProvider>
          <ThemeProvider>
            {children}
            <Toaster position="bottom-right" />
          </ThemeProvider>
        </CvProvider>
      </body>
    </html>
  );
}
