import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Billing Validator",
  description:
    "AI-powered billing validation — detect rate mismatches, overbilling, and missing data in seconds.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <noscript>
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80">
            <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-xl">
              <p className="text-lg font-semibold text-slate-900">
                JavaScript is required
              </p>
              <p className="mt-2 text-slate-500">
                Please enable JavaScript in your browser to use Billing
                Validator.
              </p>
            </div>
          </div>
        </noscript>
        {children}
      </body>
    </html>
  );
}
