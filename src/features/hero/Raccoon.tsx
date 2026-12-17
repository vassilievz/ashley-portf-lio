export function Raccoon() {
  return (
    <div className="raccoon" aria-hidden="true">
      <svg className="raccoon-head" viewBox="0 0 200 140" fill="none" stroke="#472d3c" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <linearGradient id="fur" x2="0" y2="1">
            <stop stopColor="#c6b6b7"/>
            <stop offset="1" stopColor="#988791"/>
          </linearGradient>
          <g id="ear">
            <path fill="#fff5e6" d="M41 66C29 54 27 22 36 17Q48 10 78 37Z"/>
            <path fill="#745965" strokeWidth="2.4" d="M44 53Q35 21 47 27Q59 31 66 41Z"/>
            <path fill="#f29cae" stroke="none" d="M45 49Q41 31 49 36L60 43Z"/>
          </g>
          <g id="eye">
            <ellipse cx="71" cy="81" rx="10" ry="12" fill="#301d2c" stroke="#301d2c"/>
            <path d="M65 86Q71 93 77 86Q71 89 65 86" fill="#ad766f" stroke="#ad766f" strokeWidth="1.5"/>
            <circle cx="68" cy="76" r="4" fill="#fff" stroke="none"/>
            <circle cx="76" cy="82" r="1.8" fill="#fff" stroke="none"/>
          </g>
          <g id="cheek" stroke="none">
            <path fill="#fff4df" d="M33 78Q47 62 63 57C77 52 83 67 93 76L101 87V123H48L28 98L38 97L24 83Z"/>
            <path fill="#594351" d="M31 80C53 78 59 54 76 64Q86 70 94 87C85 101 64 111 47 99L38 89L42 90Z"/>
            <ellipse cx="51" cy="96" rx="11" ry="5.5" fill="#f19aa9" transform="rotate(12 51 96)"/>
            <path d="M47 94l-2 3m8-2-2 3m8-2-2 3" stroke="#c35d7b" strokeWidth="1.6"/>
            <path d="M63 52Q69 46 75 50" stroke="#634e58" strokeWidth="3"/>
          </g>
          <path id="face" d="M100 29Q89 21 81 24L87 30Q53 31 41 57L31 71L37 70L22 84L33 85L24 96L36 95Q43 119 100 125Q156 119 164 95L176 96L167 85L178 84L163 70L169 71L159 57Q146 32 111 29L116 22Q108 22 100 29Z"/>
          <clipPath id="face-cut"><use href="#face"/></clipPath>
        </defs>
        <g transform="rotate(-5 100 100)">
          <use href="#ear"/>
          <use href="#ear" transform="translate(200) scale(-1 1)"/>
          <use href="#face" fill="url(#fur)"/>
          <g clipPath="url(#face-cut)">
            <use href="#cheek"/>
            <use href="#cheek" transform="translate(200) scale(-1 1)"/>
            <path fill="#fff4df" stroke="none" d="M73 111Q91 93 94 66Q100 47 106 66Q109 93 127 111L100 132Z"/>
          </g>
          <use href="#face"/>
          <g className="raccoon-eyes">
            <use href="#eye"/>
            <use href="#eye" transform="translate(200) scale(-1 1)"/>
          </g>
          <path d="M100 95v4m-9 1q4 6 9-1 5 7 9 1" strokeWidth="2.5"/>
          <path fill="#35202c" d="M92 89C92 84 108 84 108 89Q100 101 92 89Z"/>
          <path d="M96 89l3-1" stroke="#fff4df" strokeWidth="1.6"/>
          <g transform="translate(143 44) rotate(19)" strokeWidth="2.6">
            <path fill="#f991b1" d="M0 0C-18-14-22-10-20 2S-16 14 0 5Q20 17 19 6C23-13 18-13 0 0Z"/>
            <path d="M-12 1l9 2m7-1 8-2" stroke="#ad496b" strokeWidth="2"/>
            <circle r="5.5" cy="2" fill="#ffc0cf"/>
          </g>
        </g>
        <path fill="#ffcf7e" strokeWidth="2" d="M18 44Q19 55 27 56Q19 57 18 68Q17 57 9 56Q17 55 18 44Z"/>
        <path stroke="#c85980" d="M178 50l6-9m-2 19 10-4"/>
      </svg>
      <svg className="raccoon-paws" viewBox="0 0 200 140">
        <g id="little-paw" stroke="#472d3c" strokeWidth="3.2" strokeLinecap="round">
          <ellipse cx="50" cy="126" rx="23" ry="5" fill="#ab486f" opacity=".18" stroke="none"/>
          <path fill="#87717e" d="M31 117C31 99 63 94 69 112Q75 128 62 126Q55 133 46 128Q31 131 31 117Z"/>
          <path d="M45 127q-4-4-2-10m18 9q-4-3-3-10" fill="none"/>
          <path d="M40 111q5-5 11-5" fill="none" stroke="#bfa9b1" strokeWidth="2.5"/>
        </g>
        <use href="#little-paw" transform="translate(200 -2) scale(-1 1)"/>
      </svg>
    </div>
  )
}
