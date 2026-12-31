import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About the Science Divine Movement | Science Divine",
  description: "For twenty-five years, one conviction: inner transformation is the root of every outer change. Discover the movement through meditation, education and seva.",
  alternates: { canonical: "/about-movement" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
