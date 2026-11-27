import StatCard from "../components/StatCard";

export default function Overview({ topics, todayReviews, history, setPage }) {
  const pendingCount = todayReviews.filter(r => r.status === "pending").length;
  const completedCount = todayReviews.filter(r => r.status === "completed").length;
  const progress = todayReviews.length
    ? Math.round((completedCount / todayReviews.length) * 100)
    : 0;

  const nextReview = todayReviews.find(r => r.status === "pending");

  // Haftalik faollik — oxirgi 7 kun
  const weekBars = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toDateString();
    const count = history.filter(h =>
      h.completed_at && new Date(h.completed_at).toDateString() === key
    ).length;
    return {
      label: ["Yak", "Du", "Se", "Cho", "Pa", "Ju", "Sha"][d.getDay()],
      count,
      today: i === 6,
    };
  });
  const maxBar = Math.max(1, ...weekBars.map(b => b.count));

  return (
    <>
      {/* ── STAT KARTALAR ── */}
      <div className="stat-row">
        <StatCard label="Mavzular" value={topics.length} />
        <StatCard label="Bugun kutilmoqda" value={pendingCount} highlight={pendingCount > 0} />
        <StatCard label="Jami bajarilgan" value={history.length} />
      </div>

      <div className="ov-grid">
        {/* ── BUGUNGI HOLAT ── */}
        <div className="panel">
          <div className="panel-head">
            <span className="panel-title">Bugungi holat</span>
            <span className="panel-meta">{new Date().toLocaleDateString()}</span>
          </div>

          <div style={{ padding: "20px 22px" }}>
            {/* Progress */}
            <div className="progress-info" style={{ marginBottom: 8 }}>
              <span>Jarayon</span>
              <span>{completedCount} / {todayReviews.length}</span>
            </div>
            <div className="progress-track" style={{ marginBottom: 20 }}>
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>

            {/* Keyingi takrorlash */}
            {nextReview ? (
              <div className="ov-next" onClick={() => setPage("today")}>
                <div className="ov-next-label">Keyingi takrorlash</div>
                <div className="ov-next-title">{nextReview.topic_title || "Takrorlash"}</div>
                <div className="ov-next-action">Today sahifasiga o'tish →</div>
              </div>
            ) : (
              <div className="empty-state" style={{ padding: "16px 0" }}>
                <div className="empty-icon">💼</div>
                <div className="empty-title">Hammasi bajarildi</div>
                <div className="empty-body">Bugun uchun takrorlash yo'q.</div>
              </div>
            )}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* ── OXIRGI MAVZU ── */}
          <div className="panel">
            <div className="panel-head">
              <span className="panel-title">Oxirgi mavzu</span>
              <button
                className="btn-ghost"
                style={{ fontSize: 12 }}
                onClick={() => setPage("topics")}
              >
                Barchasi →
              </button>
            </div>
            <div style={{ padding: "16px 22px" }}>
              {topics.length === 0 ? (
                <div className="item-meta">Hali mavzu qo'shilmagan.</div>
              ) : (
                <div>
                  <div className="item-name">{topics[topics.length - 1].title}</div>
                  {topics[topics.length - 1].notes && (
                    <div className="item-meta" style={{ marginTop: 4 }}>
                      {topics[topics.length - 1].notes}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* ── HAFTALIK FAOLLIK ── */}
          <div className="panel">
            <div className="panel-head">
              <span className="panel-title">Haftalik faollik</span>
              <span className="panel-meta">{history.length} jami</span>
            </div>
            <div className="ov-bars">
              {weekBars.map((bar, i) => (
                <div className="ov-bar-col" key={i}>
                  <span className="ov-bar-count">{bar.count || ""}</span>
                  <div className={`ov-bar ${bar.today ? "is-today" : ""}`}>
                    <div
                      className="ov-bar-fill"
                      style={{ height: `${bar.count ? Math.max(10, (bar.count / maxBar) * 100) : 4}%` }}
                    />
                  </div>
                  <span className="ov-bar-label">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ov-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 16px;
          align-items: start;
        }
        .ov-next {
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 16px 18px;
          cursor: pointer;
          transition: border-color .15s;
        }
        .ov-next:hover { border-color: var(--border-strong); }
        .ov-next-label {
          font-size: 11px;
          font-weight: 600;
          color: var(--ink-pale);
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 6px;
        }
        .ov-next-title {
          font-size: 15px;
          font-weight: 600;
          color: var(--ink);
          margin-bottom: 8px;
        }
        .ov-next-action {
          font-size: 12px;
          color: var(--ink-pale);
        }
        .ov-bars {
          display: flex;
          align-items: flex-end;
          gap: 6px;
          padding: 16px 22px 18px;
          height: 120px;
        }
        .ov-bar-col {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          height: 100%;
        }
        .ov-bar-count {
          font-size: 10px;
          font-weight: 600;
          color: var(--ink-pale);
          height: 12px;
        }
        .ov-bar {
          flex: 1;
          width: 100%;
          display: flex;
          align-items: flex-end;
          background: var(--border);
          border-radius: 4px;
          overflow: hidden;
        }
        .ov-bar.is-today { background: var(--border-strong); }
        .ov-bar-fill {
          width: 100%;
          background: var(--ink);
          border-radius: 4px;
          transition: height .4s ease;
        }
        .ov-bar-label {
          font-size: 9.5px;
          font-weight: 600;
          color: var(--ink-pale);
          text-transform: uppercase;
        }
        @media (max-width: 760px) {
          .ov-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}