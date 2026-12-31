import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start Meditating: Health and Happiness | Science Divine",
  description: "Meditation quiets the chatter of the mind and reduces stress. Learn how to begin with Science Divine.",
  alternates: { canonical: "/meditation" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
