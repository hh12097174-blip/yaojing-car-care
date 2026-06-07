import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "曜净汽车洗护 | 精洗 · 镀膜 · 内饰深度养护",
  description: "曜净汽车洗护提供精致洗车、内饰深度清洁、漆面养护、玻璃镀膜和会员预约服务。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
