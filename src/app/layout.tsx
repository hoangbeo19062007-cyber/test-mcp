import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Everflow - Giải pháp Chuyển đổi số toàn diện",
  description: "Cung cấp các giải pháp công nghệ tiên tiến, xây dựng phần mềm, ứng dụng di động và hệ thống quản trị giúp doanh nghiệp tối ưu hóa quy trình.",
  keywords: ["Everflow", "Chuyển đổi số", "Phần mềm", "Web", "Mobile App", "Marketing Automation"],
  openGraph: {
    title: "Everflow - Giải pháp Chuyển đổi số toàn diện",
    description: "Cung cấp các giải pháp công nghệ tiên tiến giúp doanh nghiệp tối ưu hóa quy trình.",
    url: "https://everflow.vn",
    siteName: "Everflow",
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
