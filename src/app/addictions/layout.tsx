import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Overcoming Addiction with Compassion | Science Divine",
  description: "Addiction often begins as a way to cope with difficult emotions. Find compassionate guidance from Sakshi Shree.",
  alternates: { canonical: "/addictions" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
