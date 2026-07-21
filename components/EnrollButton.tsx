"use client";

import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

interface EnrollButtonProps {
  courseId: number;
}

export default function EnrollButton({ courseId }: EnrollButtonProps) {
  const router = useRouter();

  async function handleEnroll() {
    // Check if already enrolled
    const { data: existingEnrollment } = await supabase
      .from("enrollments")
      .select("*")
      .eq("user_id", 1)
      .eq("course_id", courseId);

    if (existingEnrollment && existingEnrollment.length > 0) {
      alert("You are already enrolled in this course.");
      router.push("/enrollments");
      return;
    }

    // Get the latest enrollment_id
    const { data: latestEnrollment } = await supabase
      .from("enrollments")
      .select("enrollment_id")
      .order("enrollment_id", { ascending: false })
      .limit(1);

    const nextEnrollmentId =
      latestEnrollment && latestEnrollment.length > 0
        ? latestEnrollment[0].enrollment_id + 1
        : 1;

    // Insert new enrollment
    const { error } = await supabase.from("enrollments").insert([
      {
        enrollment_id: nextEnrollmentId,
        user_id: 1,
        course_id: courseId,
        enrollment_date: new Date().toISOString().split("T")[0],
        enrollment_status: "Active",
      },
    ]);

    if (error) {
      alert(error.message);
      console.log(error);
      return;
    }

    alert("Enrollment Successful!");

    router.push("/enrollments");
    router.refresh();
  }

  return (
    <button
      onClick={handleEnroll}
      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
    >
      Enroll Now
    </button>
  );
}
