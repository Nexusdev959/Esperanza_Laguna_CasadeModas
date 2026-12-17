import { extractDimensions, extractPack, findColor, shortPhrase } from './specMatchers.ts';

export type SpecIconType = 'pack' | 'delivery' | 'ruler' | 'palette' | 'frame' | 'shield' | 'badge' | 'check';

export interface RibbonSpecItem {
  label: string;
  value: string;
  tooltip: string;
  iconType: SpecIconType;
  accent: 'gold' | 'mint';
  swatchColor?: string;
}

export interface ParsedProductSpecs {
  specs: RibbonSpecItem[];
  narrative: string | null;
}

const IGNORED_HEADINGS = /^(descripci[oó]n|especificaciones|detalles|caracter[ií]sticas)$/i;

function distillHighlight(part: string): RibbonSpecItem {
  const pack = extractPack(part);
  if (pack) return { label: 'PACK', value: pack, tooltip: part, iconType: 'pack', accent: 'gold' };
  if (/disponibilidad|entrega|bajo\s+pedido/i.test(part)) {
    return { label: 'ENTREGA', value: 'Bajo pedido', tooltip: part, iconType: 'delivery', accent: 'mint' };
  }
  const dims = extractDimensions(part);
  if (dims) return { label: 'MEDIDA', value: dims, tooltip: part, iconType: 'ruler', accent: 'mint' };
  return { label: 'NOTA', value: shortPhrase(part), tooltip: part, iconType: 'check', accent: 'gold' };
}

function distillKeyValue(rawLabel: string, rawValue: string): RibbonSpecItem {
  const combined = `${rawLabel} ${rawValue}`.toLowerCase();
  const color = findColor(rawValue);
  const pack = extractPack(combined);

  if (pack && /cantidad|pack|presentaci[oó]n|unidades|set|par/.test(combined)) {
    return { label: 'PACK', value: pack, tooltip: rawValue, iconType: 'pack', accent: 'gold' };
  }
  if (/medida|tama[nñ]o|ancho|alto|dimensi[oó]n|di[aá]metro/.test(combined)) {
    return { label: 'MEDIDA', value: extractDimensions(rawValue) ?? shortPhrase(rawValue), tooltip: rawValue, iconType: 'ruler', accent: 'mint' };
  }
  if (/borde|contorno|acabado|puntada/.test(combined)) {
    const val = color ? `Borde ${color.name}` : /bordad/i.test(rawValue) ? '100% Textil' : shortPhrase(rawValue);
    return { label: 'CONTORNO', value: val, tooltip: rawValue, iconType: 'frame', accent: 'gold', swatchColor: color?.hex };
  }
  if (/dise[nñ]o|tipograf[ií]a|letra|hilo|color|fondo|botones/.test(combined)) {
    return { label: /hilo|letra/.test(combined) ? 'LETRAS' : 'COLOR', value: color ? `Hilo ${color.name}` : shortPhrase(rawValue), tooltip: rawValue, iconType: 'palette', accent: 'gold', swatchColor: color?.hex };
  }
  if (/material|restricci[oó]n|tela|tejido|pa[nñ]o/.test(combined)) {
    const isTextile = /textil|bordad|tela|pa[nñ]o|acr[ií]lico|pl[aá]stico/i.test(rawValue);
    return { label: 'MATERIAL', value: isTextile ? '100% Textil' : shortPhrase(rawValue), tooltip: rawValue, iconType: 'shield', accent: 'mint', swatchColor: color?.hex };
  }
  if (/adicional|rh|sangre|incluye|personaliz|nombre/.test(combined)) {
    const hasPersonalization = /rh|sangre|nombre|personaliz/i.test(combined);
    return { label: 'INCLUYE', value: hasPersonalization ? 'Nombre + RH' : shortPhrase(rawValue), tooltip: rawValue, iconType: 'badge', accent: 'gold' };
  }

  return {
    label: rawLabel.split(/\s+/)[0].toUpperCase().slice(0, 12),
    value: shortPhrase(rawValue),
    tooltip: rawValue,
    iconType: 'check',
    accent: 'mint',
  };
}

export function parseProductSpecs(rawDescription: string): ParsedProductSpecs {
  const trimmed = (rawDescription || '').trim();
  if (!trimmed) return { specs: [], narrative: null };

  const lines = trimmed.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (!lines.some((line) => line.includes(':'))) {
    return { specs: [], narrative: trimmed };
  }

  const specs: RibbonSpecItem[] = [];
  for (const line of lines) {
    for (const part of line.split('|').map((p) => p.trim()).filter(Boolean)) {
      const colonIdx = part.indexOf(':');
      if (colonIdx === -1) {
        if (!IGNORED_HEADINGS.test(part)) specs.push(distillHighlight(part));
        continue;
      }
      const label = part.slice(0, colonIdx).trim();
      const value = part.slice(colonIdx + 1).trim();
      if (label && value) specs.push(distillKeyValue(label, value));
    }
  }

  return { specs, narrative: null };
}
