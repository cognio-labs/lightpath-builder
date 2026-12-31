import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get Started with Science Divine | Science Divine",
  description: "Every journey towards awakening is unique. Choose the path that resonates with you.",
  alternates: { canonical: "/get-started-with" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
