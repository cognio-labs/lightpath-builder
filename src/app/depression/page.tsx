import { SOLUTIONS_LIST } from "@/data/solutionsData";
import SolutionPageTemplate from "@/components/SolutionPageTemplate";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { MentalHealthSupport } from "@/components/MentalHealthSupport";

export const metadata: Metadata = {
  title: "Overcome Depression & Rediscover Joy | Science Divine",
  description: "Awaken inner light, hope, and emotional vitality with Sakshi Shree's guided wisdom.",
};

export default function DepressionPage() {
  const solution = SOLUTIONS_LIST.find((s) => s.slug === "depression");
  if (!solution) notFound();
  return <><SolutionPageTemplate solution={solution} /><MentalHealthSupport /></>;
}
