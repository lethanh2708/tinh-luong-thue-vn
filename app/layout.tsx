import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CHANNEL } from "@/lib/channel";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(CHANNEL.siteUrl),
  applicationName: CHANNEL.name,
  title: {
    default: `${CHANNEL.name} — tính lương, thuế và chuyện tiền bạc đời thường`,
    template: `%s | ${CHANNEL.name}`,
  },
  description: `Trang chính thức của ${CHANNEL.name}: tính lương Gross sang Net, thuế TNCN, thuế hộ kinh doanh, lương tối thiểu vùng và thư viện video.`,
  icons: {
    icon: "/logo.png",
  },
  verification: {
    google: "SLRQDEV8m99GWhMmlzAyKvftHkeReiw_fAgDHz4LPG4",
  },
  other: {
    "google-adsense-account": "ca-pub-9768397948479783",
  },
  openGraph: {
    locale: "vi_VN",
    type: "website",
    siteName: CHANNEL.name,
    title: CHANNEL.name,
    description: CHANNEL.tagline,
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary",
    title: CHANNEL.name,
    description: CHANNEL.tagline,
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnam.variable}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9768397948479783"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <Header />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
