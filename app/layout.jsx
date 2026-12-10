import "./globals.css";

export const metadata = {
  title: "RoofCoat Leads for East Coast Renewable",
  description: "Commercial roof restoration inquiries for East Coast Renewable: pricing and expectations for North and South Carolina.",
  robots: { index: false, follow: false },
  icons: { icon: "/img/logo-icon.svg" },
};

export const viewport = { themeColor: "#09090B" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
