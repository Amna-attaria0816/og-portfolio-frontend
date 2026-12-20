import { useState } from "react";
import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import { profile } from "../data";

const links = ["about", "skills", "education", "projects", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header className="nav" initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6 }}>
      <a href="#home" className="logo">{profile.name.split(" ")[0]}<span>.</span></a>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? "✕" : "☰"}</button>
      <nav className={open ? "open" : ""}>
        {links.map((l) => (
          <a key={l} href={`#${l}`} onClick={() => setOpen(false)}>{l}</a>
        ))}
        <a className="nav-cv" href={profile.cv} download="Amna_Asif_CV.pdf"><FiDownload /> CV</a>
      </nav>
    </motion.header>
  );
}
