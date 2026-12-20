import { useEffect, useState } from "react";
import { adminApi, getProjects } from "../api";
import { fallbackProjects } from "../data";

const blank = { title: "", description: "", tags: "", badge: "", image: "", live: "", github: "", featured: false };

function Row({ p, onSave, onDelete }) {
  const [live, setLive] = useState(p.live || "");
  const [github, setGithub] = useState(p.github || "");
  return (
    <div className="a-row">
      <div><strong>{p.title}</strong><small> · {p.views || 0} clicks</small></div>
      <input placeholder="Live link (https://...)" value={live} onChange={(e) => setLive(e.target.value)} />
      <input placeholder="GitHub link" value={github} onChange={(e) => setGithub(e.target.value)} />
      <button className="btn ghost sm" onClick={() => onSave(p._id, { live, github })}>Save</button>
      <button className="btn ghost sm" onClick={() => onDelete(p._id)}>Delete</button>
    </div>
  );
}

export default function Admin() {
  const [key, setKey] = useState(sessionStorage.getItem("adminKey") || "");
  const [authed, setAuthed] = useState(false);
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [stats, setStats] = useState(null);
  const [form, setForm] = useState(blank);
  const [msg, setMsg] = useState("");

  const load = async (k = key) => {
    try {
      const [s, m, p] = await Promise.all([adminApi("/stats", k), adminApi("/messages", k), getProjects()]);
      setStats(s); setMessages(m); setProjects(p); setAuthed(true);
      sessionStorage.setItem("adminKey", k);
      setMsg("");
    } catch (e) { setAuthed(false); setMsg(e.message); }
  };
  useEffect(() => { if (key) load(); }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const run = async (fn, ok) => {
    try { await fn(); setMsg(ok); await load(); } catch (e) { setMsg(e.message); }
  };

  const add = (e) => {
    e.preventDefault();
    run(async () => {
      await adminApi("/projects", key, "POST", { ...form, tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean) });
      setForm(blank);
    }, "Project added.");
  };
  const save = (id, data) => run(() => adminApi(`/projects/${id}`, key, "PUT", data), "Project updated.");
  const del = (id) => window.confirm("Delete this project?") && run(() => adminApi(`/projects/${id}`, key, "DELETE"), "Project deleted.");
  const seed = () => run(async () => {
    for (const { _id, ...p } of fallbackProjects) await adminApi("/projects", key, "POST", p);
  }, "Your 5 CV projects were saved to MongoDB.");

  if (!authed)
    return (
      <div className="admin login">
        <h2>Admin login</h2>
        <input type="password" placeholder="Admin key" value={key} onChange={(e) => setKey(e.target.value)} onKeyDown={(e) => e.key === "Enter" && load()} />
        <button className="btn primary" onClick={() => load()}>Log in</button>
        {msg && <p className="status err">{msg}</p>}
        <a href="/" className="back">← Back to portfolio</a>
      </div>
    );

  return (
    <div className="admin">
      <div className="a-top"><h2>Admin</h2><a href="/" className="btn ghost sm">View portfolio</a></div>
      {msg && <p className="status ok">{msg}</p>}
      {stats && <div className="a-stats"><div><b>{stats.visits}</b> visits</div><div><b>{stats.messages}</b> messages</div><div><b>{stats.projects}</b> projects</div></div>}

      <h3>Add a new project</h3>
      <form className="form" onSubmit={add}>
        <div className="row"><input name="title" placeholder="Project title" value={form.title} onChange={change} required /><input name="badge" placeholder="Badge (e.g. Solo | 3 Days)" value={form.badge} onChange={change} /></div>
        <textarea name="description" rows="3" placeholder="Short description" value={form.description} onChange={change} required />
        <input name="tags" placeholder="Tags, separated by commas (React, Node.js, MongoDB)" value={form.tags} onChange={change} />
        <div className="row"><input name="live" placeholder="Live link (https://...)" value={form.live} onChange={change} /><input name="github" placeholder="GitHub link" value={form.github} onChange={change} /></div>
        <input name="image" placeholder="Screenshot image link (optional)" value={form.image} onChange={change} />
        <label className="chk"><input type="checkbox" name="featured" checked={form.featured} onChange={change} /> Show first (featured)</label>
        <button className="btn primary">Add project</button>
      </form>

      <h3>Your projects</h3>
      {projects.length === 0 && <button className="btn ghost" onClick={seed}>Save my 5 CV projects to MongoDB</button>}
      {projects.map((p) => <Row key={p._id} p={p} onSave={save} onDelete={del} />)}

      <h3>Messages ({messages.length})</h3>
      {messages.length === 0 && <p className="note">No messages yet.</p>}
      {messages.map((m) => (
        <div key={m._id} className="a-msg">
          <b>{m.name}</b> · <a href={`mailto:${m.email}`}>{m.email}</a> · <small>{new Date(m.createdAt).toLocaleString()}</small>
          {m.subject && <div><i>{m.subject}</i></div>}
          <p>{m.message}</p>
        </div>
      ))}
    </div>
  );
}
