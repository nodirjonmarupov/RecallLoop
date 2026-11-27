import { useState, useEffect } from "react";
import { request } from "../services/api";

export default function Profile({ token }) {
  const [profile, setProfile] = useState(null);
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [telegramCode, setTelegramCode] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const data = await request("/user/me", token);
      setProfile(data);
      setEmail(data.email);
    } catch (err) {
      setError(err.message);
    }
  }

  async function updateEmail(e) {
    e.preventDefault();
    setLoading(true); setError(""); setMessage("");
    try {
      await request("/user/me", token, {
        method: "PATCH",
        body: JSON.stringify({ email }),
      });
      setMessage("Email yangilandi");
      await loadProfile();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function updatePassword(e) {
    e.preventDefault();
    setLoading(true); setError(""); setMessage("");
    try {
      await request("/user/me/password", token, {
        method: "POST",
        body: JSON.stringify({
          current_password: currentPassword,
          new_password: newPassword,
        }),
      });
      setMessage("Parol yangilandi");
      setCurrentPassword(""); setNewPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function getTelegramCode() {
    setLoading(true); setError(""); setMessage("");
    try {
      const data = await request("/telegram/connect", token, { method: "POST" });
      setTelegramCode(data.code);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {message && <div className="flash ok"><span>✓</span><span>{message}</span></div>}
      {error && <div className="flash err"><span>✕</span><span>{error}</span></div>}

      {/* ── EMAIL ── */}
      <div className="panel" style={{ marginBottom: 16 }}>
        <div className="panel-head">
          <span className="panel-title">Profil ma'lumotlari</span>
        </div>
        <form onSubmit={updateEmail} style={{ padding: "20px 22px", display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <div className="item-meta" style={{ marginBottom: 6 }}>Email</div>
            <input
              className="field"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <button className="btn-primary" type="submit" disabled={loading} style={{ alignSelf: "flex-start" }}>
            Saqlash
          </button>
        </form>
      </div>

      {/* ── PAROL ── */}
      <div className="panel" style={{ marginBottom: 16 }}>
        <div className="panel-head">
          <span className="panel-title">Parolni o'zgartirish</span>
        </div>
        <form onSubmit={updatePassword} style={{ padding: "20px 22px", display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <div className="item-meta" style={{ marginBottom: 6 }}>Joriy parol</div>
            <input
              className="field"
              type="password"
              value={currentPassword}
              onChange={e => setCurrentPassword(e.target.value)}
              required
            />
          </div>
          <div>
            <div className="item-meta" style={{ marginBottom: 6 }}>Yangi parol</div>
            <input
              className="field"
              type="password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              required
            />
          </div>
          <button className="btn-primary" type="submit" disabled={loading} style={{ alignSelf: "flex-start" }}>
            O'zgartirish
          </button>
        </form>
      </div>

      {/* ── TELEGRAM ── */}
      <div className="panel">
        <div className="panel-head">
          <span className="panel-title">Telegram</span>
          <span className={`badge ${profile?.telegram_chat_id ? "ok" : ""}`}>
            {profile?.telegram_chat_id ? "Ulangan" : "Ulanmagan"}
          </span>
        </div>
        <div style={{ padding: "20px 22px" }}>
          {profile?.telegram_chat_id ? (
            <div className="item-meta">Telegram botingiz ulangan — bildirishnomalar yetkazilmoqda.</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div className="item-meta">Telegram botni ulash uchun kod oling va botga yuboring.</div>
              <button className="btn-primary" onClick={getTelegramCode} disabled={loading} style={{ alignSelf: "flex-start" }}>
                Kod olish
              </button>
              {telegramCode && (
                <div style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 10, padding: "14px 16px" }}>
                  <div className="item-meta" style={{ marginBottom: 6 }}>Botga shu kodni yuboring:</div>
                  <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 2, color: "var(--ink)" }}>
                    {telegramCode}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}