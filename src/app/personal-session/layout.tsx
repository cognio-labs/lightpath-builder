import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Personal Session | Science Divine Foundation",
  description: "Learn about personal sessions with Sakshi Shree and how to book.",
  alternates: { canonical: "/personal-session" },
  openGraph: {
    title: "Book a Personal Session | Science Divine Foundation",
    description: "Learn about personal sessions with Sakshi Shree and how to book.",
    url: "/personal-session",
    images: ["/images/science-divine-og.png"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
