'use client';

interface SpecMeasureDiagramProps {
  widthDim?: string | null;
  heightDim?: string | null;
}

export function SpecMeasureDiagram({ widthDim, heightDim }: SpecMeasureDiagramProps) {
  const wLabel = widthDim || 'Ancho';
  const hLabel = heightDim || 'Alto';

  return (
    <div className="my-1.5 flex items-center justify-center rounded-lg bg-black/25 border border-white/[0.06] px-2.5 py-1.5">
      <svg
        viewBox="0 0 220 68"
        className="h-14 w-auto overflow-visible"
        role="img"
        aria-label={`Diagrama de medidas ${wLabel} por ${hLabel}`}
      >
        <line x1="20" y1="10" x2="170" y2="10" stroke="#B08D57" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="20" y1="6" x2="20" y2="14" stroke="#B08D57" strokeWidth="1.2" />
        <line x1="170" y1="6" x2="170" y2="14" stroke="#B08D57" strokeWidth="1.2" />
        <text x="95" y="7" textAnchor="middle" fill="#E5C99B" fontSize="9.5" fontWeight="600">
          {wLabel}
        </text>

        <rect
          x="20"
          y="20"
          width="150"
          height="38"
          rx="5"
          fill="rgba(16, 185, 129, 0.08)"
          stroke="#B08D57"
          strokeWidth="1.3"
        />
        <rect
          x="24"
          y="24"
          width="142"
          height="30"
          rx="3.5"
          fill="none"
          stroke="rgba(176, 141, 87, 0.45)"
          strokeWidth="0.9"
          strokeDasharray="4 3"
        />
        <text
          x="95"
          y="42"
          textAnchor="middle"
          fill="rgba(245, 245, 244, 0.72)"
          fontSize="8"
          letterSpacing="1.8"
        >
          TEXTIL BORDADO
        </text>

        <line x1="182" y1="20" x2="182" y2="58" stroke="#B08D57" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="178" y1="20" x2="186" y2="20" stroke="#B08D57" strokeWidth="1.2" />
        <line x1="178" y1="58" x2="186" y2="58" stroke="#B08D57" strokeWidth="1.2" />
        <text x="190" y="42" textAnchor="start" fill="#E5C99B" fontSize="9.5" fontWeight="600">
          {hLabel}
        </text>
      </svg>
    </div>
  );
}
