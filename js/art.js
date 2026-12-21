// Die drei selbst gezeichneten Karten verwenden denselben Rahmen.
document.querySelector('#landscape').innerHTML = `
<svg viewBox="0 0 640 410" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sea" x2=".3" y2="1">
      <stop stop-color="#4decec"/><stop offset="1" stop-color="#177bc2"/>
    </linearGradient>
    <linearGradient id="fire" x2=".3" y2="1">
      <stop stop-color="#ffac72"/><stop offset="1" stop-color="#ed4f58"/>
    </linearGradient>
    <linearGradient id="sun" x2=".35" y2="1">
      <stop stop-color="#ffef80"/><stop offset=".65" stop-color="#ffcf39"/><stop offset="1" stop-color="#ff9d1c"/>
    </linearGradient>
    <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.25" fill="#07383e" opacity=".24"/>
    </pattern>
    <path id="shine" d="M0-15Q2-2 12 0Q2 2 0 15Q-2 2-12 0Q-2-2 0-15Z"/>
    <g id="frame" stroke="#103638" stroke-width="4" stroke-linejoin="round">
      <rect x="-98" y="-138" width="196" height="276" rx="16" transform="translate(0 6)" fill="#12363a"/>
      <rect x="-98" y="-138" width="196" height="276" rx="16" fill="#fffbed"/>
      <rect x="-87" y="-127" width="174" height="254" rx="9" stroke-width="2.8" fill="currentColor"/>
      <path d="M-85-117q0-8 9-8h152q9 0 9 8v234q0 8-9 8H-76q-9 0-9-8Z" stroke="none" fill="url(#dots)"/>
      <path d="M-85-48 0 0-85-20ZM-83-124 0 0-50-125ZM-21-125 0 0 12-125ZM51-125 0 0 83-116ZM85-66 0 0 85-24ZM85 5 0 0 85 34ZM85 77 0 0 77 125ZM44 125 0 0 12 125ZM-32 125 0 0-56 125ZM-85 109 0 0-85 57ZM-85 38 0 0-85 5Z" fill="#fff" opacity=".43" stroke="none"/>
      <circle r="65" fill="currentColor" stroke-width="3"/>
      <circle r="57" stroke="#fffbea" stroke-width="2.5"/>
      <g fill="#fffbed" stroke-width="2.5">
        <use href="#shine" x="-65" y="-102"/><use href="#shine" x="65" y="102"/>
        <circle cx="63" cy="-102" r="5"/><circle cx="-63" cy="102" r="5"/>
      </g>
      <path d="M-85-92 85-34V-75L-62-125H-77q-8 0-8 8ZM-85 61 85 117v-11L-85 50Z" fill="white" opacity=".22" stroke="none"/>
    </g>
    <path id="bolt" d="M5-84-50 13-9 12-30 87 56-23 13-19 42-84Z" stroke-linejoin="round" stroke-width="5" stroke="#103638"/>
    <g id="spark" fill="#ffd43f" stroke="#103638" stroke-width="2.3">
      <use href="#shine"/>
    </g>
  </defs>
  <g stroke="white" stroke-width="3" opacity=".86" stroke-linecap="round">
    <path d="M26 256C-24 190 190 79 370 79S673 111 569 213" stroke-dasharray="6 10"/>
    <path d="M42 279q22 15 71 8M495 260q133-64 111-113"/>
  </g>
  <ellipse cx="314" cy="366" rx="198" ry="15" fill="#145355" opacity=".13"/>
  <g transform="translate(178 215) rotate(-23) scale(.91)">
    <use href="#frame" color="#33a6dc"/>
    <path d="M0-77C-12-47-51-13-51 13a51 51 0 0 0 102 0C51-13 12-47 0-77Z" fill="url(#sea)" stroke="#103638" stroke-width="5"/>
    <path d="M-35 4q-5 23 15 31" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
  </g>
  <g transform="translate(460 216) rotate(23) scale(.91)">
    <use href="#frame" color="#ff7461"/>
    <path d="M-3-79C23-65 42-30 34-4Q48-10 50-26C78 28 40 65 0 65S-70 23-45-32Q-43-10-25-3C-28-30 4-42-3-79Z" fill="#ff542d" stroke="#103638" stroke-width="5" stroke-linejoin="round"/>
    <path d="M9-20Q42 22 17 45Q-5 64-24 37Q-32 25-16 7Q-12 22-4 19Q8 10 9-20Z" fill="#ffde55"/>
    <path d="M9 10Q23 34 3 39Q-8 38-3 27Z" fill="#fff9d6"/>
  </g>
  <g transform="translate(318 192) rotate(-6) scale(1.09)">
    <use href="#frame" color="#ffd337"/>
    <use href="#bolt" transform="translate(3 6)" fill="#103638"/>
    <use href="#bolt" fill="#fff9da"/>
    <path d="M10-78 33-78 3-13 43-16-16 62 8 2-27 4Z" fill="url(#sun)"/>
    <path d="m-25 98 21 3m12 0 22-3" stroke="#103638" stroke-width="3" stroke-linecap="round"/>
    <use href="#shine" transform="translate(4 101) scale(.55)" fill="#103638"/>
  </g>
  <g fill="white">
    <use href="#shine" transform="translate(75 70) scale(1.5)"/>
    <use href="#shine" x="554" y="70"/><use href="#shine" x="35" y="312"/>
    <use href="#shine" transform="translate(589 292) scale(1.4)"/>
    <use href="#shine" x="196" y="374"/>
  </g>
  <use href="#spark" transform="translate(46 116) scale(1.4)"/>
  <use href="#spark" transform="translate(511 65) scale(1.6)"/>
  <use href="#spark" transform="translate(556 324) scale(1.7)"/>
  <use href="#spark" x="95" y="347"/>
  <path d="m95 103 11 8m-4-34 16 22m462 22 18-12m-25 2 5-14" stroke="#103638" stroke-width="4" stroke-linecap="round"/>
</svg>`;
