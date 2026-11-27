import { useState } from "react";
import { useAuth } from "./hooks/useAuth";
import { useData } from "./hooks/useData";
import Overview from "./pages/Overview";
import Topics from "./pages/Topics";
import Today from "./pages/Today";
import History from "./pages/History";
import Profile from "./pages/Profile";

const NAV = ["overview", "topics", "today", "history", "profile"];
const NAV_LABELS = {
  overview: "Overview",
  topics: "Topics",
  today: "Today",
  history: "History",
  profile: "Profile",
};

export default function App() {
  const [page, setPage] = useState("overview");
  const auth = useAuth();
  const data = useData(auth.token);

  const pendingCount = data.todayReviews.filter(r => r.status === "pending").length;

  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --bg: #F5F0E8;
          --surface: #FDFAF4;
          --surface-raised: #FFFFFF;
          --border: #E4DDD0;
          --border-strong: #C8C0B0;
          --ink: #18181B;
          --ink-mid: #3F3F46;
          --ink-pale: #A1A1AA;
          --ink-faint: #D4D0C8;
          --red: #DC2626;
          --red-bg: #FEF2F2;
          --red-border: #FECACA;
          --green: #16A34A;
          --green-bg: #F0FDF4;
          --green-border: #BBF7D0;
        }
        html, body { background: var(--bg); color: var(--ink); font-family: 'Inter', system-ui, sans-serif; -webkit-font-smoothing: antialiased; min-height: 100vh; }
        button, input, textarea { font: inherit; color: inherit; }
        button { cursor: pointer; border: none; background: none; }
        .app { min-height: 100vh; background: var(--bg); display: flex; flex-direction: column; }
        .site-header { position: sticky; top: 0; z-index: 20; background: rgba(245,240,232,.92); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); padding: 0 32px; display: flex; align-items: center; height: 58px; }
        .header-brand { display: flex; align-items: center; gap: 10px; margin-right: 32px; flex-shrink: 0; }
        .brand-stamp { width: 32px; height: 32px; background: var(--ink); border-radius: 10px; display: grid; place-items: center; font-size: 14px; font-weight: 700; color: var(--bg); flex-shrink: 0; }
        .brand-text { font-size: 15px; font-weight: 700; color: var(--ink); letter-spacing: -0.3px; }
        .header-nav { display: flex; align-items: center; gap: 2px; flex: 1; overflow-x: auto; scrollbar-width: none; }
        .header-nav::-webkit-scrollbar { display: none; }
        .nav-btn { position: relative; padding: 6px 14px; font-size: 13px; font-weight: 500; color: var(--ink-pale); border-radius: 8px; transition: background .14s, color .14s; white-space: nowrap; }
        .nav-btn:hover { background: var(--border); color: var(--ink-mid); }
        .nav-btn.active { background: var(--ink); color: #F5F0E8; }
        .nav-count { display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px; padding: 0 5px; background: var(--red); color: white; border-radius: 999px; font-size: 10px; font-weight: 700; margin-left: 5px; }
        .header-conn { display: flex; align-items: center; gap: 10px; margin-left: auto; flex-shrink: 0; }
        .conn-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ink-faint); flex-shrink: 0; transition: background .2s; }
        .conn-dot.live { background: var(--green); }
        .conn-label { font-size: 12px; font-weight: 500; color: var(--ink-pale); }
        .btn-logout { background: transparent; color: var(--ink-pale); border: 1px solid var(--border); border-radius: 9px; padding: 6px 13px; font-size: 12px; font-weight: 500; transition: background .14s, color .14s; }
        .btn-logout:hover { background: var(--border); color: var(--ink); }
        .body-wrap { flex: 1; max-width: 1100px; margin: 0 auto; width: 100%; padding: 32px 32px 72px; }
        .flash { display: flex; align-items: center; gap: 10px; padding: 11px 16px; border-radius: 12px; font-size: 13px; font-weight: 500; margin-bottom: 16px; border: 1px solid; }
        .flash.ok { background: var(--green-bg); border-color: var(--green-border); color: var(--green); }
        .flash.err { background: var(--red-bg); border-color: var(--red-border); color: var(--red); }
        .gate { max-width: 400px; margin: 60px auto 0; background: var(--surface); border: 1px solid var(--border); border-radius: 20px; padding: 36px 32px; }
        .gate-logo { width: 44px; height: 44px; background: var(--ink); border-radius: 14px; display: grid; place-items: center; font-size: 20px; font-weight: 700; color: var(--bg); margin-bottom: 20px; }
        .gate-title { font-size: 20px; font-weight: 700; letter-spacing: -0.4px; color: var(--ink); margin-bottom: 6px; }
        .gate-sub { font-size: 13px; color: var(--ink-pale); margin-bottom: 24px; line-height: 1.5; }
        .gate-form { display: flex; flex-direction: column; gap: 10px; }
        .field { width: 100%; background: var(--bg); border: 1px solid var(--border); border-radius: 11px; padding: 11px 14px; font-size: 14px; color: var(--ink); outline: none; transition: border-color .15s, box-shadow .15s; }
        .field:focus { border-color: var(--ink); box-shadow: 0 0 0 3px rgba(24,24,27,.08); }
        .field::placeholder { color: var(--ink-pale); }
        .btn-primary { background: var(--ink); color: var(--bg); border-radius: 11px; padding: 11px 20px; font-size: 13.5px; font-weight: 600; transition: opacity .15s, transform .1s; border: none; cursor: pointer; }
        .btn-primary:hover { opacity: .86; transform: translateY(-1px); }
        .btn-primary:disabled { opacity: .38; cursor: not-allowed; transform: none; }
        .btn-ghost { background: var(--surface); color: var(--ink-mid); border: 1px solid var(--border); border-radius: 10px; padding: 7px 14px; font-size: 12.5px; font-weight: 500; transition: background .14s, border-color .14s; }
        .btn-ghost:hover { background: var(--border); border-color: var(--border-strong); }
        .btn-danger { background: var(--red-bg); color: var(--red); border: 1px solid var(--red-border); border-radius: 10px; padding: 7px 14px; font-size: 12.5px; font-weight: 500; transition: background .14s; }
        .btn-danger:hover { background: #FEE2E2; }
        .btn-success { background: var(--green-bg); color: var(--green); border: 1px solid var(--green-border); border-radius: 10px; padding: 7px 14px; font-size: 12.5px; font-weight: 500; transition: background .14s; }
        .btn-success:hover { background: #DCFCE7; }
        .btn-success:disabled { opacity: .45; cursor: default; }
        .stat-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 24px; }
        .stat-card { background: var(--surface); border: 1px solid var(--border); border-radius: 18px; padding: 22px 24px; }
        .stat-label { font-size: 12px; font-weight: 500; color: var(--ink-pale); margin-bottom: 8px; }
        .stat-num { font-size: 36px; font-weight: 700; letter-spacing: -1.5px; color: var(--ink); line-height: 1; }
        .panel { background: var(--surface); border: 1px solid var(--border); border-radius: 18px; margin-bottom: 16px; overflow: hidden; }
        .panel-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 18px 22px; border-bottom: 1px solid var(--border); }
        .panel-title { font-size: 15px; font-weight: 600; color: var(--ink); letter-spacing: -0.2px; }
        .panel-meta { font-size: 12px; font-weight: 500; color: var(--ink-pale); }
        .badge { display: inline-flex; align-items: center; font-size: 11px; font-weight: 600; padding: 3px 9px; border-radius: 20px; background: var(--border); color: var(--ink-mid); }
        .badge.ok { background: var(--green-bg); color: var(--green); }
        .badge.pending { background: #FEF3C7; color: #92400E; }
        .progress-wrap { padding: 16px 22px; border-bottom: 1px solid var(--border); }
        .progress-info { display: flex; justify-content: space-between; font-size: 12px; font-weight: 500; color: var(--ink-pale); margin-bottom: 8px; }
        .progress-track { height: 4px; background: var(--border); border-radius: 4px; overflow: hidden; }
        .progress-fill { height: 100%; background: var(--ink); border-radius: 4px; transition: width .4s cubic-bezier(.4,0,.2,1); }
        .add-form { display: flex; gap: 12px; padding: 18px 22px; border-bottom: 1px solid var(--border); align-items: flex-end; }
        .add-fields { flex: 1; display: flex; flex-direction: column; gap: 8px; }
        .add-form textarea.field { font-size: 13px; line-height: 1.5; padding: 10px 14px; }
        .row-list { padding: 0; }
        .item-row { display: flex; align-items: center; gap: 14px; padding: 14px 22px; border-bottom: 1px solid var(--border); transition: background .12s; }
        .item-row:last-child { border-bottom: none; }
        .item-row:hover { background: var(--surface-raised); }
        .item-index { font-size: 12px; font-weight: 500; color: var(--ink-faint); width: 20px; text-align: right; flex-shrink: 0; font-variant-numeric: tabular-nums; }
        .item-name { font-size: 14px; font-weight: 500; color: var(--ink); line-height: 1.4; }
        .item-meta { font-size: 12px; color: var(--ink-pale); margin-top: 2px; }
        .item-actions { display: flex; gap: 6px; margin-left: auto; flex-shrink: 0; }
        .edit-row { display: flex; gap: 8px; align-items: center; flex: 1; }
        .edit-row .field { flex: 1; padding: 8px 12px; font-size: 13px; }
        .detail-box { margin: 0 22px 16px; background: var(--bg); border: 1px solid var(--border); border-radius: 12px; padding: 16px 18px; display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; }
        .review-row { display: flex; align-items: center; gap: 14px; padding: 14px 22px; border-bottom: 1px solid var(--border); transition: background .12s; cursor: pointer; }
        .review-row:last-child { border-bottom: none; }
        .review-row:hover { background: var(--surface-raised); }
        .review-row.done-row { opacity: .5; }
        .review-tick { width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid var(--border-strong); display: grid; place-items: center; font-size: 10px; font-weight: 700; flex-shrink: 0; transition: background .18s, border-color .18s; color: transparent; }
        .review-tick.checked { background: var(--ink); border-color: var(--ink); color: var(--bg); }
        .history-row { display: flex; align-items: center; gap: 14px; padding: 14px 22px; border-bottom: 1px solid var(--border); }
        .history-row:last-child { border-bottom: none; }
        .empty-state { padding: 48px 22px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .empty-icon { width: 44px; height: 44px; background: var(--border); border-radius: 14px; display: grid; place-items: center; font-size: 20px; margin-bottom: 8px; }
        .empty-title { font-size: 14px; font-weight: 600; color: var(--ink-mid); }
        .empty-body { font-size: 13px; color: var(--ink-pale); max-width: 240px; line-height: 1.5; }
        .sync-note { text-align: center; font-size: 11.5px; color: var(--ink-pale); margin-top: 20px; font-weight: 500; }
        .site-foot { border-top: 1px solid var(--border); padding: 14px 32px; display: flex; align-items: center; justify-content: space-between; background: var(--surface); }
        .foot-brand { font-size: 13px; font-weight: 600; color: var(--ink); }
        .foot-note { font-size: 12px; color: var(--ink-pale); }
        @media (max-width: 760px) {
          .site-header { padding: 0 18px; }
          .body-wrap { padding: 20px 18px 56px; }
          .stat-row { grid-template-columns: 1fr 1fr; }
          .stat-row .stat-card:last-child { grid-column: span 2; }
          .item-row, .review-row, .history-row { flex-wrap: wrap; }
          .item-actions { width: 100%; margin-left: 0; justify-content: flex-start; }
          .add-form { flex-direction: column; }
          .gate { margin: 32px 0 0; }
        }
      `}</style>

      <header className="site-header">
        <div className="header-brand">
          <div className="brand-stamp">R</div>
          <span className="brand-text">RecallLoop</span>
        </div>

        {auth.isLoggedIn && (
          <nav className="header-nav">
            {NAV.map(item => (
              <button
                key={item}
                className={`nav-btn ${page === item ? "active" : ""}`}
                onClick={() => { setPage(item); data.setMessage(""); data.setError(""); }}
              >
                {NAV_LABELS[item]}
                {item === "today" && pendingCount > 0 && (
                  <span className="nav-count">{pendingCount}</span>
                )}
              </button>
            ))}
          </nav>
        )}

        <div className="header-conn">
          <span className={`conn-dot ${auth.isLoggedIn ? "live" : ""}`} />
          <span className="conn-label">{auth.isLoggedIn ? "Connected" : "Offline"}</span>
          {auth.isLoggedIn && (
            <button className="btn-logout" onClick={auth.logout}>Sign out</button>
          )}
        </div>
      </header>

      <div className="body-wrap">
        {data.message && (
          <div className="flash ok"><span>✓</span><span>{data.message}</span></div>
        )}
        {(data.error || auth.error) && (
          <div className="flash err"><span>✕</span><span>{data.error || auth.error}</span></div>
        )}

        {!auth.isLoggedIn ? (
          <div className="gate">
            <div className="gate-logo">R</div>
            <div className="gate-title">Welcome back</div>
            <div className="gate-sub">Sign in to access your knowledge library.</div>
            <form className="gate-form" onSubmit={auth.login}>
              <input
                className="field"
                type="email"
                placeholder="Email"
                value={auth.email}
                onChange={e => auth.setEmail(e.target.value)}
                required
              />
              <input
                className="field"
                type="password"
                placeholder="Password"
                value={auth.password}
                onChange={e => auth.setPassword(e.target.value)}
                required
              />
              <button className="btn-primary" type="submit" disabled={auth.loading} style={{ marginTop: 4 }}>
                {auth.loading ? "Signing in…" : "Sign in"}
              </button>
            </form>
          </div>
        ) : (
          <>
            {page === "overview" && (
              <Overview
                topics={data.topics}
                todayReviews={data.todayReviews}
                history={data.history}
                setPage={setPage}
              />
            )}
            {page === "topics" && (
              <Topics
                topics={data.topics}
                loading={data.loading}
                addTopic={data.addTopic}
                updateTopic={data.updateTopic}
                deleteTopic={data.deleteTopic}
                getTopic={data.getTopic}
              />
            )}
            {page === "today" && (
              <Today
                todayReviews={data.todayReviews}
                completeReview={data.completeReview}
              />
            )}
            {page === "history" && (
              <History history={data.history} />
            )}
            {page === "profile" && (
              <Profile token={auth.token} />
            )}
            <p className="sync-note">{data.loading ? "Sinxronlanmoqda…" : "Connected · RecallLoop API"}</p>
          </>
        )}
      </div>

      <footer className="site-foot">
        <span className="foot-brand">RecallLoop</span>
        <span className="foot-note">Small steps. Long memory.</span>
      </footer>
    </div>
  );
}