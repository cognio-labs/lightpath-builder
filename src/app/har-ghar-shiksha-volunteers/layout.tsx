import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Volunteer for Har Ghar Shiksha | Science Divine",
  description: "Join the volunteers of Har Ghar Shiksha, Har Ghar Dhyan and be the change you want to see.",
  alternates: { canonical: "/har-ghar-shiksha-volunteers" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
