
import Link from "next/link";
import { resolveCourseImage } from "./courseImages";

export default function CourseCard({
  id,
  title,
  subtitle,
  image,
  published = true,
  onEdit,
  onDelete,
}: {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  published?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  return (
    <div className="wd-dashboard-course">
      <Link
        href={`/courses/${id}/home`}
        className="wd-dashboard-course-link"
      >
        {image ? (
          <img
            src={resolveCourseImage(image)}
            width={200}
            height={150}
            alt={title}
          />
        ) : (
          <div className="wd-card-image-placeholder">
            <span>📚</span>
            <small>No Course Image</small>
          </div>
        )}

        <div>
          <h5>{title}</h5>

          {onEdit && (
            <span className={
              published
                ? "wd-card-published"
                : "wd-card-unpublished"
            }>
              {published ? "✓ Published" : "⊘ Unpublished"}
            </span>
          )}
          <p className="wd-dashboard-course-title">
            {subtitle}
          </p>
          <span className="btn btn-primary">Go to Course</span>
        </div>
      </Link>

      {onEdit && onDelete && <div className="mt-2">
        <button
          type="button"
          className="btn btn-warning me-2"
          onClick={onEdit}
        >
          Edit
        </button>

        <button
          type="button"
          className="btn btn-danger"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>}
    </div>
  );
}
