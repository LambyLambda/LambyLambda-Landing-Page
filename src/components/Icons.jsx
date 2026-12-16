// Small inline icons (no extra dependency). All use currentColor.
const base = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const I = (children, fill) => (p) => <svg {...base} {...(fill ? { fill: 'currentColor', stroke: 'none' } : {})} {...p}>{children}</svg>;

export const WhatsApp = I(<><path d="M3 21l1.600-4.800A9 9 0 1 1 8 19.600z" /><path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1.200-1.500-2-1-.8.800a4 4 0 0 1-1.800-1.800l.8-.8-1-2z" /></>);
export const Phone = I(<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />);
export const Mail = I(<><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m3.500 7 8.500 6 8.500-6" /></>);
export const Facebook = I(<path d="M14 9V7.500c0-.8.200-1.200 1.300-1.200H17V3h-2.600C11.700 3 10.500 4.600 10.500 7v2H8v3.200h2.500V21H14v-8.800h2.700L17 9z" />, true);
export const Instagram = I(<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.200" cy="6.800" r="1" fill="currentColor" stroke="none" /></>);
export const Sparkle = I(<><path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z" /><path d="M19 15l.8 2.200L22 18l-2.200.8L19 21l-.8-2.200L16 18l2.200-.8z" /></>);
export const Hands = I(<><path d="M8 11V5.500a1.500 1.500 0 0 1 3 0V10" /><path d="M11 9V4.500a1.500 1.500 0 0 1 3 0V10" /><path d="M14 9.500V6a1.500 1.500 0 0 1 3 0v7" /><path d="M8 11a1.500 1.500 0 0 0-3 0v3a7 7 0 0 0 7 7h1a6 6 0 0 0 6-6v-2" /></>);
export const Teacher = I(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>);
export const Laptop = I(<><rect x="4" y="5" width="16" height="11" rx="2" /><path d="M2 20h20" /></>);
export const Family = I(<><circle cx="9" cy="7" r="3" /><circle cx="17" cy="9" r="2.200" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M15.500 14.500A4.500 4.500 0 0 1 21 19" /></>);
export const Check = I(<path d="m5 12.500 4.500 4.500L19 7.500" />);
export const Close = I(<path d="M6 6l12 12M18 6 6 18" />);
export const Clock = I(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>);
export const Calendar = I(<><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></>);
export const Users = I(<><circle cx="9" cy="8" r="3.500" /><path d="M2.500 20a6.500 6.500 0 0 1 13 0" /><path d="M16 4.500a3.500 3.500 0 0 1 0 7M18 14.500a6.500 6.500 0 0 1 3.500 5.500" /></>);
export const Arrow = I(<path d="M5 12h14M13 6l6 6-6 6" />);
