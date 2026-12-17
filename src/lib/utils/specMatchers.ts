export interface ThreadColorMatch {
  name: string;
  hex: string;
}

const THREAD_COLORS: Array<{ pattern: RegExp; name: string; hex: string }> = [
  { pattern: /verde\s*petr[oó]leo/i, name: 'Verde Petróleo', hex: '#0F4C45' },
  { pattern: /esmeralda/i, name: 'Esmeralda', hex: '#10B981' },
  { pattern: /\bverde\b/i, name: 'Verde', hex: '#15803D' },
  { pattern: /azul\s*rey/i, name: 'Azul Rey', hex: '#1D4ED8' },
  { pattern: /\bazul\b/i, name: 'Azul', hex: '#2563EB' },
  { pattern: /vinotinto|\bvino\b/i, name: 'Vinotinto', hex: '#7F1D1D' },
  { pattern: /\brojo\b/i, name: 'Rojo', hex: '#DC2626' },
  { pattern: /dorado|\boro\b/i, name: 'Dorado', hex: '#D4AF37' },
  { pattern: /amarillo/i, name: 'Amarillo', hex: '#EAB308' },
  { pattern: /negro/i, name: 'Negro', hex: '#171717' },
  { pattern: /blanco/i, name: 'Blanco', hex: '#F5F5F4' },
  { pattern: /\bgris\b/i, name: 'Gris', hex: '#6B7280' },
];

export function findColor(text: string): ThreadColorMatch | null {
  const match = THREAD_COLORS.find((c) => c.pattern.test(text));
  return match ? { name: match.name, hex: match.hex } : null;
}

export function shortPhrase(text: string): string {
  const clean = text.replace(/[.,;]+$/, '').trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    return clean.length > 24 ? `${clean.slice(0, 21).trim()}…` : clean;
  }
  let phrase = words.slice(0, 3).join(' ');
  if (phrase.length > 24 && words.length >= 2) {
    phrase = words.slice(0, 2).join(' ');
  }
  return phrase.length > 24 ? `${phrase.slice(0, 21).trim()}…` : phrase;
}

export function extractPack(text: string): string | null {
  if (/\b(?:dos\s+unidades|2\s+unidades|par|x\s*2|set\s+de\s+2)\b/i.test(text)) {
    return '2 Unidades';
  }
  const match = text.match(/\b(?:(\d+)\s+unidades|x\s*(\d+)|set\s+de\s+(\d+))\b/i);
  if (!match) return null;
  const qty = match[1] || match[2] || match[3];
  return qty ? `${qty} Unidades` : null;
}

export function extractDimensions(text: string): string | null {
  const diameter =
    text.match(/(?:di[aá]metro(?:\s+de)?|ø)\s*(\d+(?:[.,]\d+)?)\s*(cm|mm|m)\b/i) ||
    text.match(/\b(\d+(?:[.,]\d+)?)\s*(cm|mm|m)\s+de\s+di[aá]metro\b/i);
  if (diameter) {
    return `Ø ${diameter[1]} ${diameter[2].toLowerCase()}`;
  }
  const two = text.match(
    /(\d+(?:[.,]\d+)?)\s*(?:cm|mm|m)?\s*(?:de\s+\w+\s+)?(?:por|x|×)\s*(\d+(?:[.,]\d+)?)\s*(cm|mm|m)\b/i,
  );
  if (two) {
    return `${two[1]} × ${two[2]} ${two[3].toLowerCase()}`;
  }
  const one = text.match(/\b(\d+(?:[.,]\d+)?)\s*(cm|mm|m)\b/i);
  return one ? `${one[1]} ${one[2].toLowerCase()}` : null;
}
