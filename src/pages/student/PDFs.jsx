import { useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { FaBookmark, FaRegBookmark, FaDownload, FaSearch, FaTimes } from "react-icons/fa";
import { notes, findNotes } from "../../data/notes";
import "./library.css";

const storageKey = "college.notes.saved.v1";
const semesters = [...new Set(notes.map(n => n.semester).filter(Boolean))];
const pdfPath = note => import.meta.env.BASE_URL + "notes/" + note.id + ".pdf";

function readSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey));
    return notes.filter(n => Array.isArray(ids) && ids.includes(n.id)).map(n => n.id);
  } catch { return []; }
}

export default function PDFs() {
  const [params, setParams] = useSearchParams();
  const [saved, setSaved] = useState(readSaved);
  const [temporary, setTemporary] = useState(false);
  const [active, setActive] = useState(null);
  const reader = useRef(null);
  const query = params.get("q") || "";
  const semester = params.get("semester") || "";
  const onlySaved = params.get("saved") === "1";
  const results = findNotes(query, semester, onlySaved ? saved : null);

  function filter(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  function toggle(id) {
    const next = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setTemporary(false);
    } catch { setTemporary(true); }
  }

  return (
    <section className="notes-library">
      <header>
        <small>COMPUTER SCIENCE &nbsp; / &nbsp; STUDY LIBRARY</small>
        <h1>Notes &amp; PDFs</h1>
        <p>{notes.length} independent revision sheets · Not official college handouts</p>
      </header>
      <div className="notes-tools">
        <label><FaSearch aria-hidden/><input type="search" aria-label="Search notes" placeholder="Search topic, subject or code" value={query} onChange={e => filter("q",e.target.value)}/></label>
        <select aria-label="Semester" value={semester} onChange={e => filter("semester",e.target.value)}>
          <option value="">All semesters</option>
          {semesters.map(s => <option key={s} value={s}>Semester {s}</option>)}
        </select>
        <button aria-pressed={onlySaved} onClick={() => filter("saved",onlySaved ? "" : "1")}><FaBookmark/> Saved ({saved.length})</button>
      </div>
      <div className="notes-count">
        <span role="status">{results.length} of {notes.length} sheets</span>
        {(query || semester || onlySaved) && <button onClick={() => setParams({}, {replace:true})}>Clear filters</button>}
      </div>
      {temporary && <p role="alert">Browser storage unavailable. Bookmarks are temporary.</p>}
      {!results.length && <p className="py-8">{onlySaved && !saved.length ? "Bookmark a sheet to see it here." : "No matching notes. Try another topic or clear the filters."}</p>}
      <div className="notes-grid">
        {results.map(n => (
          <article key={n.id}>
            <div className="notes-count">
              <small>{n.semester ? "SEM " + n.semester : "EXTRA"} {n.code && " / " + n.code}</small>
              <button aria-label={"Bookmark " + n.title} aria-pressed={saved.includes(n.id)} onClick={() => toggle(n.id)}>
                {saved.includes(n.id) ? <FaBookmark/> : <FaRegBookmark/>}
              </button>
            </div>
            <p>{n.subject}</p>
            <h2>{n.title}</h2>
            <div className="notes-actions">
              <button onClick={() => {setActive(n); reader.current.showModal();}}>Read notes</button>
              <a href={pdfPath(n)} download={n.id+".pdf"} aria-label={"Download " + n.title + " PDF"}><FaDownload/> PDF</a>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm">Bookmarks stay in this browser. Download the PDF for offline reading.</p>
      <dialog ref={reader} aria-labelledby="sheet-title" onClose={() => setActive(null)}>
        <div className="notes-count">
          <small>{active?.subject}</small>
          <button aria-label="Close notes" onClick={() => reader.current.close()}><FaTimes/></button>
        </div>
        {active && <div key={active.id}>
          <h2 id="sheet-title">{active.title}</h2>
          <p>{active.concept}</p>
          <pre>{active.example}</pre>
          <strong>Try it</strong>
          <p>{active.question}</p>
          <details><summary>Check your answer</summary><p>{active.answer}</p></details>
          <div className="notes-actions">
            <a href={pdfPath(active)} target="_blank" rel="noopener">Open PDF ↗</a>
            <a href={pdfPath(active)} download={active.id+".pdf"}><FaDownload/> Download PDF</a>
          </div>
        </div>}
      </dialog>
    </section>
  );
}
