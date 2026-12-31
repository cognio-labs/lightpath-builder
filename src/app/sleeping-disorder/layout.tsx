import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sleeping Disorder: Restore Deep Sleep | Science Divine",
  description: "Learn meditation and relaxation techniques that help restore healthy sleep patterns naturally.",
  alternates: { canonical: "/sleeping-disorder" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
