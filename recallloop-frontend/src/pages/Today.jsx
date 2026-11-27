import { useState } from "react";
import ReviewRow from "../components/ReviewRow";
import { formatDate } from "../services/api";

export default function Today({ todayReviews, completeReview }) {
  const [selectedReview, setSelectedReview] = useState(null);
  const completedCount = todayReviews.filter(r => r.status === "completed").length;
  const pendingCount = todayReviews.filter(r => r.status === "pending").length;
  const progress = todayReviews.length
    ? Math.round((completedCount / todayReviews.length) * 100)
    : 0;

  function handleSelect(review) {
    if (selectedReview?.id === review.id) {
      setSelectedReview(null);
      return;
    }
    setSelectedReview(review);
  }

  return (
    <div className="panel">
      <div className="panel-head">
        <span className="panel-title">Bugungi takrorlash</span>
        <span className="badge pending">{pendingCount} kutilmoqda</span>
      </div>

      {todayReviews.length > 0 && (
        <div className="progress-wrap">
          <div className="progress-info">
            <span>Jarayon</span>
            <span>{completedCount} / {todayReviews.length}</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <div className="row-list">
        {todayReviews.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🎯</div>
            <div className="empty-title">Takrorlash yo'q</div>
            <div className="empty-body">Bugun uchun hammasi bajarildi.</div>
          </div>
        ) : (
          todayReviews.map(review => (
            <div key={review.id}>
              <ReviewRow
                review={review}
                onComplete={() => completeReview(review.id)}
                onSelect={() => handleSelect(review)}
              />
              {selectedReview?.id === review.id && (
                <div className="detail-box">
                  <div style={{ flex: 1 }}>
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
                  <button className="btn-ghost" onClick={() => setSelectedReview(null)}>✕</button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}