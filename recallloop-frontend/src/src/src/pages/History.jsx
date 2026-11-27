import { formatDate } from "../services/api";

export default function History({ history }) {
  return (
    <div className="panel">
      <div className="panel-head">
        <span className="panel-title">Takrorlash tarixi</span>
        <span className="panel-meta">{history.length} bajarilgan</span>
      </div>

      <div className="row-list">
        {history.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <div className="empty-title">Tarix bo'sh</div>
            <div className="empty-body">Bajarilgan takrorlashlar shu yerda to'planadi.</div>
          </div>
        ) : (
          history.map((item, i) => (
            <div className="history-row" key={item.id}>
              <span className="item-index">{i + 1}</span>
              <div style={{ flex: 1 }}>
                <div className="item-name">{item.topic_title}</div>
                <div className="item-meta">Rejalashtirilgan {formatDate(item.review_date)}</div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <span className="badge ok">Bajarilgan</span>
                <div className="item-meta" style={{ marginTop: 4 }}>{formatDate(item.completed_at)}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}