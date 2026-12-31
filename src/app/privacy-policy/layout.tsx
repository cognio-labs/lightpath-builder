import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Science Divine",
  description: "Read how Science Divine Foundation collects, uses and protects your information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
