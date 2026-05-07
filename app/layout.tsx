import type { Metadata } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import DisclaimerBanner from "@/components/DisclaimerBanner";

export const metadata: Metadata = {
  title: "薬ナビ - 市販薬・相互作用情報",
  description: "症状から市販薬の一般情報を調べたり、食べ物と薬の相互作用を確認できるアプリです",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col bg-gray-50">
        <DisclaimerBanner />
        <main className="flex-1 pb-24">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
