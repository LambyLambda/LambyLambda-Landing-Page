import Owl from './Owl.jsx';

// Small illustrated props drawn next to the owl (viewBox 120x120). All original, in the LAM palette.
const PROPS = {
  laptop: (<>
    <rect x="22" y="30" width="80" height="48" rx="7" fill="#0f2a7a" />
    <rect x="31" y="40" width="34" height="5" rx="2.500" fill="#ffb800" /><rect x="31" y="51" width="52" height="5" rx="2.500" fill="#fff" opacity=".85" /><rect x="31" y="62" width="24" height="5" rx="2.500" fill="#ff6b6b" />
    <rect x="8" y="78" width="108" height="9" rx="4.500" fill="#14213d" />
  </>),
  rocket: (<>
    <path d="M60 6C80 28 82 58 73 86H47C38 58 40 28 60 6Z" fill="#fff" />
    <circle cx="60" cy="42" r="10" fill="#1e4fd0" /><circle cx="57" cy="39" r="3" fill="#fff" opacity=".7" />
    <path d="M47 70L30 94l17-8z" fill="#ff6b6b" /><path d="M73 70l17 24-17-8z" fill="#ff6b6b" />
    <path d="M51 88Q60 118 69 88z" fill="#ffb800" />
    <circle cx="20" cy="22" r="3" fill="#ffd25a" /><circle cx="100" cy="36" r="2.500" fill="#fff" /><circle cx="94" cy="12" r="3.500" fill="#ffd25a" />
  </>),
  trophy: (<>
    <path d="M36 12H84V44A24 24 0 0 1 36 44Z" fill="#ffb800" />
    <path d="M36 20H24V32A12 12 0 0 0 36 44M84 20H96V32A12 12 0 0 1 84 44" fill="none" stroke="#ffb800" strokeWidth="6" />
    <rect x="54" y="66" width="12" height="16" fill="#ffb800" /><rect x="38" y="82" width="44" height="11" rx="4" fill="#eba00c" />
    <path d="M60 22l4 9 10 1-7.500 6.500 2.500 10L60 44l-9 4.500 2.500-10L46 32l10-1z" fill="#fff" />
  </>),
  bulb: (<>
    <circle cx="60" cy="46" r="30" fill="#ffd25a" /><circle cx="50" cy="36" r="8" fill="#fff" opacity=".5" />
    <rect x="46" y="76" width="28" height="9" rx="4" fill="#14213d" /><rect x="50" y="87" width="20" height="7" rx="3.500" fill="#14213d" />
    <path d="M60 4v9M22 18l6 6M98 18l-6 6M8 48h9M103 48h9" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
  </>),
  book: (<>
    <path d="M60 32C44 24 26 26 12 32V88C26 82 44 80 60 88Z" fill="#fff" /><path d="M60 32C76 24 94 26 108 32V88C94 82 76 80 60 88Z" fill="#e6edfb" />
    <path d="M22 44h26M22 54h26M22 64h20M72 44h26M72 54h26" stroke="#1e4fd0" strokeWidth="3.500" strokeLinecap="round" opacity=".55" />
    <path d="M84 24v26l7-5 7 5V26z" fill="#ff6b6b" />
  </>),
  team: (<>
    <circle cx="30" cy="40" r="13" fill="#ffb800" /><circle cx="60" cy="30" r="14" fill="#ff6b6b" /><circle cx="90" cy="40" r="13" fill="#fff" />
    <rect x="16" y="56" width="28" height="34" rx="14" fill="#ffb800" /><rect x="45" y="48" width="30" height="40" rx="15" fill="#ff6b6b" /><rect x="76" y="56" width="28" height="34" rx="14" fill="#fff" />
    <g fill="#14213d"><circle cx="25" cy="38" r="2" /><circle cx="35" cy="38" r="2" /><circle cx="55" cy="28" r="2" /><circle cx="65" cy="28" r="2" /><circle cx="85" cy="38" r="2" /><circle cx="95" cy="38" r="2" /></g>
    <path d="M26 45q4 4 8 0M56 35q4 4 8 0M86 45q4 4 8 0" fill="none" stroke="#14213d" strokeWidth="1.800" strokeLinecap="round" />
  </>),
  game: (<>
    <rect x="10" y="36" width="100" height="50" rx="25" fill="#14213d" />
    <rect x="27" y="52" width="24" height="8" rx="3" fill="#fff" /><rect x="35" y="44" width="8" height="24" rx="3" fill="#fff" />
    <circle cx="82" cy="52" r="6" fill="#ff6b6b" /><circle cx="95" cy="62" r="6" fill="#ffb800" />
    <path d="M52 20q8-14 16 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
  </>),
};

/** Owl + a prop on a rounded colored tile. kind: laptop | rocket | trophy | bulb | book | team | game. */
export default function Scene({ kind = 'laptop', tone = 'blue', mood = 'happy', label }) {
  return (
    <div className={`scene tone-${tone}`} role="img" aria-label={label || 'LAM'}>
      <i className="sc1" /><i className="sc2" />
      <Owl mood={mood} size={128} className="scene-owl" />
      <svg className="scene-prop" viewBox="0 0 120 120" aria-hidden="true">{PROPS[kind]}</svg>
    </div>
  );
}
