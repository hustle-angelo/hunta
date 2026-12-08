// Warm, illustrated food placeholders rendered as inline SVG data URIs.
// They are intentionally stylised so the layout can ship before real photos.

const INK = '#2B1B10'
const CREAM = '#FFF9F0'
const ORANGE = '#FF9100'
const ORANGE_DEEP = '#E07F00'
const GREEN = '#3D5A28'
const LEAF = '#6E8B4A'
const RED = '#B3261E'

const TINTS = {
  appetizers: '#FFD8A8',
  pizza: '#FFCB8A',
  pasta: '#F2C28E',
  burger: '#E9B072',
  pansit: '#F1C98C',
  chicken: '#F3B968',
  pork: '#E5A067',
  sisig: '#E9B37B',
  seafood: '#B8C9A8',
  vegetables: '#C5D6A7',
  rice: '#F2D9A5',
  dessert: '#F3C8BA',
  drinks: '#E7BE91',
  'party-tray': '#D9B98E',
  featured: '#FFC76E',
  cocktail: '#D8C7A8',
  nachos: '#FFD08A',
  calamari: '#F6D2A0',
  kinilaw: '#DCE6CC',
  tofu: '#F3DDB0',
  kare: '#F0B26B',
  skewer: '#E9B37B',
  soup: '#F0B98E',
  scallops: '#F2DCC0',
  halo: '#E3C0D9',
  cup: '#E8CBA4',
  smoothie: '#EFD79A',
  feast: '#E9B96F',
  salad: '#DCE6CC',
  greens: '#D6E4B6',
  buko: '#E4EDD8',
  iced: '#E8CBA4',
}

function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) >>> 0
  return h
}

function tintFor(key) {
  return TINTS[key] || '#F0C58E'
}

const plate = `
  <ellipse cx="200" cy="196" rx="104" ry="26" fill="${INK}" opacity=".08"/>
  <ellipse cx="200" cy="184" rx="101" ry="30" fill="${CREAM}"/>
  <ellipse cx="200" cy="184" rx="83" ry="23" fill="none" stroke="#E8D2B7" stroke-width="1.6"/>
`

const garnish = `
  <path d="M272 154c12-16 28-19 40-15-6 16-20 25-36 24" fill="${LEAF}" opacity=".75"/>
  <path d="M278 156c8-6 18-9 28-9" stroke="${GREEN}" stroke-width="2" fill="none" stroke-linecap="round"/>
`

const GLYPHS = {
  appetizers: `
    ${plate}
    <g transform="rotate(-14 175 170)">
      <rect x="132" y="158" width="74" height="26" rx="13" fill="#E9A646"/>
      <rect x="132" y="158" width="74" height="10" rx="5" fill="#F7C574"/>
      <path d="M146 160v20M164 160v20M182 160v20" stroke="#C57B2D" stroke-width="1.5" opacity=".55"/>
    </g>
    <g transform="rotate(8 236 178)">
      <rect x="196" y="168" width="74" height="26" rx="13" fill="#E9A646"/>
      <rect x="196" y="168" width="74" height="10" rx="5" fill="#F7C574"/>
    </g>
    <ellipse cx="246" cy="146" rx="23" ry="12" fill="${RED}" opacity=".85"/>
    <ellipse cx="246" cy="143" rx="17" ry="8" fill="#D9534A" opacity=".8"/>
    ${garnish}
    <path d="M150 126c-7-11 6-17 0-28M168 130c-7-11 6-17 0-28" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  `,
  pizza: `
    <circle cx="200" cy="156" r="104" fill="${INK}" opacity=".07"/>
    <circle cx="200" cy="148" r="100" fill="#E8B363"/>
    <circle cx="200" cy="148" r="86" fill="#F6C878"/>
    <path d="M200 62a86 86 0 0 1 74 130L200 148Z" fill="#FFD98D" opacity=".65"/>
    <g fill="${RED}" opacity=".82">
      <circle cx="164" cy="120" r="13"/><circle cx="232" cy="112" r="12"/>
      <circle cx="248" cy="168" r="13"/><circle cx="174" cy="182" r="11"/>
    </g>
    <g fill="${CREAM}">
      <circle cx="196" cy="102" r="8"/><circle cx="214" cy="150" r="7"/>
      <circle cx="160" cy="152" r="7"/><circle cx="228" cy="196" r="7"/>
    </g>
    <g fill="${GREEN}" opacity=".8">
      <ellipse cx="190" cy="136" rx="9" ry="4" transform="rotate(35 190 136)"/>
      <ellipse cx="236" cy="140" rx="9" ry="4" transform="rotate(-25 236 140)"/>
      <ellipse cx="180" cy="208" rx="8" ry="4" transform="rotate(20 180 208)"/>
    </g>
    <path d="M200 148 200 48M200 148 298 148M200 148 132 214" stroke="#D59A45" stroke-width="1.5" opacity=".6"/>
  `,
  pasta: `
    <ellipse cx="200" cy="199" rx="98" ry="24" fill="${INK}" opacity=".08"/>
    <path d="M110 132h180c0 48-34 76-90 76s-90-28-90-76Z" fill="${CREAM}"/>
    <path d="M110 132h180c0 48-34 76-90 76s-90-28-90-76Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <ellipse cx="200" cy="132" rx="90" ry="18" fill="#F6D7A3"/>
    <g stroke="#E6A643" stroke-width="5" stroke-linecap="round" fill="none">
      <path d="M132 131c14-18 38 12 52-4s32 10 48-2 28 10 36-2"/>
      <path d="M140 141c16-14 34 10 50-3s30 11 46 0 26 7 34-1"/>
      <path d="M154 118c12-11 26 7 40-2s28 7 43-2"/>
    </g>
    <g fill="${RED}">
      <circle cx="165" cy="124" r="7"/><circle cx="230" cy="128" r="6"/>
    </g>
    <path d="M238 108c9-11 21-14 31-12-4 12-14 19-26 19" fill="${LEAF}"/>
    <path d="M126 100 154 74M242 100l-28-26" stroke="#C58B3B" stroke-width="4" stroke-linecap="round" opacity=".5"/>
  `,
  burger: `
    <ellipse cx="200" cy="210" rx="98" ry="18" fill="${INK}" opacity=".08"/>
    <path d="M116 130c0-42 38-68 84-68s84 26 84 68Z" fill="#E7A950"/>
    <path d="M116 130c0-42 38-68 84-68s84 26 84 68Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <g fill="#FFF1DE">
      <ellipse cx="168" cy="88" rx="5" ry="3" transform="rotate(-18 168 88)"/>
      <ellipse cx="204" cy="78" rx="5" ry="3" transform="rotate(12 204 78)"/>
      <ellipse cx="236" cy="94" rx="5" ry="3" transform="rotate(-8 236 94)"/>
      <ellipse cx="190" cy="103" rx="4" ry="2.5"/>
    </g>
    <path d="M108 134h184c-8 18-26 26-92 26s-84-8-92-26Z" fill="${LEAF}"/>
    <path d="M104 152c8 18 28 26 96 26s88-8 96-26" fill="none" stroke="${INK}" stroke-width="2"/>
    <rect x="112" y="156" width="176" height="22" rx="11" fill="#C9742C"/>
    <rect x="118" y="160" width="164" height="10" rx="5" fill="#DA8D3C"/>
    <path d="M106 178h188c-4 16-18 24-94 24s-90-8-94-24Z" fill="#E7A950"/>
    <path d="M106 178h188c-4 16-18 24-94 24s-90-8-94-24Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
  `,
  pansit: `
    <ellipse cx="200" cy="201" rx="98" ry="23" fill="${INK}" opacity=".08"/>
    <path d="M108 136h184c-2 48-36 72-92 72s-90-24-92-72Z" fill="${CREAM}"/>
    <path d="M108 136h184c-2 48-36 72-92 72s-90-24-92-72Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <ellipse cx="200" cy="136" rx="92" ry="17" fill="#F6D8A6"/>
    <g stroke="#E4A53E" stroke-width="4" stroke-linecap="round" fill="none">
      <path d="M124 134c12-12 26 8 42-2s28 10 44-1 30 9 46-2"/>
      <path d="M130 145c13-11 27 7 43-2s29 9 45-1 28 7 42-3"/>
      <path d="M142 123c11-9 24 6 38-1s25 7 39-1"/>
    </g>
    <g fill="${RED}">
      <circle cx="160" cy="128" r="5"/><circle cx="224" cy="132" r="4"/>
    </g>
    <g fill="${GREEN}">
      <circle cx="193" cy="126" r="4"/><circle cx="250" cy="122" r="3.5"/>
    </g>
    <path d="M286 78 218 132M298 90l-68 54" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M116 102c8-10 20-13 30-11-4 11-13 17-24 17" fill="${LEAF}"/>
  `,
  chicken: `
    ${plate}
    <path d="M158 190c-15-22-8-48 13-58 18-8 32 1 39 14l37 65c8 14 2 27-10 30-12 4-23-2-28-12l-51-39Z" fill="#D98A35"/>
    <path d="M158 190c-15-22-8-48 13-58 18-8 32 1 39 14" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <path d="M233 199c8 14 2 27-10 30-12 4-23-2-28-12" fill="#F0B45F"/>
    <path d="M195 130c10 6 16 14 21 24" stroke="${INK}" stroke-width="2" opacity=".5"/>
    <g fill="${CREAM}">
      <circle cx="252" cy="212" r="6"/><circle cx="265" cy="222" r="5"/>
    </g>
    ${garnish}
    <path d="M150 136c-6-10 5-15 0-25" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".65"/>
  `,
  pork: `
    ${plate}
    <g transform="rotate(-8 196 168)">
      <g transform="translate(112 138)">
        <rect width="76" height="26" rx="6" fill="#B96A2C"/>
        <rect y="3" width="76" height="8" rx="4" fill="#F2C24E"/>
        <rect y="12" width="76" height="6" rx="3" fill="#F7E0BC"/>
        <path d="M8 4v7M20 4v7M32 4v7M44 4v7M56 4v7M68 4v7" stroke="#D9A940" stroke-width="1.4" opacity=".7"/>
      </g>
      <g transform="translate(120 164)">
        <rect width="76" height="26" rx="6" fill="#C9742C"/>
        <rect y="3" width="76" height="8" rx="4" fill="#F7D06A"/>
        <rect y="12" width="76" height="6" rx="3" fill="#F7E0BC"/>
        <path d="M14 4v7M26 4v7M38 4v7M50 4v7M62 4v7" stroke="#D9A940" stroke-width="1.4" opacity=".7"/>
      </g>
      <g transform="translate(142 190)">
        <rect width="76" height="26" rx="6" fill="#B96A2C"/>
        <rect y="3" width="76" height="8" rx="4" fill="#F2C24E"/>
        <rect y="12" width="76" height="6" rx="3" fill="#F7E0BC"/>
        <path d="M8 4v7M20 4v7M32 4v7M44 4v7M56 4v7M68 4v7" stroke="#D9A940" stroke-width="1.4" opacity=".7"/>
      </g>
    </g>
    <g fill="#F7E0BC" opacity=".95">
      <circle cx="196" cy="158" r="5"/>
      <circle cx="232" cy="188" r="4.5"/>
    </g>
    <g fill="#C5D96D">
      <circle cx="152" cy="206" r="7"/>
      <circle cx="236" cy="216" r="6"/>
    </g>
    <g transform="translate(262 206)">
      <path d="M-22 0h44l-5 18c-2 6-30 6-32 0L-22 0Z" fill="${CREAM}" stroke="${INK}" stroke-width="1.6"/>
      <ellipse cx="0" cy="0" rx="22" ry="6" fill="#6E4420"/>
      <ellipse cx="0" cy="-1" rx="16" ry="4" fill="#8B5A2B"/>
    </g>
    <g fill="${RED}">
      <circle cx="146" cy="182" r="4"/>
      <circle cx="164" cy="194" r="3"/>
    </g>
    <path d="M272 148c10-10 22-13 31-11-4 11-14 18-27 18" fill="${LEAF}"/>
  `,
  sisig: `
    <ellipse cx="200" cy="206" rx="118" ry="24" fill="${INK}" opacity=".1"/>
    <ellipse cx="200" cy="172" rx="118" ry="54" fill="#3A3632"/>
    <ellipse cx="200" cy="166" rx="110" ry="48" fill="#4A443E"/>
    <ellipse cx="200" cy="164" rx="100" ry="41" fill="#E0A85C"/>
    <g fill="#C9742C">
      <rect x="128" y="146" width="34" height="22" rx="6" transform="rotate(-14 145 157)"/>
      <rect x="164" y="136" width="36" height="23" rx="6" transform="rotate(8 182 147)"/>
      <rect x="204" y="142" width="34" height="22" rx="6" transform="rotate(-6 221 153)"/>
      <rect x="240" y="146" width="32" height="21" rx="6" transform="rotate(12 256 156)"/>
      <rect x="146" y="170" width="34" height="22" rx="6" transform="rotate(6 163 181)"/>
      <rect x="184" y="168" width="36" height="22" rx="6" transform="rotate(-8 202 179)"/>
      <rect x="222" y="170" width="34" height="22" rx="6" transform="rotate(4 239 181)"/>
    </g>
    <g fill="#E9A646">
      <rect x="150" y="150" width="24" height="12" rx="5" transform="rotate(-8 162 156)"/>
      <rect x="196" y="152" width="26" height="12" rx="5" transform="rotate(6 209 158)"/>
      <rect x="236" y="158" width="22" height="11" rx="5" transform="rotate(-4 247 163)"/>
      <rect x="166" y="180" width="26" height="11" rx="5"/>
    </g>
    <g fill="#F7EFE0">
      <path d="M150 160c6-3 12 1 13 6-5 3-11 1-13-6Z"/>
      <path d="M226 160c6-3 12 1 13 6-5 3-11 1-13-6Z"/>
      <path d="M186 188c6-3 12 1 13 6-5 3-11 1-13-6Z"/>
    </g>
    <g fill="${RED}">
      <circle cx="178" cy="158" r="5"/>
      <circle cx="214" cy="176" r="4.5"/>
      <circle cx="248" cy="170" r="4"/>
    </g>
    <g fill="${GREEN}">
      <circle cx="160" cy="178" r="3.5"/>
      <circle cx="232" cy="150" r="3"/>
    </g>
    <g transform="translate(206 160)">
      <circle cx="0" cy="0" r="19" fill="#F7F0E2"/>
      <circle cx="0" cy="0" r="13" fill="#F4B93E"/>
      <circle cx="-4" cy="-4" r="4" fill="#FFD873" opacity=".8"/>
    </g>
    <g fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".6">
      <path d="M170 126c-6-10 5-15 0-25"/>
      <path d="M226 124c-6-10 5-15 0-25"/>
    </g>
    <g transform="translate(108 194)">
      <circle cx="0" cy="0" r="12" fill="#C5D96D"/>
      <path d="M0-12v24M-12 0h24M-8-8l16 16M8-8l-16 16" stroke="#A9BE51" stroke-width="1.3"/>
    </g>
    <path d="M280 134c9-10 20-13 29-11-4 10-13 16-25 16Z" fill="${LEAF}"/>
  `,
  seafood: `
    ${plate}
    <path d="M122 160c30-34 94-40 132-8-16 10-22 20-22 30-36 24-88 14-110-22Z" fill="#D8B27A"/>
    <path d="M254 152l32-23c-2 15-2 30 0 46l-32-23Z" fill="#C99758"/>
    <path d="M158 154c6-4 13-4 19 0" stroke="${INK}" stroke-width="2.4" fill="none"/>
    <circle cx="153" cy="150" r="2.5" fill="${INK}"/>
    <path d="M148 166c14 10 34 13 52 8M156 176c14 8 30 9 44 5" stroke="#B98A50" stroke-width="2" fill="none" opacity=".7"/>
    <circle cx="238" cy="182" r="18" fill="#F4D36E"/>
    <path d="M220 183a18 18 0 0 0 36 0" fill="#E8C158"/>
    <path d="M232 165c4-10 12-15 21-16" stroke="${GREEN}" stroke-width="2" fill="none"/>
    <path d="M240 167c9-7 19-8 27-5-4 9-13 14-24 13" fill="${LEAF}"/>
  `,
  vegetables: `
    <ellipse cx="200" cy="202" rx="98" ry="23" fill="${INK}" opacity=".08"/>
    <path d="M112 132h176c-2 50-34 76-88 76s-86-26-88-76Z" fill="#E8E0C7"/>
    <path d="M112 132h176c-2 50-34 76-88 76s-86-26-88-76Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <ellipse cx="200" cy="132" rx="88" ry="17" fill="#D5D8AC"/>
    <g fill="${LEAF}">
      <path d="M156 126c-2-26 14-42 36-44 0 22-12 39-36 44Z"/>
      <path d="M206 124c2-30 20-44 40-42-4 24-18 38-40 42Z"/>
      <path d="M178 128c-14-20-6-40 12-50 8 20 4 39-12 50Z" fill="#87A45B"/>
    </g>
    <g fill="${ORANGE}" opacity=".9">
      <circle cx="236" cy="134" r="11"/><circle cx="150" cy="140" r="8"/>
    </g>
    <g fill="${RED}">
      <circle cx="196" cy="136" r="7"/><circle cx="222" cy="116" r="6"/>
    </g>
    <path d="M140 114c-6-9 4-15 0-24M256 116c6-10-4-16 0-25" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".65"/>
  `,
  rice: `
    <ellipse cx="200" cy="202" rx="97" ry="23" fill="${INK}" opacity=".08"/>
    <path d="M118 134h164c-4 47-32 72-82 72s-78-25-82-72Z" fill="${CREAM}"/>
    <path d="M118 134h164c-4 47-32 72-82 72s-78-25-82-72Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <path d="M135 130c2-28 28-44 65-44s63 16 65 44Z" fill="#F7E4B8"/>
    <path d="M150 118c12-10 28-15 50-15s38 5 50 15" stroke="#E6C982" stroke-width="3" fill="none"/>
    <g fill="#FFF8DF" opacity=".8">
      <ellipse cx="174" cy="92" rx="4" ry="2.5"/><ellipse cx="204" cy="82" rx="4" ry="2.5"/>
      <ellipse cx="232" cy="94" rx="4" ry="2.5"/><ellipse cx="194" cy="106" rx="4" ry="2.5"/>
    </g>
    <path d="M278 74c-8 24-29 35-54 33" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="282" cy="68" rx="9" ry="6" fill="#C99758" transform="rotate(-25 282 68)"/>
    <path d="M136 112c-6-10 4-16 0-26" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".65"/>
  `,
  dessert: `
    ${plate}
    <path d="M148 174h104l-8-66c-6-16-82-16-88 0l-8 66Z" fill="#F0C36A"/>
    <path d="M148 174h104l-8-66c-6-16-82-16-88 0l-8 66Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <ellipse cx="200" cy="108" rx="44" ry="12" fill="#8B4A1D"/>
    <ellipse cx="200" cy="105" rx="38" ry="9" fill="#B8672A"/>
    <path d="M158 144h84" stroke="#D59A43" stroke-width="3" opacity=".7"/>
    <path d="M170 128c8 4 17 5 27 4M204 128c10 2 19 1 27-1" stroke="#D59A43" stroke-width="2" fill="none" opacity=".8"/>
    <g fill="${RED}">
      <circle cx="176" cy="90" r="4"/><circle cx="226" cy="94" r="3.5"/>
    </g>
    <path d="M200 78c3-10 10-15 19-16-2 9-8 15-17 17" fill="${LEAF}"/>
    <path d="M140 186c10 8 24 11 40 11" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".65"/>
  `,
  drinks: `
    <ellipse cx="200" cy="210" rx="88" ry="20" fill="${INK}" opacity=".08"/>
    <path d="M142 106h116l-14 102h-88l-14-102Z" fill="${CREAM}"/>
    <path d="M142 106h116l-14 102h-88l-14-102Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <ellipse cx="200" cy="106" rx="58" ry="12" fill="#D7A56A"/>
    <ellipse cx="200" cy="103" rx="50" ry="9" fill="#F4E0C4"/>
    <path d="M164 103c4-14 15-21 30-22 2 12-9 23-22 26" fill="${ORANGE}" opacity=".9"/>
    <path d="M212 202c32-8 44-38 34-62" stroke="#C99758" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M252 132c8-8 18-10 26-8-4 8-11 13-21 13" fill="${LEAF}"/>
    <path d="M146 136c6 10 14 16 24 19" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".6"/>
  `,
  'party-tray': `
    <ellipse cx="200" cy="208" rx="120" ry="24" fill="${INK}" opacity=".08"/>
    <rect x="82" y="92" width="236" height="112" rx="22" fill="#9C6B3A"/>
    <rect x="92" y="102" width="216" height="92" rx="15" fill="#E9C08A"/>
    <g fill="${CREAM}">
      <rect x="103" y="112" width="92" height="72" rx="10"/>
      <rect x="205" y="112" width="92" height="72" rx="10"/>
    </g>
    <path d="M124 168c8-32 42-44 66-28-12 20-38 32-66 28Z" fill="${ORANGE}" opacity=".85"/>
    <path d="M230 164c4-22 20-34 40-32-6 20-19 30-40 32Z" fill="${GREEN}" opacity=".8"/>
    <g fill="${RED}">
      <circle cx="142" cy="132" r="7"/><circle cx="256" cy="132" r="6"/>
    </g>
    <path d="M276 82c10-10 24-13 34-11-4 12-15 20-29 20" fill="${LEAF}"/>
    <path d="M176 92c-6-10 5-16 0-27M216 92c-6-10 5-16 0-27" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  `,
  featured: `
    <ellipse cx="200" cy="214" rx="128" ry="24" fill="${INK}" opacity=".08"/>
    <path d="M110 122h180l-18 86c-4 16-18 24-72 24s-68-8-72-24l-18-86Z" fill="#8B5A2B"/>
    <path d="M110 122h180l-18 86c-4 16-18 24-72 24s-68-8-72-24l-18-86Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <ellipse cx="200" cy="122" rx="90" ry="18" fill="#A9743B"/>
    <ellipse cx="200" cy="120" rx="78" ry="14" fill="#6E4420"/>
    <ellipse cx="200" cy="116" rx="68" ry="13" fill="#F0B45F"/>
    <g fill="#FFD08A">
      <ellipse cx="182" cy="110" rx="12" ry="7"/><ellipse cx="214" cy="116" rx="10" ry="6"/>
      <ellipse cx="198" cy="124" rx="9" ry="5"/>
    </g>
    <path d="M198 46l8 68" stroke="#6E4420" stroke-width="12" stroke-linecap="round"/>
    <ellipse cx="198" cy="42" rx="14" ry="7" fill="#5A3618"/>
    <g stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".75">
      <path d="M166 92c-7-12 6-18 0-30"/>
      <path d="M232 92c7-12-6-18 0-30"/>
    </g>
    <path d="M116 158c-18-14-28-30-32-48 20 6 34 20 40 42" fill="${LEAF}"/>
    <path d="M284 158c18-14 28-30 32-48-20 6-34 20-40 42" fill="${LEAF}"/>
  `,
  cocktail: `
    <ellipse cx="200" cy="214" rx="76" ry="16" fill="${INK}" opacity=".08"/>
    <path d="M140 94h120l-54 62h-12l-54-62Z" fill="${CREAM}" opacity=".92"/>
    <path d="M140 94h120l-54 62h-12l-54-62Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <path d="M200 156v50M174 206h52" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M144 100h112l-15 17H159l-15-17Z" fill="${ORANGE}" opacity=".85"/>
    <circle cx="220" cy="104" r="12" fill="#F4D36E"/>
    <path d="M220 92v-10" stroke="${GREEN}" stroke-width="2"/>
    <path d="M234 100c8-9 18-11 26-9-4 9-12 14-23 13" fill="${LEAF}"/>
    <path d="M164 122c8 7 18 11 30 12" stroke="${CREAM}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
  `,
  nachos: `
    <ellipse cx="200" cy="218" rx="122" ry="22" fill="${INK}" opacity=".08"/>
    <path d="M74 132h252l-28 76c-4 12-26 20-98 20s-94-8-98-20l-28-76Z" fill="#B4772F"/>
    <path d="M82 140h236l-24 66c-4 10-24 16-94 16s-90-6-94-16l-24-66Z" fill="#E9C08A"/>
    <g stroke="#D59A45" stroke-width="1.3" stroke-linejoin="round">
      <g fill="#F7D06A">
        <polygon points="112,124 148,110 154,148"/>
        <polygon points="150,118 186,102 194,142"/>
        <polygon points="188,114 224,100 234,140"/>
        <polygon points="226,118 262,104 272,144"/>
        <polygon points="136,146 172,130 182,166"/>
        <polygon points="176,144 212,128 224,164"/>
        <polygon points="216,146 252,130 264,166"/>
      </g>
      <g fill="#F2B45C">
        <polygon points="96,146 128,134 134,166"/>
        <polygon points="250,148 282,136 288,168"/>
      </g>
    </g>
    <g fill="none" stroke="#F7A93B" stroke-width="5" stroke-linecap="round" opacity=".9">
      <path d="M130 130c18 10 38 6 54 14"/>
      <path d="M176 116c14 12 34 10 48 16"/>
      <path d="M216 138c16 8 32 8 44 14"/>
    </g>
    <g fill="${RED}">
      <circle cx="158" cy="132" r="6"/>
      <circle cx="228" cy="128" r="5"/>
      <circle cx="198" cy="158" r="5.5"/>
    </g>
    <g fill="none" stroke="${GREEN}" stroke-width="3">
      <circle cx="196" cy="136" r="6"/>
      <circle cx="250" cy="150" r="5"/>
    </g>
    ${garnish}
    <g fill="${CREAM}" opacity=".75">
      <circle cx="128" cy="112" r="3.5"/>
      <circle cx="272" cy="126" r="3"/>
    </g>
  `,
  calamari: `
    ${plate}
    <g fill="#F7D9A8" stroke="#D98A35" stroke-width="9">
      <circle cx="158" cy="162" r="17"/>
      <circle cx="190" cy="146" r="14"/>
      <circle cx="218" cy="164" r="16"/>
      <circle cx="246" cy="148" r="13"/>
      <circle cx="198" cy="180" r="13"/>
      <circle cx="230" cy="182" r="11"/>
    </g>
    <g transform="translate(262 108)">
      <ellipse cx="0" cy="2" rx="23" ry="8" fill="${INK}" opacity=".08"/>
      <path d="M-23 0v13c0 7 46 7 46 0V0" fill="${CREAM}" stroke="#E8D2B7" stroke-width="1.6"/>
      <ellipse cx="0" cy="0" rx="23" ry="8" fill="#FFF9F0"/>
      <ellipse cx="0" cy="0" rx="15" ry="5" fill="#F3DFBC"/>
    </g>
    <g transform="translate(96 190)">
      <path d="M0 0a30 30 0 0 1 30 30H0Z" fill="#F4D36E"/>
      <path d="M0 0a30 30 0 0 1 30 30" fill="none" stroke="#D9A940" stroke-width="2"/>
      <path d="M6 12 20 26M6 20l8 10" stroke="${CREAM}" stroke-width="2" opacity=".8"/>
    </g>
    <path d="M148 132c8-10 19-13 29-11-4 11-13 17-24 17" fill="${LEAF}"/>
  `,
  kinilaw: `
    ${plate}
    <g fill="#FFF3DF" stroke="#E5CBA8" stroke-width="1.2">
      <rect x="142" y="146" width="24" height="22" rx="5" transform="rotate(-8 154 157)"/>
      <rect x="170" y="138" width="26" height="24" rx="5" transform="rotate(6 183 150)"/>
      <rect x="200" y="146" width="24" height="22" rx="5" transform="rotate(-5 212 157)"/>
      <rect x="226" y="138" width="22" height="20" rx="5" transform="rotate(10 237 148)"/>
      <rect x="156" y="170" width="24" height="22" rx="5" transform="rotate(5 168 181)"/>
      <rect x="186" y="170" width="26" height="22" rx="5" transform="rotate(-6 199 181)"/>
      <rect x="218" y="168" width="24" height="22" rx="5" transform="rotate(8 230 179)"/>
    </g>
    <g fill="none" stroke="#E3D3E8" stroke-width="4">
      <circle cx="182" cy="156" r="10"/>
      <circle cx="232" cy="170" r="8"/>
      <circle cx="162" cy="186" r="7"/>
    </g>
    <g fill="${RED}">
      <path d="M172 168c8-4 14 1 16 6-7 3-14 0-16-6Z"/>
      <path d="M214 152c7-4 13 0 15 5-6 3-13 1-15-5Z"/>
    </g>
    <g fill="${GREEN}">
      <path d="M246 156c8-10 18-13 27-11-4 10-12 16-23 16Z"/>
    </g>
    <g transform="translate(132 140)">
      <circle cx="0" cy="0" r="14" fill="#C5D96D"/>
      <circle cx="0" cy="0" r="10" fill="#E8F0B4"/>
      <path d="M0-10v20M-10 0h20M-7-7l14 14M7-7l-14 14" stroke="#A9BE51" stroke-width="1.4"/>
    </g>
    <path d="M150 124c-6-10 5-16 0-26M260 130c6-10-5-16 0-26" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".6"/>
  `,
  tofu: `
    ${plate}
    <g stroke="#C57B2D" stroke-width="1.4">
      <g transform="rotate(-10 156 152)">
        <rect x="134" y="138" width="38" height="30" rx="5" fill="#D98A35"/>
        <rect x="134" y="138" width="38" height="13" rx="5" fill="#E9A646"/>
      </g>
      <g transform="rotate(4 200 142)">
        <rect x="182" y="126" width="38" height="30" rx="5" fill="#D98A35"/>
        <rect x="182" y="126" width="38" height="13" rx="5" fill="#F2B45F"/>
      </g>
      <g transform="rotate(-4 244 152)">
        <rect x="226" y="138" width="38" height="30" rx="5" fill="#D98A35"/>
        <rect x="226" y="138" width="38" height="13" rx="5" fill="#E9A646"/>
      </g>
      <g transform="rotate(6 176 182)">
        <rect x="156" y="170" width="36" height="28" rx="5" fill="#C9742C"/>
        <rect x="156" y="170" width="36" height="12" rx="5" fill="#E09A45"/>
      </g>
      <g transform="rotate(-7 222 184)">
        <rect x="204" y="172" width="36" height="28" rx="5" fill="#D98A35"/>
        <rect x="204" y="172" width="36" height="12" rx="5" fill="#F2B45F"/>
      </g>
    </g>
    <g fill="${GREEN}">
      <circle cx="168" cy="160" r="3"/>
      <circle cx="208" cy="150" r="3"/>
      <circle cx="236" cy="178" r="2.5"/>
      <circle cx="188" cy="192" r="2.5"/>
    </g>
    <g transform="translate(242 204)">
      <ellipse cx="0" cy="0" rx="26" ry="9" fill="#6E4420" opacity=".9"/>
      <ellipse cx="0" cy="-1" rx="20" ry="6" fill="#8B5A2B"/>
    </g>
    <path d="M282 132c10-10 22-13 31-11-4 11-14 18-27 18" fill="${LEAF}"/>
    <path d="M140 118c-6-10 5-16 0-26" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".65"/>
  `,
  kare: `
    <ellipse cx="200" cy="216" rx="112" ry="22" fill="${INK}" opacity=".08"/>
    <path d="M96 132h208c-4 54-44 84-104 84s-100-30-104-84Z" fill="${CREAM}"/>
    <path d="M96 132h208c-4 54-44 84-104 84s-100-30-104-84Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <ellipse cx="200" cy="132" rx="104" ry="20" fill="#C97B2C"/>
    <ellipse cx="200" cy="132" rx="92" ry="15" fill="#E09A45"/>
    <g fill="#9C5A22">
      <ellipse cx="168" cy="134" rx="20" ry="13" transform="rotate(-10 168 134)"/>
      <ellipse cx="232" cy="128" rx="17" ry="11" transform="rotate(12 232 128)"/>
      <ellipse cx="202" cy="142" rx="15" ry="10"/>
    </g>
    <g fill="#8B6FA0">
      <ellipse cx="150" cy="126" rx="12" ry="8" transform="rotate(-24 150 126)"/>
      <ellipse cx="252" cy="140" rx="11" ry="7" transform="rotate(18 252 140)"/>
    </g>
    <g fill="${LEAF}">
      <path d="M186 118c6-13 18-18 29-16-3 12-12 19-24 21Z"/>
      <path d="M218 148c8-9 18-11 26-9-4 9-12 14-23 14Z"/>
    </g>
    <g fill="#D9534A">
      <circle cx="176" cy="146" r="4"/>
      <circle cx="244" cy="120" r="3.5"/>
    </g>
    <g transform="translate(268 190)">
      <path d="M-16 0h32l-4 18c-2 7-22 7-24 0L-16 0Z" fill="#E9D6B8" stroke="${INK}" stroke-width="1.6"/>
      <ellipse cx="0" cy="0" rx="16" ry="5" fill="#7A3F1D"/>
    </g>
    <path d="M148 160c8 12 22 20 40 23" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".55"/>
  `,
  skewer: `
    ${plate}
    <g transform="rotate(-12 200 166)">
      <path d="M92 196 306 128" stroke="#C99758" stroke-width="4" stroke-linecap="round"/>
      <g stroke="#8F4D1E" stroke-width="1.4">
        <g fill="#C9742C">
          <rect x="118" y="160" width="34" height="26" rx="6" transform="rotate(-18 135 173)"/>
          <rect x="158" y="146" width="34" height="26" rx="6" transform="rotate(-16 175 159)"/>
          <rect x="198" y="134" width="34" height="26" rx="6" transform="rotate(-14 215 147)"/>
          <rect x="238" y="122" width="34" height="26" rx="6" transform="rotate(-12 255 135)"/>
        </g>
        <g fill="#E09A45">
          <rect x="118" y="160" width="34" height="11" rx="5" transform="rotate(-18 135 165)"/>
          <rect x="158" y="146" width="34" height="11" rx="5" transform="rotate(-16 175 151)"/>
          <rect x="198" y="134" width="34" height="11" rx="5" transform="rotate(-14 215 139)"/>
          <rect x="238" y="122" width="34" height="11" rx="5" transform="rotate(-12 255 127)"/>
        </g>
      </g>
      <g stroke="#6E4420" stroke-width="2" opacity=".55">
        <path d="M126 175l14-10M166 161l14-9M206 149l14-9M246 137l14-9"/>
      </g>
    </g>
    <g transform="translate(126 194)">
      <path d="M0 0a26 26 0 0 1 26 26H0Z" fill="#C5D96D"/>
      <circle cx="10" cy="16" r="4" fill="#F4E0C4"/>
    </g>
    <path d="M266 176c10-10 22-13 31-11-4 11-14 18-27 18" fill="${LEAF}"/>
  `,
  soup: `
    <ellipse cx="200" cy="208" rx="110" ry="20" fill="${INK}" opacity=".08"/>
    <path d="M100 136h200c-4 48-40 74-100 74s-96-26-100-74Z" fill="${CREAM}"/>
    <path d="M100 136h200c-4 48-40 74-100 74s-96-26-100-74Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <ellipse cx="200" cy="136" rx="98" ry="18" fill="#D96C42"/>
    <ellipse cx="200" cy="136" rx="88" ry="14" fill="#E8875A"/>
    <g fill="#F0A98A" stroke="#C9563B" stroke-width="1.6">
      <path d="M148 138c-14-12-10-26 4-30 12-4 22 4 24 16-8 2-14 8-16 16-4 1-8 0-12-2Z"/>
      <path d="M236 132c12-10 26-6 28 6 2 10-6 18-18 18-1-8-5-16-10-24Z"/>
    </g>
    <g fill="#9C5A22">
      <circle cx="176" cy="128" r="4"/>
      <circle cx="222" cy="144" r="3.5"/>
    </g>
    <g fill="${LEAF}">
      <path d="M186 124c4-14 16-20 28-18-2 13-11 21-25 23Z"/>
      <path d="M160 116c6-11 17-15 27-13-3 11-11 17-22 19Z" fill="#87A45B"/>
    </g>
    <g fill="#D9534A">
      <path d="M208 122c8-7 17-7 23-2-5 7-14 10-23 8Z"/>
      <path d="M140 152c7-5 14-4 19 0-5 6-12 8-19 6Z"/>
    </g>
    <g fill="none" stroke="${CREAM}" stroke-width="5" stroke-linecap="round" opacity=".75">
      <path d="M164 112c-6-12 6-17 0-29"/>
      <path d="M216 110c-6-12 6-17 0-29"/>
    </g>
    <path d="M152 178c10 8 24 12 42 13" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".5"/>
  `,
  scallops: `
    ${plate}
    <g stroke="#C99758" stroke-width="1.6">
      <g transform="translate(166 148) rotate(-10)">
        <path d="M-30 12a30 22 0 0 1 60 0Z" fill="#F2D6A8"/>
        <path d="M-22 12a22 16 0 0 1 44 0" fill="none" stroke="#DDB88A" stroke-width="1.4"/>
        <path d="M0 12V0M-12 12l-6-8M12 12l6-8" stroke="#DDB88A" stroke-width="1.4"/>
        <circle cx="-8" cy="2" r="5" fill="#F2B45F"/>
        <circle cx="6" cy="0" r="4.5" fill="#F7C574"/>
        <circle cx="14" cy="6" r="3.5" fill="#E09A45"/>
      </g>
      <g transform="translate(236 156) rotate(12)">
        <path d="M-29 12a29 21 0 0 1 58 0Z" fill="#F2D6A8"/>
        <path d="M-21 12a21 15 0 0 1 42 0" fill="none" stroke="#DDB88A" stroke-width="1.4"/>
        <path d="M0 12V1M-11 12l-5-7M11 12l5-7" stroke="#DDB88A" stroke-width="1.4"/>
        <circle cx="-6" cy="3" r="4.5" fill="#F2B45F"/>
        <circle cx="8" cy="1" r="4" fill="#F7C574"/>
      </g>
      <g transform="translate(206 178) rotate(-4)">
        <path d="M-26 10a26 19 0 0 1 52 0Z" fill="#F2D6A8"/>
        <path d="M-19 10a19 13 0 0 1 38 0" fill="none" stroke="#DDB88A" stroke-width="1.4"/>
        <path d="M0 10V0M-10 10l-4-6M10 10l4-6" stroke="#DDB88A" stroke-width="1.4"/>
        <circle cx="-4" cy="1" r="4" fill="#F2B45F"/>
      </g>
    </g>
    <g transform="translate(126 178)">
      <circle cx="0" cy="0" r="13" fill="#C5D96D"/>
      <path d="M0-13v26M-13 0h26M-9-9l18 18M9-9l-18 18" stroke="#A9BE51" stroke-width="1.3"/>
    </g>
    <path d="M268 128c9-10 20-13 29-11-4 10-13 16-25 16Z" fill="${LEAF}"/>
    <path d="M140 124c-6-10 5-16 0-26" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".6"/>
  `,
  halo: `
    <ellipse cx="200" cy="224" rx="72" ry="14" fill="${INK}" opacity=".08"/>
    <path d="M146 86h108l-12 128c-2 14-16 20-42 20s-40-6-42-20L146 86Z" fill="${CREAM}" opacity=".96"/>
    <path d="M146 86h108l-12 128c-2 14-16 20-42 20s-40-6-42-20L146 86Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <path d="M146 86h108l-3 34H149l-3-34Z" fill="#F6E4CC"/>
    <path d="M149 120h102l-4 40H153l-4-40Z" fill="#8B5FA0"/>
    <path d="M153 160h94l-5 48c-2 12-16 18-42 18s-40-6-42-18l-5-48Z" fill="#E9D6B8"/>
    <g fill="#F7D06A">
      <circle cx="172" cy="178" r="7"/>
      <circle cx="196" cy="190" r="5.5"/>
      <circle cx="222" cy="176" r="6"/>
    </g>
    <g fill="#8B5FA0">
      <circle cx="170" cy="134" r="6"/>
      <circle cx="226" cy="140" r="5"/>
    </g>
    <g fill="#F4E0C4">
      <circle cx="222" cy="196" r="4"/>
      <circle cx="180" cy="206" r="4.5"/>
      <circle cx="204" cy="172" r="4"/>
    </g>
    <ellipse cx="200" cy="86" rx="54" ry="12" fill="#F4E0C4"/>
    <g transform="translate(200 76)">
      <path d="M-30 10a30 18 0 0 1 60 0Z" fill="#F7D06A"/>
      <path d="M-30 10a30 18 0 0 1 60 0" fill="none" stroke="#D9A940" stroke-width="1.6"/>
      <circle cx="-8" cy="4" r="3" fill="${RED}"/>
      <circle cx="8" cy="2" r="2.5" fill="${RED}"/>
    </g>
    <g transform="translate(238 64)">
      <circle cx="0" cy="0" r="21" fill="#8B5FA0"/>
      <circle cx="0" cy="0" r="21" fill="none" stroke="#6E467F" stroke-width="2"/>
      <circle cx="-6" cy="-4" r="4" fill="#C79BD6" opacity=".8"/>
    </g>
    <path d="M226 62 250 24" stroke="#D9534A" stroke-width="5" stroke-linecap="round"/>
    <path d="M174 64c-8-4-12-12-10-20 9 2 15 9 16 18" fill="${LEAF}"/>
    <path d="M154 108c4 12 12 20 24 24" stroke="${CREAM}" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>
  `,
  cup: `
    <ellipse cx="200" cy="204" rx="92" ry="20" fill="${INK}" opacity=".08"/>
    <ellipse cx="200" cy="196" rx="92" ry="22" fill="${CREAM}"/>
    <ellipse cx="200" cy="196" rx="74" ry="16" fill="none" stroke="#E8D2B7" stroke-width="1.5"/>
    <path d="M142 122h116l-12 60c-2 14-20 22-46 22s-44-8-46-22l-12-60Z" fill="${CREAM}"/>
    <path d="M142 122h116l-12 60c-2 14-20 22-46 22s-44-8-46-22l-12-60Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <path d="M258 132c18 0 30 10 30 24s-12 24-30 24" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <ellipse cx="200" cy="122" rx="58" ry="12" fill="#6E4420"/>
    <ellipse cx="200" cy="119" rx="50" ry="9" fill="#A9743B"/>
    <path d="M164 118c6-8 14-12 24-12 2 8-4 14-14 17" fill="#F4E0C4" opacity=".9"/>
    <g fill="none" stroke="${CREAM}" stroke-width="5" stroke-linecap="round" opacity=".8">
      <path d="M180 100c-6-12 6-17 0-29"/>
      <path d="M216 98c-6-12 6-17 0-29"/>
    </g>
    <g fill="#6E4420" opacity=".6">
      <circle cx="176" cy="130" r="2"/>
      <circle cx="212" cy="134" r="2"/>
    </g>
    <path d="M278 158c8-9 17-11 24-9-3 9-11 13-21 13" fill="${LEAF}"/>
    <path d="M150 148c4 12 12 20 24 24" stroke="${CREAM}" stroke-width="3.4" stroke-linecap="round" opacity=".65"/>
  `,
  smoothie: `
    <ellipse cx="200" cy="226" rx="66" ry="13" fill="${INK}" opacity=".08"/>
    <path d="M152 92h96l-8 118c-2 14-14 20-40 20s-38-6-40-20L152 92Z" fill="${CREAM}" opacity=".95"/>
    <path d="M152 92h96l-8 118c-2 14-14 20-40 20s-38-6-40-20L152 92Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <path d="M155 118h90l-6 88c-2 10-12 14-39 14s-37-4-39-14l-6-88Z" fill="#F2D66A"/>
    <path d="M155 118h90l-2 26h-86l-2-26Z" fill="#F7E4A0"/>
    <ellipse cx="200" cy="92" rx="48" ry="10" fill="#F7E4A0"/>
    <g transform="translate(244 84)">
      <circle cx="0" cy="0" r="19" fill="#C5D96D"/>
      <circle cx="0" cy="0" r="13" fill="#E8F0B4"/>
      <path d="M0-13v26M-13 0h26M-9-9l18 18M9-9l-18 18" stroke="#A9BE51" stroke-width="1.3"/>
    </g>
    <path d="M190 74 214 26" stroke="${ORANGE}" stroke-width="6" stroke-linecap="round"/>
    <path d="M150 132c6 12 14 20 26 24" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <g fill="${CREAM}" opacity=".55">
      <circle cx="170" cy="160" r="3"/>
      <circle cx="228" cy="170" r="2.5"/>
      <circle cx="222" cy="200" r="2"/>
    </g>
    <path d="M164 110c-4-10 5-15 0-24" stroke="${CREAM}" stroke-width="4" stroke-linecap="round" opacity=".6"/>
  `,
  feast: `
    <ellipse cx="200" cy="214" rx="150" ry="30" fill="${INK}" opacity=".08"/>
    <ellipse cx="200" cy="158" rx="154" ry="96" fill="${LEAF}" opacity=".9"/>
    <ellipse cx="200" cy="154" rx="138" ry="82" fill="#87A45B" opacity=".6"/>
    <g stroke="${GREEN}" stroke-width="2" opacity=".45" fill="none">
      <path d="M200 72v166M126 100c40 40 100 56 148 0M126 208c40-40 100-56 148 0"/>
    </g>
    <g>
      <ellipse cx="138" cy="120" rx="34" ry="22" fill="${CREAM}"/>
      <path d="M112 120c8-16 44-18 52 0-10 10-42 10-52 0Z" fill="#F7E4B8"/>
      <g fill="#FFF8DF" opacity=".9">
        <circle cx="128" cy="114" r="3"/>
        <circle cx="142" cy="108" r="2.5"/>
        <circle cx="150" cy="118" r="3"/>
      </g>
    </g>
    <g>
      <ellipse cx="264" cy="118" rx="36" ry="22" fill="#E9C08A"/>
      <g fill="#B96A2C" stroke="#8F4D1E" stroke-width="1.2">
        <rect x="240" y="104" width="22" height="18" rx="4" transform="rotate(-12 251 113)"/>
        <rect x="262" y="102" width="22" height="18" rx="4" transform="rotate(8 273 111)"/>
        <rect x="252" y="120" width="22" height="18" rx="4" transform="rotate(-4 263 129)"/>
      </g>
    </g>
    <g>
      <ellipse cx="142" cy="192" rx="38" ry="22" fill="#E9C08A"/>
      <g stroke="#E4A53E" stroke-width="3.4" stroke-linecap="round" fill="none">
        <path d="M116 190c8-8 18 6 28-2s16 6 26-1 14 4 20-2"/>
        <path d="M120 200c9-7 17 5 27-2s17 5 26-1"/>
      </g>
      <g fill="${RED}"><circle cx="132" cy="196" r="3"/><circle cx="156" cy="192" r="2.5"/></g>
    </g>
    <g>
      <ellipse cx="262" cy="190" rx="36" ry="21" fill="#E9C08A"/>
      <g fill="${LEAF}">
        <path d="M240 186c-2-14 8-22 20-24 0 14-7 22-20 24Z"/>
        <path d="M260 180c2-12 10-18 20-18-2 12-9 18-20 18Z" fill="#87A45B"/>
      </g>
      <g fill="${RED}"><circle cx="248" cy="200" r="4"/><circle cx="272" cy="194" r="3.5"/></g>
      <g fill="${ORANGE}"><circle cx="258" cy="202" r="3"/></g>
    </g>
    <g>
      <ellipse cx="200" cy="154" rx="30" ry="20" fill="${CREAM}"/>
      <ellipse cx="200" cy="152" rx="24" ry="15" fill="#C97B2C"/>
      <ellipse cx="196" cy="150" rx="9" ry="6" fill="#9C5A22"/>
      <path d="M210 144c4-6 10-8 15-7-2 6-6 9-13 10Z" fill="${LEAF}"/>
    </g>
    <g transform="translate(204 208)">
      <circle cx="-14" cy="0" r="8" fill="#C5D96D"/>
      <circle cx="2" cy="-4" r="7" fill="#F4D36E"/>
      <circle cx="16" cy="2" r="6.5" fill="#C5D96D"/>
    </g>
    <path d="M64 90c10-14 24-18 36-15-5 14-18 22-33 21" fill="${LEAF}" opacity=".8"/>
    <path d="M336 100c-10-14-24-18-36-15 5 14 18 22 33 21" fill="${LEAF}" opacity=".8"/>
    <g fill="${CREAM}" opacity=".7">
      <circle cx="82" cy="196" r="4"/>
      <circle cx="330" cy="204" r="3.5"/>
    </g>
  `,
  salad: `
    ${plate}
    <g fill="#7A5C8F" stroke="#5E4670" stroke-width="1.6">
      <path d="M138 164c-6-20 2-36 16-44 10 16 10 34-2 48Z"/>
      <path d="M156 170c-4-18 4-32 16-39 9 14 8 30-3 42Z" fill="#8B6FA0"/>
      <path d="M232 168c4-20 16-32 30-34-2 18-10 31-26 37Z" fill="#8B6FA0"/>
    </g>
    <g fill="#D9534A" stroke="#B3261E" stroke-width="1.2">
      <path d="M186 150a18 18 0 0 1 34 0Z"/>
      <path d="M204 176a15 15 0 0 1 28 0Z" fill="#D96C55"/>
    </g>
    <g fill="none" stroke="#F7EFE0" stroke-width="4">
      <circle cx="174" cy="176" r="10"/>
      <circle cx="246" cy="148" r="8"/>
      <circle cx="220" cy="184" r="7"/>
    </g>
    <g>
      <ellipse cx="156" cy="146" rx="17" ry="12" fill="#FFF6E6"/>
      <ellipse cx="156" cy="145" rx="9" ry="6" fill="#F2B93B"/>
      <ellipse cx="238" cy="190" rx="15" ry="10" fill="#FFF6E6"/>
      <ellipse cx="238" cy="189" rx="8" ry="5" fill="#F2B93B"/>
    </g>
    <g fill="${LEAF}">
      <path d="M252 122c6-12 17-17 27-15-3 12-11 18-23 20Z"/>
      <path d="M132 190c-8-8-18-10-26-8 4 9 12 13 22 13Z" opacity=".7"/>
    </g>
    <g transform="translate(268 206)">
      <circle cx="0" cy="0" r="12" fill="#C5D96D"/>
      <circle cx="0" cy="0" r="8" fill="#E8F0B4"/>
      <path d="M0-8v16M-8 0h16M-5-5l10 10M5-5l-10 10" stroke="#A9BE51" stroke-width="1.2"/>
    </g>
    <path d="M146 116c-5-9 4-14 0-23M262 168c5-9-4-14 0-23" stroke="${CREAM}" stroke-width="3.4" stroke-linecap="round" opacity=".6"/>
  `,
  greens: `
    ${plate}
    <g stroke="#6E8B4A" stroke-width="11" stroke-linecap="round" fill="none">
      <path d="M128 178c28-18 58-26 92-22"/>
      <path d="M136 196c30-24 64-32 100-26"/>
      <path d="M146 210c28-20 56-27 88-23"/>
      <path d="M150 158c24-16 50-22 78-18"/>
      <path d="M176 142c18-12 38-16 58-12"/>
    </g>
    <g stroke="#87A45B" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8">
      <path d="M134 174c28-17 56-24 86-21"/>
      <path d="M142 192c30-22 62-30 96-24"/>
      <path d="M154 162c22-14 46-19 70-15"/>
    </g>
    <g fill="#F7EFE0">
      <ellipse cx="166" cy="150" rx="7" ry="3" transform="rotate(-24 166 150)"/>
      <ellipse cx="200" cy="140" rx="6" ry="2.6" transform="rotate(-16 200 140)"/>
      <ellipse cx="230" cy="152" rx="5.5" ry="2.4" transform="rotate(-20 230 152)"/>
      <ellipse cx="186" cy="190" rx="6" ry="2.6" transform="rotate(-10 186 190)"/>
    </g>
    <g fill="#B96A2C">
      <circle cx="152" cy="188" r="4"/>
      <circle cx="214" cy="196" r="3.5"/>
      <circle cx="252" cy="178" r="4"/>
    </g>
    <g fill="${RED}">
      <path d="M244 132c9-4 16 1 18 7-8 3-15 0-18-7Z"/>
      <path d="M136 208c8-3 15 1 17 6-7 3-14 1-17-6Z"/>
    </g>
    <path d="M268 122c9-10 20-13 29-11-4 10-13 16-25 16Z" fill="${LEAF}"/>
  `,
  buko: `
    <ellipse cx="200" cy="228" rx="70" ry="13" fill="${INK}" opacity=".08"/>
    <path d="M150 88h100l-10 118c-2 14-16 20-40 20s-38-6-40-20L150 88Z" fill="${CREAM}" opacity=".96"/>
    <path d="M150 88h100l-10 118c-2 14-16 20-40 20s-38-6-40-20L150 88Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <path d="M154 112h92l-8 92c-2 10-14 14-38 14s-36-4-38-14l-8-92Z" fill="#F2F6E4"/>
    <path d="M154 112h92l-2 22h-88l-2-22Z" fill="#FFFDF4"/>
    <g fill="#87A45B">
      <rect x="166" y="150" width="15" height="15" rx="4" transform="rotate(-12 173 157)"/>
      <rect x="196" y="160" width="16" height="16" rx="4" transform="rotate(8 204 168)"/>
      <rect x="218" y="142" width="14" height="14" rx="4" transform="rotate(-6 225 149)"/>
      <rect x="180" y="186" width="14" height="14" rx="4" transform="rotate(10 187 193)"/>
      <rect x="212" y="188" width="13" height="13" rx="4" transform="rotate(-8 218 194)"/>
    </g>
    <g fill="#F4E0C4">
      <circle cx="228" cy="172" r="3.4"/>
      <circle cx="172" cy="180" r="3"/>
      <circle cx="204" cy="140" r="3.2"/>
      <circle cx="198" cy="200" r="2.8"/>
      <circle cx="238" cy="196" r="2.6"/>
    </g>
    <path d="M154 118c30 10 62 10 92 0" fill="none" stroke="#FFFDF4" stroke-width="5"/>
    <g transform="translate(236 86)">
      <circle cx="0" cy="0" r="18" fill="#C5D96D"/>
      <circle cx="0" cy="0" r="12" fill="#E8F0B4"/>
      <path d="M0-12v24M-12 0h24M-8-8l16 16M8-8l-16 16" stroke="#A9BE51" stroke-width="1.3"/>
    </g>
    <path d="M186 66 208 22" stroke="${GREEN}" stroke-width="5" stroke-linecap="round"/>
    <g fill="${CREAM}" opacity=".7">
      <circle cx="180" cy="130" r="2.6"/>
      <circle cx="222" cy="122" r="2.2"/>
    </g>
    <path d="M156 124c4 12 12 18 24 21" stroke="${CREAM}" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
  `,
  iced: `
    <ellipse cx="200" cy="228" rx="64" ry="13" fill="${INK}" opacity=".08"/>
    <path d="M154 88h92l-8 122c-2 12-14 18-38 18s-36-6-38-18L154 88Z" fill="${CREAM}" opacity=".92"/>
    <path d="M154 88h92l-8 122c-2 12-14 18-38 18s-36-6-38-18L154 88Z" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <path d="M155 118h90l-7 92c-2 10-12 14-38 14s-36-4-38-14l-7-92Z" fill="#A9743B"/>
    <path d="M155 118h90l-2 20h-86l-2-20Z" fill="#C99257" opacity=".85"/>
    <path d="M159 152h82l-3 40c-1 8-10 12-38 12s-37-4-38-12l-3-40Z" fill="#DDB27A" opacity=".9"/>
    <g fill="#FFFDF4" opacity=".6" stroke="#E8D2B7" stroke-width="1.2">
      <rect x="176" y="104" width="24" height="20" rx="4" transform="rotate(-12 188 114)"/>
      <rect x="204" y="118" width="22" height="18" rx="4" transform="rotate(10 215 127)"/>
      <rect x="186" y="136" width="20" height="17" rx="4" transform="rotate(-6 196 144)"/>
    </g>
    <path d="M196 74 218 30" stroke="${ORANGE}" stroke-width="5" stroke-linecap="round"/>
    <g fill="#8B5A2B" opacity=".5">
      <circle cx="170" cy="190" r="3"/>
      <circle cx="224" cy="200" r="2.6"/>
      <circle cx="236" cy="176" r="2.2"/>
    </g>
    <path d="M160 128c6 12 14 18 26 21" stroke="${CREAM}" stroke-width="3.4" stroke-linecap="round" opacity=".65"/>
    <g fill="none" stroke="${CREAM}" stroke-width="3" stroke-linecap="round" opacity=".4">
      <path d="M166 96c-4-8 4-12 0-20"/>
      <path d="M236 98c4-8-4-12 0-20"/>
    </g>
  `,
}

const LABELS = {
  appetizers: 'PANGAN',
  pizza: 'PIZZA',
  pasta: 'PASTA',
  burger: 'BURGER',
  pansit: 'PANSIT',
  chicken: 'MANOK',
  pork: 'BABOY',
  sisig: 'SISIG',
  seafood: 'ISDA',
  vegetables: 'GULAY',
  rice: 'KANIN',
  dessert: 'PANGHIMAGAS',
  drinks: 'INUMIN',
  'party-tray': 'HANDANG',
  featured: 'MINUKMOK',
  cocktail: 'NOMAD',
  nachos: 'PULUTAN',
  calamari: 'PULUTAN',
  kinilaw: 'KINILAW',
  tofu: 'TOKWA',
  kare: 'KARE-KARE',
  skewer: 'INASAL',
  soup: 'SINIGANG',
  scallops: 'SHELLFISH',
  halo: 'HALO-HALO',
  cup: 'KAPE',
  smoothie: 'SAMALAMIG',
  feast: 'HANDANG',
  salad: 'ENSALADA',
  greens: 'SITAW',
  buko: 'BUKO PANDAN',
  iced: 'ICED',
}

// Category defaults keep every dish on-model; item overrides add variety
// where a category covers visibly different dishes.
const CATEGORY_GLYPHS = {
  Appetizers: 'appetizers',
  Pizza: 'pizza',
  Pasta: 'pasta',
  Burger: 'burger',
  Pansit: 'pansit',
  Chicken: 'chicken',
  Pork: 'pork',
  Seafood: 'seafood',
  Vegetables: 'vegetables',
  Rice: 'rice',
  Dessert: 'dessert',
  Drinks: 'drinks',
  'party-tray': 'party-tray',
  featured: 'featured',
  cocktail: 'cocktail',
}

const ITEM_GLYPHS = {
  // Appetizers
  'hunta-nachos': 'nachos',
  calamares: 'calamari',
  'lumpiang-shanghai': 'appetizers',
  'chicharon-bulaklak': 'pork',
  kinilaw: 'kinilaw',
  'tokwat-baboy': 'tofu',
  // Chicken / pork
  'chicken-inasal': 'skewer',
  'crispy-chicken-sisig': 'sisig',
  'grilled-liempo': 'skewer',
  // Seafood
  'sinigang-na-hipon': 'soup',
  'crispy-calamares': 'calamari',
  'baked-scallops': 'scallops',
  // Vegetables
  'kare-kare': 'kare',
  'ensaladang-talong': 'salad',
  'garlic-green-beans': 'greens',
  // Dessert
  'halo-halo': 'halo',
  'buko-pandan': 'buko',
  'turon': 'appetizers',
  'coco-foam': 'cup',
  // Drinks
  'barako-coffee': 'cup',
  'spanish-latte': 'iced',
  'cold-brew': 'iced',
  tsokolate: 'cup',
  'calamansi-juice': 'smoothie',
  'guyabano-shake': 'smoothie',
  // Featured
  minukmok: 'featured',
  'lutong-pamana': 'feast',
  'iya-naman': 'feast',
  'boodle-fight': 'feast',
  // Party trays
  'crispy-pata': 'pork',
  'pork-sisig': 'sisig',
  'pansit-canton': 'pansit',
  'fried-chicken': 'chicken',
  'seafood-platter': 'seafood',
}

function pickKey(category, itemId) {
  return (
    ITEM_GLYPHS[itemId] ||
    CATEGORY_GLYPHS[category] ||
    CATEGORY_GLYPHS[category?.toLowerCase()] ||
    'featured'
  )
}

function glyphFor(key) {
  return GLYPHS[key] || GLYPHS.featured
}

export function createPlaceholder({
  category = '',
  itemId = '',
  width = 400,
  height = 300,
} = {}) {
  const key = pickKey(category, itemId)
  const tint = tintFor(key)
  const glyph = glyphFor(key)
  const label = LABELS[key] || 'HUNTA'
  const seed = hash(`${category}-${itemId}`)
  const rotate = (seed % 7) - 3
  const uid = `p${seed % 99999}`

  return `
<svg viewBox="0 0 400 300" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrated food placeholder">
  <defs>
    <linearGradient id="${uid}bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7EA"/>
      <stop offset="100%" stop-color="${tint}"/>
    </linearGradient>
    <pattern id="${uid}weave" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="9" height="18" fill="${ORANGE}" opacity=".05"/>
      <rect x="9" width="9" height="18" fill="${GREEN}" opacity=".035"/>
    </pattern>
    <radialGradient id="${uid}glow" cx="50%" cy="42%" r="55%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity=".8"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="400" height="300" fill="url(#${uid}bg)"/>
  <rect width="400" height="300" fill="url(#${uid}weave)"/>
  <circle cx="200" cy="142" r="126" fill="url(#${uid}glow)"/>
  <circle cx="52" cy="62" r="6" fill="${ORANGE}" opacity=".5"/>
  <circle cx="344" cy="74" r="4" fill="${GREEN}" opacity=".4"/>
  <path d="M326 46c10-10 22-13 31-11-4 11-14 18-27 18" fill="${LEAF}" opacity=".5"/>
  <path d="M48 236c-8-9-18-11-26-9 3 9 12 15 22 15" fill="${LEAF}" opacity=".45"/>
  <g transform="rotate(${rotate} 200 152)">${glyph}</g>
  <text x="24" y="278" font-family="Open Sans, Arial, sans-serif" font-size="11" font-weight="800" letter-spacing="2.4" fill="${INK}" opacity=".5">HUNTA</text>
  <text x="376" y="278" text-anchor="end" font-family="Open Sans, Arial, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.8" fill="${INK}" opacity=".38">${label}</text>
</svg>`.trim()
}

export function placeholderDataUri(opts = {}) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(createPlaceholder(opts))}`
}

export function heroPlaceholder() {
  return `
<svg viewBox="0 0 760 900" width="760" height="900" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of DIY Minukmok in a wooden lusong with banana leaves">
  <defs>
    <linearGradient id="heroBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7EA"/>
      <stop offset="55%" stop-color="#FFE6BE"/>
      <stop offset="100%" stop-color="#F7C983"/>
    </linearGradient>
    <pattern id="heroWeave" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="11" height="22" fill="${ORANGE}" opacity=".06"/>
      <rect x="11" width="11" height="22" fill="${GREEN}" opacity=".04"/>
    </pattern>
    <radialGradient id="heroGlow" cx="50%" cy="38%" r="62%">
      <stop offset="0%" stop-color="#FFFDF7" stop-opacity=".95"/>
      <stop offset="100%" stop-color="#FFFDF7" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="760" height="900" fill="url(#heroBg)"/>
  <rect width="760" height="900" fill="url(#heroWeave)"/>
  <circle cx="380" cy="310" r="270" fill="url(#heroGlow)"/>
  <circle cx="380" cy="286" r="176" fill="${ORANGE}" opacity=".14"/>
  <circle cx="380" cy="286" r="132" fill="none" stroke="${ORANGE}" stroke-width="1.4" opacity=".4"/>
  <g fill="${CREAM}" opacity=".7">
    <circle cx="118" cy="150" r="5"/><circle cx="636" cy="178" r="7"/>
    <circle cx="648" cy="636" r="5"/><circle cx="104" cy="626" r="6"/>
  </g>

  <!-- banana leaves -->
  <path d="M96 690c-72-58-100-146-92-238 54 38 90 104 104 190" fill="${GREEN}" opacity=".72"/>
  <path d="M664 690c72-58 100-146 92-238-54 38-90 104-104 190" fill="${GREEN}" opacity=".72"/>
  <path d="M112 704c-74-36-118-104-126-190 58 22 102 78 126 160" fill="${LEAF}" opacity=".55"/>
  <path d="M648 704c74-36 118-104 126-190-58 22-102 78-126 160" fill="${LEAF}" opacity=".55"/>
  <g stroke="${GREEN}" stroke-width="2" opacity=".35" fill="none">
    <path d="M62 514c34 52 56 108 66 168M698 514c-34 52-56 108-66 168"/>
  </g>

  <!-- woven mat -->
  <ellipse cx="380" cy="752" rx="286" ry="58" fill="#DDB27A" opacity=".5"/>
  <ellipse cx="380" cy="752" rx="286" ry="58" fill="none" stroke="#C99758" stroke-width="2" opacity=".7"/>
  <g stroke="#C99758" stroke-width="1.4" opacity=".35">
    <path d="M160 724h440M180 740h400M210 756h340M240 772h280"/>
  </g>

  <!-- lusong -->
  <path d="M248 540c0-26 18-44 44-44h176c26 0 44 18 44 44v172c0 38-26 62-68 62H316c-42 0-68-24-68-62V540Z" fill="#8B5A2B"/>
  <path d="M248 540c0-26 18-44 44-44h176c26 0 44 18 44 44v172c0 38-26 62-68 62H316c-42 0-68-24-68-62V540Z" fill="none" stroke="#5E3A18" stroke-width="4"/>
  <ellipse cx="380" cy="540" rx="132" ry="30" fill="#5E3A18"/>
  <ellipse cx="380" cy="536" rx="116" ry="25" fill="#A9743B"/>
  <ellipse cx="380" cy="530" rx="104" ry="21" fill="#F0B45F"/>
  <ellipse cx="352" cy="522" rx="22" ry="12" fill="#FFD08A"/>
  <ellipse cx="410" cy="532" rx="18" ry="10" fill="#E89A43"/>
  <ellipse cx="384" cy="542" rx="16" ry="8" fill="#FFC46C"/>
  <g fill="${CREAM}" opacity=".8">
    <circle cx="332" cy="534" r="4"/><circle cx="438" cy="526" r="3.5"/>
  </g>
  <path d="M282 610c10 44 44 70 96 70M478 610c-10 44-44 70-96 70" stroke="#6E4420" stroke-width="3" fill="none" opacity=".5"/>

  <!-- pestle -->
  <path d="M392 262l-14 258" stroke="#6E4420" stroke-width="22" stroke-linecap="round"/>
  <ellipse cx="394" cy="252" rx="24" ry="13" fill="#5A3618" transform="rotate(-6 394 252)"/>
  <path d="M384 278l-6 210" stroke="#A9743B" stroke-width="5" stroke-linecap="round" opacity=".6"/>

  <!-- steam -->
  <g fill="none" stroke="${CREAM}" stroke-width="6" stroke-linecap="round" opacity=".8">
    <path d="M320 500c-14-28 16-42 0-72"/>
    <path d="M380 488c-16-32 18-46 0-80"/>
    <path d="M440 500c-14-28 16-42 0-72"/>
  </g>

  <!-- saba bananas -->
  <g transform="rotate(-18 596 646)">
    <path d="M560 646c22-32 64-42 94-22-18 30-58 42-94 22Z" fill="#F2C24E"/>
    <path d="M560 646c22-32 64-42 94-22" stroke="#C99758" stroke-width="3" fill="none"/>
    <path d="M562 646c-8 2-14 0-18-5" stroke="#8B5A2B" stroke-width="6" stroke-linecap="round"/>
  </g>
  <g transform="rotate(14 596 688)">
    <path d="M564 688c22-30 60-38 88-20-18 28-54 39-88 20Z" fill="#F7D06A"/>
    <path d="M564 688c22-30 60-38 88-20" stroke="#C99758" stroke-width="3" fill="none"/>
  </g>

  <!-- little label card -->
  <g transform="translate(70 748) rotate(-4)">
    <rect width="196" height="66" rx="14" fill="${CREAM}" opacity=".92"/>
    <rect width="196" height="66" rx="14" fill="none" stroke="${ORANGE}" stroke-width="1.5" opacity=".55"/>
    <text x="18" y="27" font-family="Open Sans, Arial, sans-serif" font-size="10" font-weight="800" letter-spacing="2" fill="${ORANGE_DEEP}">LUTONG PAMANA</text>
    <text x="18" y="49" font-family="Lora, Georgia, serif" font-style="italic" font-size="17" fill="${INK}">Mash it yourself.</text>
  </g>
</svg>`.trim()
}
