import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Power of Positive Thinking | Science Divine",
  description: "Believe in yourself, focus on your strengths and learn how positive thinking opens new opportunities.",
  alternates: { canonical: "/positive-thinking" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
