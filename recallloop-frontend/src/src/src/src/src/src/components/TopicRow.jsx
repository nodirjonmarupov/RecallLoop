import { useState } from "react";
import { formatDate } from "../services/api";

export default function TopicRow({ topic, index, onDetails, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(topic.title);

  function handleSave() {
    onUpdate(topic.id, editTitle);
    setEditing(false);
  }

  return (
    <div className="item-row">
      <span className="item-index">{index + 1}</span>
      <div style={{ flex: 1 }}>
        {editing ? (
          <div className="edit-row">
            <input className="field" value={editTitle} onChange={e => setEditTitle(e.target.value)} autoFocus />
            <button className="btn-success" onClick={handleSave}>Save</button>
            <button className="btn-ghost" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        ) : (
          <>
            <div className="item-name">{topic.title}</div>
            <div className="item-meta">Learned {formatDate(topic.learned_at)}</div>
          </>
        )}
      </div>
      {!editing && (
        <div className="item-actions">
          <button className="btn-ghost" onClick={() => onDetails(topic.id)}>Details</button>
          <button className="btn-ghost" onClick={() => setEditing(true)}>Edit</button>
          <button className="btn-danger" onClick={() => onDelete(topic.id)}>Delete</button>
        </div>
      )}
    </div>
  );
}