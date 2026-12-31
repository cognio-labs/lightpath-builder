import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Finding Your Purpose | Science Divine",
  description: "A journey of self-discovery to understand what truly makes you happy and gives your life meaning.",
  alternates: { canonical: "/finding-purpose" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
