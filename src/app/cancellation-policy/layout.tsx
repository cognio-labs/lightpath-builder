import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cancellation and Refund Policy | Science Divine",
  description: "Cancellation and refund rules for Science Divine Foundation courses.",
  alternates: { canonical: "/cancellation-policy" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
