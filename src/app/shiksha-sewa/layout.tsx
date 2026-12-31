import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shiksha Sewa: Education for Every Child | Science Divine",
  description: "Education for every child, a better India. Support Shiksha Sewa by Science Divine Foundation.",
  alternates: { canonical: "/shiksha-sewa" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
