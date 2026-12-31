import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Science Divine Foundation",
  description: "Get in touch with Science Divine Foundation for events, courses and personal sessions.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Science Divine Foundation",
    description: "Get in touch with Science Divine Foundation for events, courses and personal sessions.",
    url: "/contact",
    images: ["/images/science-divine-og.png"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
