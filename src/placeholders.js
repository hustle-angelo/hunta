// Inline SVG placeholders — warm, illustrated, zero external deps
// Each returns an <svg> string with viewBox="0 0 400 300" (4:3)

// Shared palette (cream bg + warm accent tints)
const BG = "#FFF1DE";
const ACCENTS = [
  "#FFD6A0", // warm peach
  "#FFB88C", // light orange
  "#FFA66E", // mid orange
  "#FF9100", // brand orange
  "#E88D2A", // deeper orange
  "#D4A574", // sand
  "#C8B896", // warm gray
  "#B8956A", // bronze
];

// Simple deterministic hash for consistent color per key
function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

function pick(arr, key) {
  return arr[hash(key) % arr.length];
}

// Core icon glyphs (48x48 centered)
const GLYPHS = {
  bowl: `<path d="M200 110 C200 85 230 65 260 65 C290 65 320 85 320 110 L320 200 C320 220 290 235 260 235 C230 235 200 220 200 200 Z" fill="currentColor" opacity="0.35"/><path d="M200 110 C200 85 230 65 260 65" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M320 110 C320 85 290 65 260 65" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  leaf: `<path d="M200 60 Q250 80 280 140 Q260 180 200 220 Q140 180 120 140 Q150 80 200 60 Z" fill="currentColor" opacity="0.3"/><path d="M200 60 Q250 80 280 140 Q260 180 200 220" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M200 220 L200 250" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  grill: `<g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M110 180 L290 180"/><path d="M110 150 L290 150"/><path d="M110 120 L290 120"/><path d="M140 220 L140 180"/><path d="M260 220 L260 180"/></g>`,
  cup: `<path d="M140 100 L130 200 L270 200 L260 100 Z" fill="currentColor" opacity="0.25"/><path d="M140 100 L130 200 L270 200 L260 100" stroke="currentColor" stroke-width="2.5" fill="none"/><path d="M260 110 Q290 110 290 140 Q290 170 260 170" stroke="currentColor" stroke-width="2.5" fill="none"/><path d="M160 200 L160 220" stroke="currentColor" stroke-width="2"/><path d="M240 200 L240 220" stroke="currentColor" stroke-width="2"/>`,
  glass: `<path d="M170 70 L160 210 L240 210 L230 70 Z" fill="currentColor" opacity="0.2"/><path d="M170 70 L160 210 L240 210 L230 70" stroke="currentColor" stroke-width="2.5" fill="none"/><ellipse cx="200" cy="70" rx="30" ry="6" fill="none" stroke="currentColor" stroke-width="2.5"/>`,
  plate: `<ellipse cx="200" cy="160" rx="130" ry="25" fill="currentColor" opacity="0.15"/><ellipse cx="200" cy="160" rx="130" ry="25" stroke="currentColor" stroke-width="2.5" fill="none"/><ellipse cx="200" cy="155" rx="100" ry="18" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.5"/>`,
  bun: `<path d="M120 160 Q120 100 200 100 Q280 100 280 160" fill="currentColor" opacity="0.3"/><path d="M120 160 Q120 100 200 100 Q280 100 280 160" stroke="currentColor" stroke-width="2.5" fill="none"/><ellipse cx="200" cy="120" rx="50" ry="8" fill="currentColor" opacity="0.2"/><g fill="currentColor" opacity="0.15"><circle cx="160" cy="130" r="4"/><circle cx="220" cy="125" r="3"/><circle cx="240" cy="140" r="3.5"/><circle cx="140" cy="145" r="3"/></g>`,
  rice: `<g fill="currentColor" opacity="0.3"><ellipse cx="200" cy="170" rx="80" ry="20"/><ellipse cx="200" cy="140" rx="70" ry="18"/><ellipse cx="200" cy="110" rx="55" ry="15"/></g><g stroke="currentColor" stroke-width="1.5" fill="none"><ellipse cx="200" cy="170" rx="80" ry="20"/><ellipse cx="200" cy="140" rx="70" ry="18"/></g>`,
  skewer: `<g stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M100 220 L300 80"/><g fill="currentColor" opacity="0.4"><circle cx="130" cy="195" r="10"/><circle cx="165" cy="165" r="10"/><circle cx="200" cy="135" r="10"/><circle cx="235" cy="105" r="10"/><circle cx="270" cy="75" r="10"/></g></g>`,
  noodles: `<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"><path d="M100 120 Q160 100 200 120 Q240 140 300 120"/><path d="M100 145 Q160 125 200 145 Q240 165 300 145"/><path d="M100 170 Q160 150 200 170 Q240 190 300 170"/><path d="M100 195 Q160 175 200 195 Q240 215 300 195"/></g>`,
  dessert: `<path d="M140 200 L150 110 Q200 80 250 110 L260 200 Z" fill="currentColor" opacity="0.25"/><path d="M140 200 L150 110 Q200 80 250 110 L260 200" stroke="currentColor" stroke-width="2.5" fill="none"/><ellipse cx="200" cy="105" rx="40" ry="10" fill="currentColor" opacity="0.2"/><path d="M170 110 L170 90" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  cocktail: `<path d="M180 70 L170 200 L230 200 L220 70 Z" fill="currentColor" opacity="0.2"/><path d="M180 70 L170 200 L230 200 L220 70" stroke="currentColor" stroke-width="2.5" fill="none"/><ellipse cx="200" cy="70" rx="20" ry="5" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M200 70 L200 40" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="200" cy="35" r="4" fill="currentColor" opacity="0.5"/>`,
  beer: `<path d="M160 60 L155 200 L245 200 L240 60 Z" fill="currentColor" opacity="0.2"/><path d="M160 60 L155 200 L245 200 L240 60" stroke="currentColor" stroke-width="2.5" fill="none"/><ellipse cx="200" cy="60" rx="40" ry="6" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M180 60 Q180 30 200 30 Q220 30 220 60" stroke="currentColor" stroke-width="2" fill="none"/><path d="M200 90 L200 110" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`,
  pizza: `<circle cx="200" cy="150" r="90" fill="currentColor" opacity="0.15"/><circle cx="200" cy="150" r="90" stroke="currentColor" stroke-width="2.5" fill="none"/><g fill="currentColor" opacity="0.3"><circle cx="150" cy="120" r="14"/><circle cx="240" cy="115" r="12"/><circle cx="210" cy="180" r="13"/><circle cx="145" cy="175" r="11"/></g><path d="M200 150 L200 90" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><path d="M200 150 L270 150" stroke="currentColor" stroke-width="1.5" opacity="0.5"/><path d="M200 150 L150 210" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>`,
  burger: `<ellipse cx="200" cy="105" rx="70" ry="12" fill="currentColor" opacity="0.3"/><ellipse cx="200" cy="105" rx="70" ry="12" stroke="currentColor" stroke-width="2.5" fill="none"/><path d="M130 105 Q130 160 200 160 Q270 160 270 105" fill="currentColor" opacity="0.25"/><path d="M130 105 Q130 160 200 160 Q270 160 270 105" stroke="currentColor" stroke-width="2.5" fill="none"/><ellipse cx="200" cy="195" rx="70" ry="12" fill="currentColor" opacity="0.2"/><ellipse cx="200" cy="195" rx="70" ry="12" stroke="currentColor" stroke-width="2.5" fill="none"/><g fill="currentColor" opacity="0.15"><ellipse cx="170" cy="130" rx="20" ry="5"/><ellipse cx="230" cy="140" rx="18" ry="4"/><ellipse cx="160" cy="170" rx="22" ry="5"/></g>`,
};

// Map category/item to glyph
function glyphFor(category, itemId) {
  const c = category.toLowerCase();
  if (c.includes("appetizer") || c.includes("sisig") || c.includes("kinilaw") || c.includes("chicharon")) return GLYPHS.plate;
  if (c.includes("pizza")) return GLYPHS.pizza;
  if (c.includes("pasta") || c.includes("pansit") || c.includes("noodle") || c.includes("sotanghon")) return GLYPHS.noodles;
  if (c.includes("burger")) return GLYPHS.burger;
  if (c.includes("chicken")) return GLYPHS.skewer;
  if (c.includes("pork") || c.includes("crispy pata") || c.includes("lechon") || c.includes("liempo") || c.includes("humba")) return GLYPHS.grill;
  if (c.includes("seafood") || c.includes("tilapia") || c.includes("tuna") || c.includes("hipon") || c.includes("scallop") || c.includes("calamares")) return GLYPHS.fish || GLYPHS.plate;
  if (c.includes("vegetable") || c.includes("kare") || c.includes("laing") || c.includes("pinakbet") || c.includes("talong") || c.includes("bean")) return GLYPHS.leaf;
  if (c.includes("rice")) return GLYPHS.rice;
  if (c.includes("dessert") || c.includes("flan") || c.includes("buko") || c.includes("halo") || c.includes("turon")) return GLYPHS.dessert;
  if (c.includes("drink") || c.includes("coffee") || c.includes("latte") || c.includes("brew") || c.includes("calamansi") || c.includes("shake") || c.includes("tsokolate")) return GLYPHS.cup;
  // featured fallbacks
  if (itemId.includes("minukmok")) return GLYPHS.bowl;
  if (itemId.includes("set")) return GLYPHS.plate;
  return GLYPHS.plate;
}

// Build a complete placeholder SVG
export function createPlaceholder({ category = "", itemId = "", width = 400, height = 300 } = {}) {
  const accent = pick(ACCENTS, category + "|" + itemId);
  const glyph = glyphFor(category, itemId);
  const viewBox = `0 0 ${width} ${height}`;
  // Subtle warm gradient background
  const bgGrad = `linear-gradient(135deg, ${BG} 0%, ${accent}22 100%)`;
  return `
<svg viewBox="${viewBox}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder for ${itemId || category}">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${BG}"/>
      <stop offset="100%" stop-color="${accent}"/>
    </linearGradient>
    <pattern id="banig" patternUnits="userSpaceOnUse" width="16" height="16" patternTransform="rotate(45)">
      <rect width="8" height="16" fill="${accent}12"/>
      <rect x="8" width="8" height="16" fill="${accent}08"/>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#banig)" opacity="0.4"/>
  <g transform="translate(${width/2}, ${height/2}) scale(1.2)" fill="${accent}" stroke="${accent}">
    ${glyph}
  </g>
  <rect x="0" y="0" width="${width}" height="${height}" fill="none" stroke="${accent}40" stroke-width="1"/>
</svg>`.trim();
}

// Data URI helper
export function placeholderDataUri({ category = "", itemId = "", width = 400, height = 300 } = {}) {
  const svg = createPlaceholder({ category, itemId, width, height });
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

// For <img> srcset: generate 1x and 2x
export function placeholderSrcSet({ category = "", itemId = "", baseWidth = 400 } = {}) {
  const w1 = baseWidth;
  const h1 = Math.round(baseWidth * 0.75);
  const w2 = baseWidth * 2;
  const h2 = Math.round(baseWidth * 1.5);
  const u1 = placeholderDataUri({ category, itemId, width: w1, height: h1 });
  const u2 = placeholderDataUri({ category, itemId, width: w2, height: h2 });
  return `${u1} ${w1}w, ${u2} ${w2}w`;
}

// For <picture> sources (webp/avif not needed for SVG)
// Just return the SVG string for inline use
export function placeholderInline({ category = "", itemId = "", width = 400, height = 300 } = {}) {
  return createPlaceholder({ category, itemId, width, height });
}

// Hero-specific larger placeholder
export function heroPlaceholder() {
  const accent = ACCENTS[3]; // brand orange
  return `
<svg viewBox="0 0 800 500" width="800" height="500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hunta hero - wooden lusong with mashed saba and banana leaves">
  <defs>
    <linearGradient id="heroBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF1DE"/>
      <stop offset="100%" stop-color="#FFE5C8"/>
    </linearGradient>
    <pattern id="heroBanig" patternUnits="userSpaceOnUse" width="24" height="24" patternTransform="rotate(30)">
      <rect width="12" height="24" fill="${accent}10"/>
      <rect x="12" width="12" height="24" fill="${accent}06"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="url(#heroBg)"/>
  <rect width="800" height="500" fill="url(#heroBanig)"/>
  <!-- Banig mat -->
  <ellipse cx="400" cy="380" rx="320" ry="60" fill="#E8C59A" opacity="0.5"/>
  <ellipse cx="400" cy="380" rx="320" ry="60" fill="none" stroke="#D4A574" stroke-width="1.5"/>
  <!-- Lusong (wooden mortar) -->
  <path d="M280 320 Q280 240 320 240 L480 240 Q520 240 520 320 L520 360 Q520 380 480 380 L320 380 Q280 380 280 360 Z" fill="#8B5E3C" opacity="0.9"/>
  <path d="M280 320 Q280 240 320 240 L480 240 Q520 240 520 320" fill="none" stroke="#6B4226" stroke-width="2"/>
  <ellipse cx="400" cy="240" rx="100" ry="8" fill="#6B4226" opacity="0.3"/>
  <!-- Mashed saba -->
  <ellipse cx="400" cy="290" rx="85" ry="35" fill="#FFB84D" opacity="0.9"/>
  <ellipse cx="380" cy="280" rx="20" ry="12" fill="#FFD6A0" opacity="0.5"/>
  <ellipse cx="430" cy="285" rx="15" ry="10" fill="#FFA66E" opacity="0.4"/>
  <!-- Pestle -->
  <path d="M400 140 L400 250" stroke="#5D3A1A" stroke-width="14" stroke-linecap="round"/>
  <ellipse cx="400" cy="140" rx="18" ry="8" fill="#5D3A1A"/>
  <!-- Banana leaves -->
  <path d="M180 280 Q120 220 100 180 Q140 200 180 240" fill="#2D5A27" opacity="0.7"/>
  <path d="M620 280 Q680 220 700 180 Q660 200 620 240" fill="#2D5A27" opacity="0.7"/>
  <path d="M160 340 Q80 300 40 240 Q100 280 160 320" fill="#3D5A28" opacity="0.5"/>
  <path d="M640 340 Q720 300 760 240 Q700 280 640 320" fill="#3D5A28" opacity="0.5"/>
  <!-- Price chip -->
  <g transform="translate(580, 120)">
    <rect x="-60" y="-25" width="120" height="50" rx="12" fill="#FF9100"/>
    <text x="0" y="8" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="22" fill="#2B1B10">₱488</text>
  </g>
  <!-- Steam animation -->
  <g class="steam" fill="#FFF1DE" opacity="0.6">
    <path class="steam-1" d="M380 230 Q370 200 385 170 Q395 190 390 220 Z"/>
    <path class="steam-2" d="M400 225 Q395 190 410 155 Q420 180 415 215 Z"/>
    <path class="steam-3" d="M420 230 Q425 195 420 165 Q410 185 415 220 Z"/>
  </g>
</svg>`.trim();
}