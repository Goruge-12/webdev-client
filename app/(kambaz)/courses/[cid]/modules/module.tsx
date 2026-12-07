
import type { ReactNode } from "react";

export default function Module({
  title,
  children,
  onEdit,
  onDelete,
  published = true,
  onTogglePublish,
}: {
  title: string;
  children?: ReactNode;
  onEdit?: () => void;
  onDelete?: () => void;
  published?: boolean;
  onTogglePublish?: () => void;
}) {
  return (
    <li className="wd-module">
      <div className="wd-title">
        <span>{title}</span>

        {(onEdit || onDelete || onTogglePublish) && (
        <span className="float-end wd-module-actions">

          {onTogglePublish && (
            <button
              type="button"
              onClick={onTogglePublish}
              className={
                published
                  ? "wd-module-published"
                  : "wd-module-unpublished"
              }
              title={published ? "Unpublish module" : "Publish module"}
              aria-label={published ? "Unpublish module" : "Publish module"}
            >
              {published ? "✓ Published" : "⊘ Unpublished"}
            </button>
          )}
          <button
            type="button"
            onClick={onEdit}
            aria-label={`Edit ${title}`}
            className="btn btn-sm btn-outline-secondary me-2"
          >
            ✏️
          </button>

          <button
            type="button"
            onClick={onDelete}
            aria-label={`Delete ${title}`}
            className="btn btn-sm btn-outline-danger"
          >
            🗑️
          </button>
        </span>
        )}
      </div>

      <ul className="wd-lessons">{children}</ul>
    </li>
  );
}
