import { supabase } from "@/lib/supabase";
import Navbar from "@/components/navbar";
import CourseCard from "@/components/CourseCard";

export default async function Home() {
  const { data: courses, error } = await supabase.from("courses").select("*");

  console.log("Courses:", courses);
  console.log("Error:", error);

  if (error) {
    return (
      <div className="p-10">
        <h1 className="text-2xl font-bold text-red-600">
          Error Fetching Courses
        </h1>

        <p>{error.message}</p>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="max-w-6xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-6">Available Courses</h1>

        {courses && courses.length === 0 ? (
          <p>No courses found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses?.map((course) => (
              <CourseCard key={course.course_id} course={course} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
