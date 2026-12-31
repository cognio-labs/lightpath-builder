import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get Solutions for Life’s Challenges | Science Divine",
  description: "Choose your challenge and explore how Sakshi Shree’s wisdom can help you work through it.",
  alternates: { canonical: "/get-solutions-for" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
