import { formatDate } from "../services/api";

export default function ReviewRow({ review, onComplete }) {
  const done = review.status === "completed";
  return (
    <div className={`review-row ${done ? "done-row" : ""}`}>
      <div className={`review-tick ${done ? "checked" : ""}`}>✓</div>
      <div style={{ flex: 1 }}>
        <div className="item-name">{review.topic_title || review.topic?.title || "Review"}</div>
        <div className="item-meta">Due {formatDate(review.review_date)}</div>
      </div>
      <button className="btn-success" disabled={done} onClick={onComplete}>
        {done ? "Done" : "Complete"}
      </button>
    </div>
  );
}