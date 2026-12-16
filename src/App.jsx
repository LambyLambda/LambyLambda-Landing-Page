import { useEffect, useState } from 'react';
import { T } from './i18n.js';
import { API_BASE, API_KEY, CONTACT } from './config.js';
import Owl from './components/Owl.jsx';
import ApplyForm from './components/ApplyForm.jsx';
import CourseModal from './components/CourseModal.jsx';
import { Arrow, Calendar, Facebook, Family, Hands, Instagram, Laptop, Mail, Phone, Sparkle, Teacher, WhatsApp } from './components/Icons.jsx';
import markLight from './assets/lam-mark.png';
import markDark from './assets/lam-mark-on-dark.png';

const initialLang = () => { try { return localStorage.getItem('lam-lang') === 'en' ? 'en' : 'ar'; } catch { return 'ar'; } };
const WHY_ICONS = [Sparkle, Hands, Teacher, Laptop, Family];
const waLink = (n) => `https://wa.me/${n.replace(/\D/g, '')}`;
const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

function Logo({ t, dark }) {
  return (
    <a className={`logo ${dark ? 'dark' : ''}`} href="#top" aria-label="LAM by Lambda">
      <img src={dark ? markDark : markLight} alt="" />
      <span><b>LAM</b><small>{t.brandSub}</small></span>
    </a>
  );
}

// Fade/slide elements in as they scroll into view (skipped when the visitor prefers reduced motion).
function useReveal(deps) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach((e) => e.classList.add('in')); return undefined; }
    const io = new IntersectionObserver((list) => list.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const [courses, setCourses] = useState({ list: [], status: 'loading' });
  const [selected, setSelected] = useState(null);
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(null);
  const t = T[lang];
  useReveal([courses.list.length, lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    try { localStorage.setItem('lam-lang', lang); } catch { /* ignore */ }
  }, [lang, t.dir]);

  useEffect(() => {
    fetch(`${API_BASE}/public/courses`, { headers: API_KEY ? { 'X-Api-Key': API_KEY } : {} })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((b) => setCourses({ list: b.data ?? [], status: 'ok' }))
      .catch(() => setCourses({ list: [], status: 'error' }));
  }, []);

  const apply = (id) => { setSelected(id ?? null); setOpen(null); setMenu(false); setTimeout(() => goTo('apply'), 30); };
  const nav = (id) => (e) => { e.preventDefault(); setMenu(false); goTo(id); };
  const tones = ['blue', 'yellow', 'coral'];

  return (
    <div id="top">
      <header className="nav">
        <div className="wrap nav-in">
          <Logo t={t} />
          <nav className={menu ? 'open' : ''} aria-label="Main">
            <a href="#programs" onClick={nav('programs')}>{t.nav.programs}</a>
            <a href="#how" onClick={nav('how')}>{t.nav.how}</a>
            <a href="#why" onClick={nav('why')}>{t.nav.why}</a>
            <a href="#faq" onClick={nav('faq')}>{t.nav.faq}</a>
          </nav>
          <div className="nav-actions">
            <button className="lang" type="button" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{t.switchTo}</button>
            <button className="btn btn-yellow" type="button" onClick={() => apply()}>{t.nav.apply}</button>
            <button className="burger" type="button" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><i /><i /><i /></button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <span className="blob b-yellow" /><span className="blob b-coral" /><span className="blob b-small" />
          <div className="wrap hero-in">
            <div className="hero-text">
              <p className="kicker">{t.hero.kicker}</p>
              <h1>{t.hero.title}</h1>
              <p className="lead">{t.hero.text}</p>
              <div className="hero-cta">
                <button className="btn btn-yellow btn-lg" type="button" onClick={() => apply()}>{t.hero.cta}</button>
                <button className="btn btn-outline btn-lg" type="button" onClick={() => goTo('programs')}>{t.hero.more}</button>
              </div>
            </div>
            <div className="hero-art"><div className="halo" /><Owl mood="wave" size={280} className="owl" /></div>
          </div>
        </section>

        {courses.list.length > 0 && (
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map((k) => <div key={k}>{courses.list.map((c) => <span key={`${k}-${c.id}`}><Sparkle width={18} height={18} />{c.name}</span>)}</div>)}
            </div>
          </div>
        )}

        <section id="programs" className="section">
          <div className="wrap">
            <h2 className="reveal">{t.programs.title}</h2><p className="sub reveal">{t.programs.sub}</p>
            {courses.status === 'loading' && <p className="muted">{t.programs.loading}</p>}
            {courses.status === 'error' && <p className="muted">{t.programs.error}</p>}
            {courses.status === 'ok' && courses.list.length === 0 && <p className="muted">{t.programs.empty}</p>}
            <div className="cards">
              {courses.list.map((c, i) => {
                const tone = tones[i % 3];
                return (
                  <article key={c.id} className={`course tone-${tone} reveal`} style={{ transitionDelay: `${i * 80}ms` }}>
                    <button className="course-hit" type="button" onClick={() => setOpen({ course: c, tone })} aria-label={`${c.name} — ${t.programs.details}`} />
                    <div className="course-top">
                      <i className="c1" /><i className="c2" />
                      <span className="course-letter">{(c.name || '?').trim().charAt(0).toUpperCase()}</span>
                      <span className="pill-age">{t.programs.ages(c.minAge, c.maxAge)}</span>
                    </div>
                    <div className="course-body">
                      <h3>{c.name}</h3>
                      {c.description && <p className="clamp">{c.description}</p>}
                      <div className="tags"><span>{t.programs.modeAll}</span>{c.defaultSessionsPerWeek && <span><Calendar width={14} height={14} />{Number(c.defaultSessionsPerWeek)} {t.modal.perWeek}</span>}</div>
                      <span className="more">{t.programs.details} <Arrow width={18} height={18} /></span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="how" className="section tint">
          <div className="wrap">
            <h2>{t.how.title}</h2>
            <ol className="steps">
              {t.how.steps.map((s, i) => <li key={s.t}><span className="num">{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p></li>)}
            </ol>
          </div>
        </section>

        <section id="why" className="section">
          <div className="wrap">
            <h2 className="reveal">{t.why.title}</h2>
            <div className="bento">
              {t.why.items.map((x, i) => {
                const Icon = WHY_ICONS[i % WHY_ICONS.length];
                return (
                  <div key={x.t} className={`bento-card ${i === 0 ? 'ai' : `tone-${tones[i % 3]}`} reveal`} style={{ transitionDelay: `${i * 70}ms` }}>
                    <span className="bento-icon"><Icon width={i === 0 ? 34 : 26} height={i === 0 ? 34 : 26} /></span>
                    <h3>{x.t}</h3><p>{x.d}</p>
                    {i === 0 && <><i className="spark s1" /><i className="spark s2" /><i className="spark s3" /></>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="faq" className="section tint">
          <div className="wrap narrow">
            <h2>{t.faq.title}</h2>
            {t.faq.items.map((x) => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}
          </div>
        </section>

        <section id="apply" className="section apply">
          <span className="blob b-yellow" /><span className="blob b-coral" />
          <div className="wrap narrow">
            <div className="apply-card">
              <h2>{t.apply.title}</h2><p className="sub">{t.apply.sub}</p>
              <ApplyForm t={t.apply} courses={courses.list} selectedCourse={selected} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap foot-in">
          <div><Logo t={t} dark /><p className="muted-w">{t.footer.adults}</p></div>
          <div className="contact">
            {(CONTACT.whatsapp || CONTACT.phone || CONTACT.email || CONTACT.facebook || CONTACT.instagram) && <h4>{t.footer.contact}</h4>}
            <div className="social">
              {CONTACT.whatsapp && <a className="wa" href={waLink(CONTACT.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><WhatsApp /></a>}
              {CONTACT.phone && <a className="ph" href={`tel:${CONTACT.phone}`} aria-label={CONTACT.phone} title={CONTACT.phone}><Phone /></a>}
              {CONTACT.email && <a className="em" href={`mailto:${CONTACT.email}`} aria-label={CONTACT.email} title={CONTACT.email}><Mail /></a>}
              {CONTACT.facebook && <a className="fb" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"><Facebook /></a>}
              {CONTACT.instagram && <a className="ig" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><Instagram /></a>}
            </div>
            {CONTACT.phone && <a className="phone-text" href={`tel:${CONTACT.phone}`} dir="ltr">{CONTACT.phone}</a>}
          </div>
        </div>
        <p className="copy">© {new Date().getFullYear()} LAM by Lambda · {t.footer.rights}</p>
      </footer>

      {CONTACT.whatsapp && <a className="fab" href={waLink(CONTACT.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label={t.footer.chat} title={t.footer.chat}><WhatsApp width={30} height={30} /></a>}
      {open && <CourseModal course={open.course} tone={open.tone} t={t} onClose={() => setOpen(null)} onApply={apply} />}
    </div>
  );
}
