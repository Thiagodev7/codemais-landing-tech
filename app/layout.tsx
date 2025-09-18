import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "codemais — engenharia de software+",
  description: "Landing de tecnologia com animações, UX moderna e muita performance.",
  themeColor: "#0B1016",
  openGraph: { title: "codemais — engenharia de software+", images: ["/og.png"] }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br" className="dark">
      <body>{children}</body>
    </html>
  );
}
