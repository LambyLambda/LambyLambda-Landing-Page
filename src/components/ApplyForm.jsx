import { useEffect, useState } from 'react';
import { API_BASE, API_KEY } from '../config.js';
import Owl from './Owl.jsx';

const EMPTY = { who: 'STUDENT', name: '', studentName: '', phone: '', age: '', courseId: '', mode: 'NO_PREFERENCE', note: '', website: '' };
// Arabic-Indic digits are common on phones; the server only accepts 0-9.
const latinDigits = (s) => s.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const PHONE = /^\+?[0-9 ()-]{7,20}$/;

export default function ApplyForm({ t, courses, selectedCourse, consult }) {
  const [f, setF] = useState(EMPTY);
  const [state, setState] = useState({ busy: false, error: '', done: null });
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const parent = f.who === 'PARENT';

  useEffect(() => { if (consult) setF((x) => ({ ...x, note: x.note || consult.note })); }, [consult]);
  useEffect(() => { if (selectedCourse) setF((s) => ({ ...s, courseId: String(selectedCourse) })); }, [selectedCourse]);

  const submit = async (e) => {
    e.preventDefault();
    const phone = latinDigits(f.phone).trim();
    const age = Number(latinDigits(String(f.age)));
    if (!f.name.trim() || (parent && !f.studentName.trim()) || !f.courseId || !phone || !f.age) return setState({ busy: false, error: t.errors.required, done: null });
    if (!PHONE.test(phone)) return setState({ busy: false, error: t.errors.phone, done: null });
    if (!Number.isInteger(age) || age < 3 || age > 100) return setState({ busy: false, error: t.errors.age, done: null });

    const payload = {
      applicantType: parent ? 'PARENT_GUARDIAN' : 'STUDENT',
      applicantName: f.name.trim(), applicantPhone: phone,
      studentName: (parent ? f.studentName : f.name).trim(), studentAgeAtApplication: age,
      ...(parent ? { parentGuardianName: f.name.trim(), parentGuardianPhone: phone } : {}),
      courseId: Number(f.courseId), deliveryPreference: f.mode, notes: f.note.trim() || null, website: f.website,
    };
    setState({ busy: true, error: '', done: null });
    try {
      const res = await fetch(`${API_BASE}/public/applications`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', ...(API_KEY ? { 'X-Api-Key': API_KEY } : {}) }, body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => ({}));
      if (res.status === 429) throw new Error(t.errors.limit);
      if (!res.ok) throw new Error(t.errors.generic);
      setState({ busy: false, error: '', done: body?.data?.applicationNumber ?? '' });
      setF({ ...EMPTY });
    } catch (err) {
      setState({ busy: false, error: err.message || t.errors.generic, done: null });
    }
  };

  if (state.done !== null) {
    return (
      <div className="apply-done">
        <Owl mood="happy" size={150} />
        <h3>{t.thanks}</h3>
        <p>{t.received} {state.done && <strong>{state.done}</strong>}</p>
        <p className="muted">{t.next}</p>
        <button className="btn btn-ghost" type="button" onClick={() => setState({ busy: false, error: '', done: null })}>{t.another}</button>
      </div>
    );
  }
  return (
    <form className="apply-form" onSubmit={submit} noValidate>
      <div className="seg" role="radiogroup" aria-label={t.who}>
        {['STUDENT', 'PARENT'].map((w) => (
          <button key={w} type="button" role="radio" aria-checked={f.who === w} className={f.who === w ? 'on' : ''} onClick={() => setF((s) => ({ ...s, who: w }))}>
            {w === 'STUDENT' ? t.student : t.parent}
          </button>
        ))}
      </div>
      {consult && <div className="consult-hint">{consult.hint}</div>}
      {state.error && <div className="form-error" role="alert">{state.error}</div>}
      {/* Honeypot: hidden from people, bots tend to fill it in. */}
      <div className="hp" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} /></label></div>

      <div className="row">
        <label>{t.yourName}<input value={f.name} onChange={set('name')} maxLength={150} autoComplete="name" /></label>
        <label>{t.phone}<input value={f.phone} onChange={set('phone')} inputMode="tel" dir="ltr" autoComplete="tel" placeholder="01xxxxxxxxx" /></label>
      </div>
      <div className="row">
        {parent && <label>{t.studentName}<input value={f.studentName} onChange={set('studentName')} maxLength={150} /></label>}
        <label>{t.age}<input value={f.age} onChange={set('age')} inputMode="numeric" dir="ltr" maxLength={3} /></label>
      </div>
      <label>{t.course}
        <select value={f.courseId} onChange={set('courseId')}>
          <option value="">{t.choose}</option>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <fieldset className="chips">
        <legend>{t.mode}</legend>
        {Object.entries(t.modes).map(([k, label]) => (
          <label key={k} className={f.mode === k ? 'on' : ''}><input type="radio" name="mode" value={k} checked={f.mode === k} onChange={set('mode')} />{label}</label>
        ))}
      </fieldset>
      <label>{t.note}<textarea rows={2} value={f.note} onChange={set('note')} maxLength={1000} /></label>
      <button className="btn btn-primary btn-lg" type="submit" disabled={state.busy}>{state.busy ? t.sending : t.submit}</button>
    </form>
  );
}
