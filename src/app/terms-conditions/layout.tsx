import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions | Science Divine",
  description: "The terms and conditions for using the Science Divine Foundation website and services.",
  alternates: { canonical: "/terms-conditions" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
