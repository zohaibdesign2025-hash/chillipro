import heroCollageImg from '../assets/images/ac_hero_collage_1795794437972.jpg';
import heroSachetAngleImg from '../assets/images/ac_hero_sachet_angle_1795794459708.jpg';
import sachetLifestyleImg from '../assets/images/ac_sachet_lifestyle_1795794437680.jpg';
import powderLifestyleImg from '../assets/images/ac_powder_lifestyle_1795794441226.jpg';
import electrolyteLifestyleImg from '../assets/images/ac_electrolyte_lifestyle_1795794438505.jpg';
import amberPeptidesImg from '../assets/images/ac_amber_peptides_1795794439686.jpg';
import emmaAmbassadorImg from '../assets/images/ac_emma_ambassador_1795794440299.jpg';
import customerAyshaImg from '../assets/images/ac_customer_aysha_1795794459414.jpg';
import customerKarenImg from '../assets/images/ac_customer_karen_1795794460550.jpg';
import reelRoutineImg from '../assets/images/ac_reel_routine_1795794462122.jpg';
import reelGlowImg from '../assets/images/ac_reel_glow_1795794460374.jpg';

function toSvgUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

export const AC_PACKSHOTS = {
  liquidDrink: toSvgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 340">
      <defs>
        <linearGradient id="boxY" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFF038"/>
          <stop offset="100%" stop-color="#EBD100"/>
        </linearGradient>
        <linearGradient id="sachetY" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFE600"/>
          <stop offset="65%" stop-color="#F7DA00"/>
          <stop offset="100%" stop-color="#D7BC00"/>
        </linearGradient>
        <filter id="sh" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity="0.16"/>
        </filter>
      </defs>
      <ellipse cx="210" cy="296" rx="145" ry="18" fill="#000" opacity="0.1"/>
      <g filter="url(#sh)">
        <rect x="65" y="138" width="215" height="148" rx="4" fill="url(#boxY)" stroke="#E3C900" stroke-width="1"/>
        <polygon points="65,138 92,118 302,118 280,138" fill="#FFF468"/>
        <polygon points="280,138 302,118 302,266 280,286" fill="#D4BA00"/>
        <text x="172" y="185" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="18" font-weight="bold" fill="#111">Absolute Collagen</text>
        <text x="172" y="216" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="#111">Collagen Drink</text>
        <text x="172" y="232" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#333">8000mg Hydrolysed Marine Collagen</text>
        <text x="172" y="268" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="600" fill="#222">14 × 10ml DAILY SACHETS</text>
      </g>
      <g transform="translate(278,108) rotate(-4)" filter="url(#sh)">
        <rect x="0" y="0" width="76" height="176" rx="6" fill="url(#sachetY)" stroke="#DEC400"/>
        <line x1="0" y1="16" x2="76" y2="16" stroke="#D1B700" stroke-dasharray="3 2"/>
        <text x="38" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="36" font-weight="bold" fill="#111">A</text>
        <text x="38" y="96" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="10" fill="#111">Absolute</text>
        <text x="38" y="109" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="10" fill="#111">Collagen</text>
        <text x="38" y="148" text-anchor="middle" font-family="sans-serif" font-size="7" font-weight="700" fill="#222">8000mg</text>
      </g>
    </svg>
  `),
  hydratePowder: toSvgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 340">
      <defs>
        <linearGradient id="boxCyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#87DFF3"/>
          <stop offset="100%" stop-color="#4AC5E2"/>
        </linearGradient>
        <linearGradient id="sachetCyan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7FDDF1"/>
          <stop offset="100%" stop-color="#2EB4D4"/>
        </linearGradient>
        <filter id="sh2" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity="0.16"/>
        </filter>
      </defs>
      <ellipse cx="205" cy="296" rx="145" ry="18" fill="#000" opacity="0.1"/>
      <g filter="url(#sh2)">
        <rect x="65" y="128" width="212" height="158" rx="4" fill="url(#boxCyan)"/>
        <polygon points="65,128 94,108 302,108 277,128" fill="#A6EAFA"/>
        <polygon points="277,128 302,108 302,266 277,286" fill="#3BAEC9"/>
        <rect x="82" y="146" width="84" height="20" rx="2" fill="#FFF12A"/>
        <text x="124" y="160" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="800" fill="#111">HYDRATE 2 GLOW™</text>
        <text x="172" y="198" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="18" font-weight="bold" fill="#111">Absolute Collagen</text>
        <text x="172" y="226" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#0B3E4D">Electrolytes + Collagen</text>
        <text x="172" y="266" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#0B3E4D">7 DAILY POWDER SACHETS</text>
      </g>
      <g transform="translate(278,104) rotate(-3)" filter="url(#sh2)">
        <rect x="0" y="0" width="76" height="178" rx="6" fill="url(#sachetCyan)"/>
        <rect x="0" y="0" width="76" height="24" rx="4" fill="#FFF02E"/>
        <text x="38" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="36" font-weight="bold" fill="#111">A</text>
        <text x="38" y="98" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="#0B3E4D">HYDRATE</text>
        <text x="38" y="112" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="#0B3E4D">2 GLOW</text>
      </g>
    </svg>
  `),
  powderPouch: toSvgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 340">
      <defs>
        <linearGradient id="pouchG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFF24A"/>
          <stop offset="60%" stop-color="#F7E500"/>
          <stop offset="100%" stop-color="#DEC600"/>
        </linearGradient>
        <filter id="sh3" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity="0.16"/>
        </filter>
      </defs>
      <ellipse cx="210" cy="296" rx="115" ry="16" fill="#000" opacity="0.1"/>
      <g filter="url(#sh3)">
        <path d="M116,74 Q210,68 304,74 L318,274 Q210,294 102,274 Z" fill="url(#pouchG)" stroke="#D9C100"/>
        <line x1="114" y1="96" x2="306" y2="96" stroke="#CBB400" stroke-width="1.5"/>
        <text x="210" y="138" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="22" font-weight="bold" fill="#111">Absolute Collagen</text>
        <text x="210" y="172" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" fill="#111">Marine Collagen Powder</text>
        <text x="210" y="192" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#333">Neutral Flavour · Mixes Instantly</text>
        <rect x="150" y="218" width="120" height="24" rx="12" fill="#111"/>
        <text x="210" y="234" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#FFF24A">28 SERVINGS · 8000MG</text>
      </g>
    </svg>
  `),
  skinProDrink: toSvgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 340">
      <defs>
        <linearGradient id="spBox" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFEE28"/>
          <stop offset="100%" stop-color="#E4C800"/>
        </linearGradient>
        <filter id="sh4" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity="0.16"/>
        </filter>
      </defs>
      <ellipse cx="210" cy="296" rx="155" ry="18" fill="#000" opacity="0.1"/>
      <g filter="url(#sh4)">
        <rect x="68" y="136" width="284" height="148" rx="4" fill="url(#spBox)"/>
        <polygon points="68,136 96,114 374,114 352,136" fill="#FFF780"/>
        <polygon points="352,136 374,114 374,262 352,284" fill="#CCB300"/>
        <rect x="86" y="154" width="74" height="20" fill="#111"/>
        <text x="123" y="168" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="#F7E500">SKIN PRO</text>
        <text x="210" y="204" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="22" font-weight="bold" fill="#111">Absolute Collagen</text>
        <text x="210" y="232" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#222">8000mg Collagen + Vitamin C + HA</text>
        <text x="210" y="264" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="600" fill="#333">14 × 10ml SUPERCHARGED TROPICAL SACHETS</text>
      </g>
    </svg>
  `),
  serumDuo: toSvgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 340">
      <defs>
        <linearGradient id="goldBot" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#FDF8E1"/>
          <stop offset="50%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#E5DECA"/>
        </linearGradient>
        <filter id="sh5" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity="0.14"/>
        </filter>
      </defs>
      <ellipse cx="210" cy="296" rx="120" ry="15" fill="#000" opacity="0.1"/>
      <g filter="url(#sh5)">
        <rect x="126" y="102" width="76" height="184" rx="8" fill="url(#goldBot)" stroke="#DED8C5"/>
        <rect x="140" y="64" width="48" height="38" rx="4" fill="#F7E500"/>
        <text x="164" y="176" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="11" font-weight="bold" fill="#111">Deep Lift</text>
        <text x="164" y="194" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#555">DAY SERUM</text>
        <rect x="226" y="128" width="66" height="158" rx="8" fill="url(#goldBot)" stroke="#DED8C5"/>
        <rect x="238" y="92" width="42" height="36" rx="4" fill="#111"/>
        <text x="259" y="194" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="10" font-weight="bold" fill="#111">Deep Lift</text>
        <text x="259" y="210" text-anchor="middle" font-family="sans-serif" font-size="7" fill="#555">EYE CREAM</text>
      </g>
    </svg>
  `),
  hairCareDuo: toSvgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 340">
      <defs>
        <filter id="sh6" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity="0.14"/>
        </filter>
      </defs>
      <ellipse cx="210" cy="296" rx="120" ry="15" fill="#000" opacity="0.1"/>
      <g filter="url(#sh6)">
        <rect x="118" y="98" width="84" height="188" rx="16" fill="#F7E500"/>
        <rect x="142" y="66" width="36" height="32" rx="4" fill="#111"/>
        <text x="160" y="168" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="11" font-weight="bold" fill="#111">Thickening</text>
        <text x="160" y="185" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#111">SHAMPOO</text>
        <rect x="218" y="98" width="84" height="188" rx="16" fill="#FFFFFF" stroke="#E0E0E0"/>
        <rect x="242" y="66" width="36" height="32" rx="4" fill="#F7E500"/>
        <text x="260" y="168" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="11" font-weight="bold" fill="#111">Thickening</text>
        <text x="260" y="185" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#111">CONDITIONER</text>
      </g>
    </svg>
  `),
};

export const AC_EDITORIAL_VISUALS = {
  heroCollage: heroCollageImg,
  heroSachetAngle: heroSachetAngleImg,
  sachetLifestyle: sachetLifestyleImg,
  powderLifestyle: powderLifestyleImg,
  electrolyteLifestyle: electrolyteLifestyleImg,
  amberPeptides: amberPeptidesImg,
  emmaAmbassador: emmaAmbassadorImg,
  customerAysha: customerAyshaImg,
  customerKaren: customerKarenImg,
  reelRoutine: reelRoutineImg,
  reelGlow: reelGlowImg,
};
