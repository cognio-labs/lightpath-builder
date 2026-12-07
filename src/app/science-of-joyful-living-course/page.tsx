import type { Metadata } from "next";
import { CourseLandingFrame } from "@/components/CourseLandingFrame";

export const metadata: Metadata = {
  title: "Science of Joyful Living | Science Divine Foundation",
  description:
    "Explore a practical path to joy, purpose, and well-being with Science of Joyful Living.",
  alternates: { canonical: "/science-of-joyful-living-course" },
};

export default function ScienceOfJoyfulLivingCoursePage() {
  return (
    <CourseLandingFrame
      src="/course-content-joyful-living/index.html"
      title="Science of Joyful Living course"
    />
  );
}
