import { useState } from "react";
import TopicRow from "../components/TopicRow";

export default function Topics({ topics, loading, addTopic, updateTopic, deleteTopic, getTopic }) {
  const [newTitle, setNewTitle] = useState("");
  const [newNotes, setNewNotes] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(null);

  async function handleAdd(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    await addTopic(newTitle, newNotes);
    setNewTitle("");
    setNewNotes("");
  }

  async function handleDetails(id) {
    if (selectedTopic?.id === id) {
      setSelectedTopic(null);
      return;
    }
    const data = await getTopic(id);
    setSelectedTopic(data);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this topic?")) return;
    if (selectedTopic?.id === id) setSelectedTopic(null);
    await deleteTopic(id);
  }

  return (
    <div className="panel">
      <div className="panel-head">
        <span className="panel-title">Bilim kutubxonasi</span>
        <span className="panel-meta">{topics.length} mavzu</span>
      </div>

      {/* ── ADD FORM ── */}
      <form className="add-form" onSubmit={handleAdd}>
        <div className="add-fields">
          <input
            className="field"
            placeholder="Mavzu nomi"
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            required
          />
          <textarea
            className="field"
            placeholder="Umumiy eslatma (ixtiyoriy)"
            value={newNotes}
            onChange={e => setNewNotes(e.target.value)}
            rows={3}
            style={{ resize: "vertical" }}
          />
        </div>
        <button className="btn-primary" type="submit" disabled={loading || !newTitle.trim()}>
          Add topic
        </button>
      </form>

      {/* ── TOPIC LIST ── */}
      <div className="row-list">
        {loading && topics.length === 0 ? (
          <div className="empty-state">
            <div className="empty-body">Yuklanmoqda…</div>
          </div>
        ) : topics.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <div className="empty-title">Kutubxona bo'sh</div>
            <div className="empty-body">Yuqoridan birinchi mavzuni qo'shing.</div>
          </div>
        ) : (
          topics.map((topic, i) => (
            <div key={topic.id}>
              <TopicRow
                topic={topic}
                index={i}
                onDetails={handleDetails}
                onUpdate={updateTopic}
                onDelete={handleDelete}
              />
              {selectedTopic?.id === topic.id && (
                <div className="detail-box">
                  <div style={{ flex: 1 }}>
                    <div className="item-name">{selectedTopic.title}</div>
                    {selectedTopic.notes && (
                      <div className="item-meta" style={{ marginTop: 6, color: "var(--ink-mid)", lineHeight: 1.6 }}>
                        {selectedTopic.notes}
                      </div>
                    )}
                    <div className="item-meta" style={{ marginTop: 6 }}>
                      O'rganilgan: {new Date(selectedTopic.learned_at).toLocaleDateString()}
                    </div>
                  </div>
                  <button className="btn-ghost" onClick={() => setSelectedTopic(null)}>✕</button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}