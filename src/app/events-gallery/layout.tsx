import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events Gallery | Science Divine",
  description: "Photos from Science Divine meditation shivirs, youth festivals and retreats.",
  alternates: { canonical: "/events-gallery" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
