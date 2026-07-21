import Link from "next/link";
import { Course } from "@/data/course";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="border rounded-lg p-6 shadow-md">
      <h2 className="text-2xl font-bold mb-3">{course.course_name}</h2>

      <p>
        <strong>Category:</strong> {course.category}
      </p>

      <p>
        <strong>Duration:</strong> {course.duration}
      </p>

      <p>
        <strong>Price:</strong> ₹{course.price}
      </p>

      <p className="my-4">{course.course_details}</p>

      <Link
        href={`/courses/${course.course_id}`}
        className="bg-blue-600 text-white px-4 py-2 rounded inline-block"
      >
        View Course
      </Link>
    </div>
  );
}
