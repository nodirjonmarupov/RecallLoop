import { useState } from "react";
import { formatDate } from "../services/api";

export default function ReviewRow({ review, onComplete }) {
  const [expanded, setExpanded] = useState(false);
  const done = review.status === "completed";

  return (
    <div
      className={`review-row ${done ? "done-row" : ""}`}
      style={{ flexDirection: "column", alignItems: "stretch", cursor: "pointer" }}
      onClick={() => setExpanded(!expanded)}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div className={`review-tick ${done ? "checked" : ""}`}>✓</div>
        <div style={{ flex: 1 }}>
          <div className="item-name">{review.topic_title || review.topic?.title || "Review"}</div>
          <div className="item-meta">Due {formatDate(review.review_date)}</div>
        </div>
        <button
          className="btn-success"
          disabled={done}
          onClick={e => { e.stopPropagation(); onComplete(); }}
        >
          {done ? "Done" : "Complete"}
        </button>
      </div>

      {expanded && (
        <div style={{ marginTop: 12, padding: "12px 14px", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 10 }}>
          <div className="item-name">{review.topic_title}</div>
          {review.topic_notes && (
            <div className="item-meta" style={{ marginTop: 6, color: "var(--ink-mid)", lineHeight: 1.6 }}>
              {review.topic_notes}
            </div>
          )}
          <div className="item-meta" style={{ marginTop: 6 }}>
            Due: {formatDate(review.review_date)}
          </div>
        </div>
      )}
    </div>
  );
}