import Navbar from "@/components/navbar";
import CourseActions from "@/components/CourseActions";
import { supabase } from "@/lib/supabase";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CourseDetails({ params }: PageProps) {
  const { id } = await params;

  // Fetch Course
  const { data: course, error } = await supabase
    .from("courses")
    .select("*")
    .eq("course_id", Number(id))
    .single();

  if (error || !course) {
    return (
      <div className="p-10">
        <h1 className="text-3xl text-red-500">Course Not Found</h1>
      </div>
    );
  }

  // Fetch Lessons
  const { data: lessons,  } = await supabase
    .from("lessons")
    .select("*")
    .eq("course_id", Number(id));

  return (
    <>
      <Navbar />

      <main className="max-w-5xl mx-auto p-8">
        <h1 className="text-4xl font-bold mb-4">{course.course_name}</h1>

        <p className="mb-2">
          <strong>Category:</strong> {course.category}
        </p>

        <p className="mb-2">
          <strong>Duration:</strong> {course.duration}
        </p>

        <p className="mb-2">
          <strong>Price:</strong> ₹{course.price}
        </p>

        <p className="my-6">{course.course_details}</p>

        <CourseActions lessons={lessons || []} courseId={course.course_id} />
      </main>
    </>
  );
}
