import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Easy Yoga for Everyday Peace | Science Divine",
  description: "Yoga connects mind, body and spirit. Explore easy yoga for everyday balance under the guidance of Sakshi Shree.",
  alternates: { canonical: "/yoga" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
