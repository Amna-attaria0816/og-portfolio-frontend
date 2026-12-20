import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { sendMessage } from "../api";
import { FiMail, FiMapPin, FiGithub, FiLinkedin } from "react-icons/fi";
import { profile } from "../data";

const empty = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      const res = await sendMessage(form);
      setStatus({ type: "ok", text: res.message });
      setForm(empty);
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    }
    setLoading(false);
  };

  return (
    <section id="contact" className="section">
      <Reveal><h2>Let's work together</h2></Reveal>
      <Reveal delay={0.1}>
        <p className="contact-sub">Send a message or write to <a href={`mailto:${profile.email}`}>{profile.email}</a>. I reply within a day.</p>
      </Reveal>
      <Reveal delay={0.15}>
        <div className="contact-info">
          <a href={`mailto:${profile.email}`}><FiMail /> {profile.email}</a>
          <span><FiMapPin /> {profile.location}</span>
          <a href={profile.github} target="_blank" rel="noopener noreferrer"><FiGithub /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin /> LinkedIn</a>
        </div>
      </Reveal>
      <Reveal delay={0.2}>
        <form className="form" onSubmit={submit}>
          <div className="row">
            <input name="name" placeholder="Your name" value={form.name} onChange={change} required />
            <input name="email" type="email" placeholder="Your email" value={form.email} onChange={change} required />
          </div>
          <input name="subject" placeholder="Subject (optional)" value={form.subject} onChange={change} />
          <textarea name="message" rows="5" placeholder="What are you building?" value={form.message} onChange={change} required />
          <motion.button className="btn primary" disabled={loading} whileTap={{ scale: 0.96 }}>
            {loading ? "Sending..." : "Send message"}
          </motion.button>
          <AnimatePresence>
            {status.text && (
              <motion.p key={status.text} className={`status ${status.type}`} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                {status.text}
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </Reveal>
    </section>
  );
}
