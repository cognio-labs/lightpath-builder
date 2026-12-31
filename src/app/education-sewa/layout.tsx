import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education Sewa: Illuminating Young Minds | Science Divine",
  description: "Support education for young minds through the Shiksha Sewa work of Science Divine Foundation.",
  alternates: { canonical: "/education-sewa" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
