import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Annapurna Sewa: Donate a Meal | Science Divine",
  description: "A meal today, a brighter tomorrow. Support Annapurna Sewa by Science Divine Foundation.",
  alternates: { canonical: "/annapurna-sewa" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
