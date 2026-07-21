"use client";

import { useState } from "react";
import LessonCard from "./LessonCard";
import EnrollButton from "./EnrollButton";

interface Lesson {
  lesson_id: number;
  lesson_title: string;
  lesson_details: string;
  course_id: number;
}

interface CourseActionsProps {
  lessons: Lesson[];
  courseId: number;
}

export default function CourseActions({
  lessons,
  courseId,
}: CourseActionsProps) {
  const [showLessons, setShowLessons] = useState(false);

  return (
    <div className="mt-8">
      <div className="flex gap-4">
        <button
          onClick={() => setShowLessons(!showLessons)}
          className="bg-green-600 text-white px-5 py-2 rounded"
        >
          {showLessons ? "Hide Lessons" : "View Lessons"}
        </button>

        <EnrollButton courseId={courseId} />
      </div>

      {showLessons && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Course Lessons</h2>

          {lessons.length === 0 ? (
            <p>No lessons available.</p>
          ) : (
            lessons.map((lesson) => (
              <LessonCard key={lesson.lesson_id} lesson={lesson} />
            ))
          )}
        </div>
      )}
    </div>
  );
}
