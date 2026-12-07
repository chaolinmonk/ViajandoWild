import { LESOTHO_PATHS, MAP_VIEWBOX, SOUTH_AFRICA_PATHS, projectPoint } from "@/lib/geo";

export interface Stop {
  name: string;
  lat: number;
  lng: number;
  description?: string;
}

interface Props {
  stops: Stop[];
  className?: string;
}

/**
 * Mapa ilustrativo del recorrido: fronteras reales (Natural Earth, dominio público)
 * y paradas proyectadas desde sus coordenadas geográficas verificables.
 * No representa tiempos ni tramos exactos.
 */
export default function RouteMap({ stops, className = "" }: Props) {
  const points = stops.map((s) => ({ ...s, ...projectPoint(s.lng, s.lat) }));
  const line = points.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className={`relative overflow-hidden rounded-3xl bg-sand-200 ${className}`}>
      <svg
        viewBox={MAP_VIEWBOX}
        role="img"
        aria-label={`Mapa del recorrido por Sudáfrica: ${stops.map((s) => s.name).join(", ")}`}
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id="mapSea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e8e0cf" />
            <stop offset="100%" stopColor="#ded3bd" />
          </linearGradient>
          <filter id="mapShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#14301f" floodOpacity="0.18" />
          </filter>
        </defs>

        <rect width="1000" height="900" fill="url(#mapSea)" />

        {/* Retícula geográfica sutil */}
        <g stroke="#c9bda4" strokeWidth="1" opacity="0.55">
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`v${i}`} x1={(i + 1) * 111} y1="0" x2={(i + 1) * 111} y2="900" />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={(i + 1) * 112} x2="1000" y2={(i + 1) * 112} />
          ))}
        </g>

        <g filter="url(#mapShadow)">
          {SOUTH_AFRICA_PATHS.map((d, i) => (
            <path key={`za${i}`} d={d} fill="#f7f2e8" stroke="#14301f" strokeWidth="2.5" />
          ))}
          {LESOTHO_PATHS.map((d, i) => (
            <path
              key={`ls${i}`}
              d={d}
              fill="#efe7d8"
              stroke="#14301f"
              strokeWidth="2"
              strokeDasharray="6 5"
            />
          ))}
        </g>

        {/* Ruta */}
        <polyline
          points={line}
          fill="none"
          stroke="#1c4030"
          strokeWidth="4"
          strokeDasharray="14 12"
          strokeLinecap="round"
          opacity="0.85"
        />

        {points.map((p, i) => (
          <g key={p.name}>
            <circle cx={p.x} cy={p.y} r="16" fill="#14301f" opacity="0.16" />
            <circle cx={p.x} cy={p.y} r="9" fill="#14301f" stroke="#f7f2e8" strokeWidth="4" />
            <text
              x={p.x}
              y={p.y - 26}
              textAnchor="middle"
              className="fill-[#14301f]"
              style={{ fontFamily: "var(--font-display)", fontSize: 30, fontWeight: 600 }}
            >
              {p.name}
            </text>
            <text
              x={p.x}
              y={p.y + 46}
              textAnchor="middle"
              className="fill-[#5c4433]"
              style={{ fontFamily: "var(--font-sans)", fontSize: 22, letterSpacing: 1 }}
            >
              {`Etapa ${i + 1}`}
            </text>
          </g>
        ))}
      </svg>

      <p className="absolute bottom-3 left-4 text-[0.62rem] uppercase tracking-[0.2em] text-earth-600/70">
        Mapa ilustrativo · ubicaciones geográficas reales
      </p>
    </div>
  );
}
