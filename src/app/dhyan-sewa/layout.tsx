import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dhyan Sewa | Science Divine",
  description: "Spreading the light and sharing the wisdom of meditation. Support Dhyan Sewa by Science Divine Foundation.",
  alternates: { canonical: "/dhyan-sewa" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
