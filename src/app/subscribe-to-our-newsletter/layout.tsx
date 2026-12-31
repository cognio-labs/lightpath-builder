import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Subscribe to Our Newsletter | Science Divine",
  description: "Receive spiritual discourses, guided meditation audios and event invitations in your inbox.",
  alternates: { canonical: "/subscribe-to-our-newsletter" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
