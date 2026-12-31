import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop Spiritual Products | Science Divine",
  description: "Handpicked products to support your spiritual journey and conscious lifestyle.",
  alternates: { canonical: "/shop" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
