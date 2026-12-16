import { useEffect, useMemo, useRef, useState } from 'react';
import { API_BASE, API_KEY } from '../config.js';
import { Calendar, Check, Clock, Close, Sparkle, Users } from './Icons.jsx';

const num = (v) => (v === null || v === undefined || v === '' ? null : String(Number(v)));
// Objectives are free text, one per line; strip bullets so they read as a checklist.
const lines = (text) => String(text ?? '').split(/\r?\n/).map((l) => l.replace(/^[\s\-*•·\d.)]+/, '').trim()).filter(Boolean);

export default function CourseModal({ course, tone, t, onClose, onApply }) {
  const [state, setState] = useState({ status: 'loading', levels: [] });
  const [open, setOpen] = useState(0);
  const closeRef = useRef(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  useEffect(() => {
    let alive = true;
    setState({ status: 'loading', levels: [] });
    fetch(`${API_BASE}/public/courses/${course.id}/curriculum`, { headers: API_KEY ? { 'X-Api-Key': API_KEY } : {} })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((b) => alive && setState({ status: 'ok', levels: b.data?.levels ?? [] }))
      .catch(() => alive && setState({ status: 'error', levels: [] }));
    return () => { alive = false; };
  }, [course.id]);

  // "What you'll learn" = the session objectives of the published curriculum, without repeats.
  const outcomes = useMemo(() => {
    const seen = new Set(); const out = [];
    for (const l of state.levels) for (const s of l.sessions) for (const o of lines(s.objectives)) { const k = o.toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push(o); } }
    return out;
  }, [state.levels]);
  const totalSessions = state.levels.reduce((n, l) => n + l.sessions.length, 0);
  const m = t.modal;
  const facts = [
    { Icon: Users, text: t.programs.ages(course.minAge, course.maxAge) },
    num(course.defaultDurationWeeks) && { Icon: Calendar, text: `${num(course.defaultDurationWeeks)} ${m.weeks}` },
    num(course.defaultSessionsPerWeek) && { Icon: Sparkle, text: `${num(course.defaultSessionsPerWeek)} ${m.perWeek}` },
    num(course.defaultSessionDurationHours) && { Icon: Clock, text: `${num(course.defaultSessionDurationHours)} ${m.hours}` },
  ].filter(Boolean);

  return (
    <div className="modal-back" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`modal tone-${tone}`} role="dialog" aria-modal="true" aria-labelledby="course-title">
        <header className="modal-head">
          <button ref={closeRef} className="modal-x" type="button" onClick={onClose} aria-label={m.close}><Close /></button>
          <span className="modal-letter">{(course.name || '?').trim().charAt(0).toUpperCase()}</span>
          <h3 id="course-title">{course.name}</h3>
          <ul className="facts">{facts.map(({ Icon, text }) => <li key={text}><Icon width={16} height={16} />{text}</li>)}</ul>
        </header>
        <div className="modal-body">
          {course.description && <p className="modal-desc">{course.description}</p>}
          <p className="ai-note"><Sparkle width={18} height={18} /> {t.why.items[0].d}</p>

          {state.status === 'loading' && <p className="muted">{m.loading}</p>}
          {state.status === 'error' && <p className="muted">{m.error}</p>}
          {state.status === 'ok' && state.levels.length === 0 && <p className="muted">{m.soon}</p>}

          {outcomes.length > 0 && (
            <section>
              <h4>{m.learn}</h4>
              <ul className="outcomes">{outcomes.slice(0, 12).map((o) => <li key={o}><Check width={18} height={18} />{o}</li>)}</ul>
            </section>
          )}

          {state.levels.length > 0 && (
            <section>
              <h4>{m.curriculum} <small>{state.levels.length} {m.levels} · {totalSessions} {m.sessions}</small></h4>
              {state.levels.map((l, i) => (
                <div key={l.levelNumber} className={`lvl ${open === i ? 'open' : ''}`}>
                  <button type="button" className="lvl-head" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                    <span className="lvl-num">{l.levelNumber}</span>
                    <span className="lvl-title"><b>{l.name}</b><small>{l.sessions.length} {m.sessions}</small></span>
                    <i className="chev" />
                  </button>
                  {open === i && (
                    <div className="lvl-body">
                      {l.description && <p className="muted">{l.description}</p>}
                      <ol className="sess">
                        {l.sessions.map((s, n) => (
                          <li key={`${s.position}-${s.title}`}>
                            <span className="sess-n">{n + 1}</span>
                            <div>
                              <b>{s.title}</b>
                              {s.description && <p>{s.description}</p>}
                              {lines(s.objectives).length > 0 && <ul className="obj">{lines(s.objectives).map((o) => <li key={o}>{o}</li>)}</ul>}
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}
        </div>
        <footer className="modal-foot">
          <button className="btn btn-primary btn-lg" type="button" onClick={() => onApply(course.id)}>{t.programs.apply}</button>
          <button className="btn btn-ghost" type="button" onClick={onClose}>{m.close}</button>
        </footer>
      </div>
    </div>
  );
}
