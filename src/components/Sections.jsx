import { useState } from 'react';
import Owl from './Owl.jsx';
import Scene from './Scene.jsx';
import { Arrow, Family, Hands, Laptop, Sparkle, Teacher, Users, Calendar, Check } from './Icons.jsx';
import { CONTACT } from '../config.js';
import { GALLERY, REVIEWS } from '../content.js';

const TONES = ['blue', 'yellow', 'coral'];
const Head = ({ title, sub }) => (<><h2 className="reveal">{title}</h2>{sub && <p className="sub reveal">{sub}</p>}</>);

/** Three goals, each with an owl scene. */
export function Gains({ t }) {
  const kinds = ['book', 'rocket', 'team'];
  return (
    <section className="section tint">
      <div className="wrap">
        <Head title={t.gains.title} sub={t.gains.sub} />
        <div className="trio">
          {t.gains.items.map((x, i) => (
            <article key={x.t} className="gain reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <Scene kind={kinds[i]} tone={TONES[i]} mood={i === 1 ? 'wave' : 'happy'} label={x.t} />
              <h3>{x.t}</h3><p>{x.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Numbered teaching principles on alternating rows. */
export function Teach({ t }) {
  const kinds = ['rocket', 'bulb', 'game'];
  return (
    <section className="section">
      <div className="wrap">
        <Head title={t.teach.title} sub={t.teach.sub} />
        <div className="rows">
          {t.teach.items.map((x, i) => (
            <article key={x.t} className={`row-item ${i % 2 ? 'flip' : ''} reveal`}>
              <Scene kind={kinds[i]} tone={TONES[(i + 1) % 3]} mood={i === 1 ? 'wave' : 'happy'} label={x.t} />
              <div className="row-text"><span className="big-num">{i + 1}</span><h3>{x.t}</h3><p>{x.d}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The LAM platform + live classes + one unified curriculum. */
export function Platform({ t }) {
  const icons = [Laptop, Users, Sparkle];
  return (
    <section className="section platform">
      <span className="blob b-yellow" /><span className="blob b-coral" />
      <div className="wrap">
        <h2 className="reveal">{t.platform.title}</h2><p className="sub reveal">{t.platform.sub}</p>
        <div className="trio">
          {t.platform.items.map((x, i) => {
            const Icon = icons[i];
            return (
              <article key={x.t} className="plat reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="plat-icon"><Icon width={30} height={30} /></span>
                <h3>{x.t}</h3><p>{x.d}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Why LAM, split into "for parents" and "for kids" tabs. */
export function WhyTabs({ t }) {
  const [tab, setTab] = useState('parents');
  const cards = tab === 'parents' ? t.why.parentCards : t.why.kidCards;
  const icons = tab === 'parents' ? [Sparkle, Calendar, Teacher, Family] : [Sparkle, Hands, Users, Laptop];
  return (
    <section id="why" className="section">
      <div className="wrap">
        <h2 className="reveal">{t.why.title}</h2>
        <div className="seg why-seg" role="tablist">
          {['parents', 'kids'].map((k) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{t.why[k]}</button>
          ))}
        </div>
        <div className="why-grid" key={tab}>
          {cards.map((x, i) => {
            const Icon = icons[i];
            return (
              <article key={x.t} className={`why-card c${i % 3} ${tab === 'kids' && i === 0 ? 'ai' : ''}`} style={{ animationDelay: `${i * 70}ms` }}>
                <span className="why-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="bento-icon"><Icon width={26} height={26} /></span>
                <h3>{x.t}</h3><p>{x.d}</p>
              </article>
            );
          })}
          <div className="why-owl"><Owl mood={tab === 'kids' ? 'wave' : 'happy'} size={150} /></div>
        </div>
      </div>
    </section>
  );
}

/** Class photos (from content.js) or, until there are some, owl illustrations. */
export function Gallery({ t }) {
  const kinds = ['game', 'bulb', 'trophy', 'team', 'rocket', 'laptop'];
  const tiles = GALLERY.length
    ? GALLERY.map((g, i) => <figure key={g.src} className={`tile t${i % 6}`}><img src={g.src} alt={g.alt || ''} loading="lazy" /></figure>)
    : t.gallery.tiles.map((label, i) => <figure key={label} className={`tile t${i % 6}`}><Scene kind={kinds[i]} tone={TONES[i % 3]} label={label} /><figcaption>{label}</figcaption></figure>);
  return (
    <section className="section tint">
      <div className="wrap">
        <Head title={t.gallery.title} sub={t.gallery.sub} />
        <div className="gallery reveal">{tiles}</div>
      </div>
    </section>
  );
}

/** Shown only when real reviews exist in content.js. */
export function Reviews({ t, lang }) {
  if (!REVIEWS.length) return null;
  const pick = (v) => (typeof v === 'string' ? v : v?.[lang] ?? v?.ar ?? '');
  return (
    <section className="section">
      <div className="wrap">
        <Head title={t.reviews.title} sub={t.reviews.sub} />
        <div className="trio">
          {REVIEWS.map((r, i) => (
            <figure key={`${r.name}-${i}`} className="review reveal">
              <blockquote>{pick(r.text)}</blockquote>
              <figcaption>
                {r.photo ? <img src={r.photo} alt="" /> : <span className="avatar">{(r.name || '?').charAt(0)}</span>}
                <span><b>{r.name}</b><small>{pick(r.role)}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Call-to-action banner that leads to the apply form. */
export function Consult({ t, onConsult, waLink }) {
  return (
    <section className="consult-wrap">
      <div className="wrap">
        <div className="consult reveal">
          <Owl mood="wave" size={150} className="consult-owl" />
          <div className="consult-text">
            <h2>{t.consult.title}</h2><p>{t.consult.text}</p>
            <div className="hero-cta">
              <button className="btn btn-primary btn-lg" type="button" onClick={onConsult}>{t.consult.cta} <Arrow width={20} height={20} /></button>
              {CONTACT.whatsapp && <a className="btn btn-ghost btn-lg" href={waLink(CONTACT.whatsapp)} target="_blank" rel="noopener noreferrer">{t.consult.chat}</a>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export { Check };
