import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import DisclaimerBanner from "@/components/DisclaimerBanner";

const notoSansJP = Noto_Sans_JP({
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "薬ナビ - 市販薬・相互作用チェック",
  description: "症状から市販薬を探す・食べ物や薬の相互作用を確認できる無料アプリ。風邪・痛み・胃腸・アレルギーに対応。",
  keywords: ["市販薬", "薬", "相互作用", "症状", "ドラッグストア", "OTC"],
  openGraph: {
    title: "薬ナビ - 市販薬・相互作用チェック",
    description: "症状から市販薬を探す・食べ物や薬の相互作用を確認できる無料アプリ",
    locale: "ja_JP",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-gray-50 font-sans">
        <DisclaimerBanner />
        <main className="flex-1 pb-safe">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
