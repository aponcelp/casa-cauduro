import type { Metadata } from "next";
import { Jost, Spectral } from "next/font/google";
import { PostHogPageView } from "@/components/posthog-pageview";
import "./globals.css";
import "./brand.css";

const sans = Jost({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
});

const serif = Spectral({
  variable: "--font-serif",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Casa Estudio Rafael Cauduro",
    template: "%s · Casa Cauduro",
  },
  description:
    "Casa Estudio Rafael Cauduro en Cuernavaca: obra, visitas guiadas, cartelera y tienda.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <PostHogPageView />
        {children}
      </body>
    </html>
  );
}
