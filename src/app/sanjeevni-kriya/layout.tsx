import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sanjeevani Kriya | Science Divine",
  description: "Revitalize your body and mind with Sanjeevani Kriya, a practice taught by Science Divine Foundation.",
  alternates: { canonical: "/sanjeevni-kriya" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
