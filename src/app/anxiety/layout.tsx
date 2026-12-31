import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Overcoming Anxiety: Calm Your Mind | Science Divine",
  description: "Feeling overwhelmed by constant worry? Explore Sakshi Shree’s guidance to calm the mind and overcome anxiety.",
  alternates: { canonical: "/anxiety" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
