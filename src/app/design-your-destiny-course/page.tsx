import type { Metadata } from "next";
import { CourseLandingFrame } from "@/components/CourseLandingFrame";

export const metadata: Metadata = {
  title: "Design Your Destiny Online Course | Science Divine Foundation",
  description:
    "Explore thought power, meditation, Sakshi Bhav, and the art of conscious living with Design Your Destiny.",
  alternates: { canonical: "/design-your-destiny-course" },
};

export default function DesignYourDestinyCoursePage() {
  return (
    <CourseLandingFrame
      src="/course-content-dyd/index.html"
      title="Design Your Destiny course"
    />
  );
}
