import Navbar from "@/components/navbar";
import { supabase } from "@/lib/supabase";

export default async function EnrollmentPage() {
  const { data: enrollments, error } = await supabase
    .from("enrollments")
    .select(
      `
      enrollment_id,
      enrollment_date,
      enrollment_status,
      courses (
        course_name,
        category,
        duration,
        price
      )
    `,
    )
    .eq("user_id", 1);

  if (error) {
    return <h1>{error.message}</h1>;
  }

  return (
    <>
      <Navbar />

      <main className="max-w-5xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-6">My Enrollments</h1>

        {enrollments?.length === 0 ? (
          <p>No enrollments found.</p>
        ) : (
          enrollments.map((enrollment: any) => (
            <div
              key={enrollment.enrollment_id}
              className="border rounded-lg p-5 mb-4"
            >
              <h2 className="text-xl font-bold">
                {enrollment.courses?.course_name}
              </h2>

              <p>
                <strong>Category:</strong> {enrollment.courses?.category}
              </p>

              <p>
                <strong>Duration:</strong> {enrollment.courses?.duration}
              </p>

              <p>
                <strong>Price:</strong> ₹{enrollment.courses?.price}
              </p>

              <p>
                <strong>Status:</strong> {enrollment.enrollment_status}
              </p>

              <p>
                <strong>Date:</strong> {enrollment.enrollment_date}
              </p>
            </div>
          ))
        )}
      </main>
    </>
  );
}
