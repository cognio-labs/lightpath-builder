import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stop Overthinking: Clarity and Calm | Science Divine",
  description: "Replaying scenarios and imagining the worst drains mental energy. Find practices for clarity and calm at Science Divine.",
  alternates: { canonical: "/overthinking" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
