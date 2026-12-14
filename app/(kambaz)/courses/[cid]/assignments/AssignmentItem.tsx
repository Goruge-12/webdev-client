import Link from "next/link";

export default function AssignmentItem({
  cid,
  aid,
  title,
  details,
  onDelete,
}: {
  cid: string;
  aid: string;
  title: string;
  details: string;
  onDelete?: () => void;
}) {
  return (
    <li className="wd-assignment-list-item">
      <Link
        href={`/courses/${cid}/assignments/${aid}`}
        className="wd-assignment-link"
      >
        {title}
      </Link>

      <br />

      <span>{details}</span>

      {onDelete && (
        <button
          className="btn btn-danger btn-sm ms-3"
          onClick={onDelete}
        >
          Delete
        </button>
      )}
    </li>
  );
}