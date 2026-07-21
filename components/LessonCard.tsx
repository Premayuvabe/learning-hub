interface LessonProps {
  lesson: {
    lesson_id: number;
    lesson_title: string;
    lesson_details: string;
  };
}

export default function LessonCard({ lesson }: LessonProps) {
  return (
    <div className="border rounded-lg p-4 mb-4 shadow">
      <h3 className="font-bold text-lg">{lesson.lesson_title}</h3>

      <p>{lesson.lesson_details}</p>
    </div>
  );
}
