import ReviewRow from "../components/ReviewRow";

export default function Today({ todayReviews, completeReview }) {
  const completedCount = todayReviews.filter(r => r.status === "completed").length;
  const pendingCount = todayReviews.filter(r => r.status === "pending").length;
  const progress = todayReviews.length
    ? Math.round((completedCount / todayReviews.length) * 100)
    : 0;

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
            <ReviewRow
              key={review.id}
              review={review}
              onComplete={() => completeReview(review.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
