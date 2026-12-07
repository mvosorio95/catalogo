import React, { useState } from 'react';
import { MaccaferriProduct, ReadingLevel } from '../data/maccaferriCatalog';

/**
 * Ilustración técnica SVG paramétrica para cada línea de producto.
 * Se muestra en tarjetas y fichas cuando no hay fotografía asignada o como plano complementario.
 */
export const ProductSchematicSVG: React.FC<{
  type: MaccaferriProduct['diagramType'];
  className?: string;
}> = ({ type, className = 'w-full h-full' }) => {
  return (
    <svg
      viewBox="0 0 400 240"
      className={className}
      role="img"
      aria-label={`Esquema técnico ilustrativo de ${type}`}
    >
      <defs>
        <pattern id={`grid-${type}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
        <pattern id={`hex-${type}`} width="16" height="14" patternUnits="userSpaceOnUse">
          <path
            d="M 4 0 L 12 0 L 16 7 L 12 14 L 4 14 L 0 7 Z"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect width="400" height="240" fill={`url(#grid-${type})`} className="text-slate-500 dark:text-slate-400" />

      {type === 'gabion' && (
        <g>
          {/* Suelo posterior */}
          <path d="M 30 60 L 145 60 L 145 200 L 30 200 Z" fill="currentColor" className="text-amber-700/15 dark:text-amber-500/15" />
          {/* Geotextil trasdós */}
          <line x1="148" y1="58" x2="148" y2="200" stroke="#0284C7" strokeWidth="3" strokeDasharray="6 3" />
          {/* Cajas de gaviones escalonadas */}
          <rect x="155" y="150" width="160" height="50" fill={`url(#hex-${type})`} stroke="currentColor" strokeWidth="2" className="text-slate-700 dark:text-slate-200" />
          <rect x="155" y="100" width="120" height="50" fill={`url(#hex-${type})`} stroke="currentColor" strokeWidth="2" className="text-slate-700 dark:text-slate-200" />
          <rect x="155" y="50" width="80" height="50" fill={`url(#hex-${type})`} stroke="currentColor" strokeWidth="2" className="text-slate-700 dark:text-slate-200" />
          {/* Diafragmas */}
          <line x1="235" y1="150" x2="235" y2="200" stroke="currentColor" strokeWidth="1.5" className="text-slate-500" />
          {/* Nivel de terreno */}
          <line x1="20" y1="200" x2="380" y2="200" stroke="currentColor" strokeWidth="2" className="text-slate-600 dark:text-slate-400" />
          {/* Flechas de drenaje */}
          <path d="M 110 120 L 175 120 M 168 115 L 176 120 L 168 125" fill="none" stroke="#0284C7" strokeWidth="2" />
          <path d="M 110 170 L 195 170 M 188 165 L 196 170 L 188 175" fill="none" stroke="#0284C7" strokeWidth="2" />
          <text x="36" y="46" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-600 dark:text-slate-300">
            Relleno + Filtro MacTex®
          </text>
          <text x="248" y="80" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">
            Malla 8×10 cm
          </text>
        </g>
      )}

      {type === 'reno' && (
        <g>
          {/* Talud y cauce */}
          <path d="M 20 70 L 140 165 L 380 165 L 380 215 L 20 215 Z" fill="currentColor" className="text-stone-500/20" />
          {/* Agua */}
          <path d="M 135 120 Q 200 112 260 120 T 380 120 L 380 160 L 135 160 Z" fill="#0EA5E9" fillOpacity="0.2" />
          <path d="M 135 120 Q 200 112 260 120 T 380 120" fill="none" stroke="#0284C7" strokeWidth="2" />
          {/* Geotextil bajo colchoneta */}
          <path d="M 35 66 L 142 152 L 325 152" fill="none" stroke="#D95F18" strokeWidth="2.5" strokeDasharray="5 3" />
          {/* Colchoneta Reno */}
          <polygon points="40,56 146,141 320,141 320,162 138,162 32,74" fill={`url(#hex-${type})`} stroke="currentColor" strokeWidth="2" className="text-slate-800 dark:text-slate-200" />
          <text x="46" y="42" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">
            Zanja de anclaje + Geotextil
          </text>
          <text x="205" y="188" fontSize="11" fill="#0284C7" className="font-mono-tech">
            Revestimiento flexible 0.17–0.30 m
          </text>
        </g>
      )}

      {type === 'terramesh' && (
        <g>
          {/* Suelo reforzado en capas */}
          <rect x="40" y="65" width="215" height="140" fill="currentColor" className="text-amber-700/15 dark:text-amber-500/15" />
          {/* Colas horizontales */}
          {[195, 160, 125, 90].map((y, idx) => (
            <g key={y}>
              <line x1="60" y1={y} x2="255" y2={y} stroke="#D95F18" strokeWidth="2.5" />
              <rect x="255" y={y - 30} width="55" height="30" fill={`url(#hex-${type})`} stroke="currentColor" strokeWidth="1.8" className="text-slate-700 dark:text-slate-200" />
              <text x="72" y={y - 8} fontSize="10" fill="currentColor" className="font-mono-tech text-slate-600 dark:text-slate-300">
                Cola refuerzo #{idx + 1}
              </text>
            </g>
          ))}
          <line x1="25" y1="205" x2="375" y2="205" stroke="currentColor" strokeWidth="2" className="text-slate-600 dark:text-slate-400" />
          <text x="45" y="46" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">
            Masa compactada (MSE) + Fachada pétrea
          </text>
        </g>
      )}

      {type === 'greenterramesh' && (
        <g>
          {[0, 1, 2].map((tier) => {
            const yBase = 195 - tier * 42;
            const xFront = 295 - tier * 24;
            return (
              <g key={tier}>
                <line x1="65" y1={yBase} x2={xFront} y2={yBase} stroke="#1F5E3B" strokeWidth="2.5" />
                <polygon
                  points={`${xFront},${yBase} ${xFront - 22},${yBase - 40} ${xFront - 50},${yBase - 40} ${xFront - 50},${yBase}`}
                  fill="#22C55E"
                  fillOpacity="0.25"
                  stroke="#1F5E3B"
                  strokeWidth="2"
                />
                {/* Vegetación en la cara */}
                <path d={`M ${xFront - 8} ${yBase - 14} q 10 -8 16 -2 M ${xFront - 14} ${yBase - 28} q 10 -8 16 -2`} fill="none" stroke="#16A34A" strokeWidth="2" />
              </g>
            );
          })}
          <line x1="30" y1="195" x2="360" y2="195" stroke="currentColor" strokeWidth="2" className="text-slate-600 dark:text-slate-400" />
          <text x="42" y="45" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">
            Paramento inclinado 45°–70° con hidrosiembra
          </text>
        </g>
      )}

      {type === 'geogrid' && (
        <g>
          {/* Capas viales */}
          <rect x="40" y="55" width="320" height="30" fill="currentColor" className="text-slate-800/35 dark:text-slate-300/20" />
          <rect x="40" y="85" width="320" height="55" fill="currentColor" className="text-stone-500/20" />
          <rect x="40" y="140" width="320" height="55" fill="currentColor" className="text-amber-700/20" />
          {/* Geomalla */}
          <line x1="40" y1="140" x2="360" y2="140" stroke="#D95F18" strokeWidth="4" strokeDasharray="14 6" />
          {/* Flechas distribución de carga */}
          <path d="M 200 35 L 200 72 M 192 64 L 200 74 L 208 64" fill="none" stroke="#D95F18" strokeWidth="2.5" />
          <path d="M 200 95 L 140 132 M 200 95 L 260 132" fill="none" stroke="#D95F18" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="52" y="74" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">Carpeta / Capa de rodadura</text>
          <text x="52" y="116" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">Base granular trabada</text>
          <text x="52" y="172" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-600 dark:text-slate-300">Subrasante blanda · Geomalla MacGrid®</text>
        </g>
      )}

      {type === 'geotextile' && (
        <g>
          {/* Suelo fino */}
          <rect x="35" y="65" width="145" height="125" fill="currentColor" className="text-amber-800/20" />
          {/* Piedra drenante */}
          <rect x="195" y="65" width="165" height="125" fill={`url(#hex-${type})`} className="text-slate-600 dark:text-slate-300" />
          {/* Geotextil MacTex */}
          <rect x="180" y="55" width="12" height="145" fill="#0284C7" fillOpacity="0.3" stroke="#0284C7" strokeWidth="2.5" />
          {/* Flujo de agua pasando y partículas retenidas */}
          <path d="M 90 105 L 250 105 M 242 100 L 252 105 L 242 110" fill="none" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M 90 148 L 250 148 M 242 143 L 252 148 L 242 153" fill="none" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="165" cy="105" r="4" fill="#92400E" />
          <circle cx="162" cy="128" r="3.5" fill="#92400E" />
          <circle cx="167" cy="148" r="4" fill="#92400E" />
          <text x="45" y="48" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">Suelo retenido</text>
          <text x="210" y="48" fontSize="11" fill="#0284C7" className="font-mono-tech">Agua limpia pasa (MacTex®)</text>
        </g>
      )}

      {type === 'geocells' && (
        <g>
          {/* Panal isométrico de geocelda */}
          <g stroke="#D95F18" strokeWidth="2" fill="#D95F18" fillOpacity="0.12">
            <polygon points="80,120 130,95 180,120 130,145" />
            <polygon points="180,120 230,95 280,120 230,145" />
            <polygon points="130,145 180,120 230,145 180,170" />
            <polygon points="230,145 280,120 330,145 280,170" />
          </g>
          <path d="M 80 120 L 80 155 L 130 180 L 180 155" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-slate-600 dark:text-slate-300" />
          <text x="46" y="55" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">
            Celdas HDPE perforadas · Confinamiento 3D
          </text>
          <text x="46" y="205" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-600 dark:text-slate-300">
            Relleno: grava, tierra vegetal o concreto
          </text>
        </g>
      )}

      {type === 'macmat' && (
        <g>
          {/* Talud */}
          <polygon points="40,55 340,195 40,195" fill="currentColor" className="text-amber-700/20" />
          {/* Manta 3D sobre talud */}
          <path d="M 40 50 L 345 192" stroke="#1F5E3B" strokeWidth="8" strokeOpacity="0.45" />
          <path d="M 40 50 L 345 192" stroke="#16A34A" strokeWidth="2" strokeDasharray="4 4" />
          {/* Pines en U */}
          <line x1="115" y1="78" x2="108" y2="98" stroke="#D95F18" strokeWidth="2.5" />
          <line x1="215" y1="124" x2="208" y2="144" stroke="#D95F18" strokeWidth="2.5" />
          {/* Gotas de lluvia frenadas */}
          <path d="M 160 45 L 160 72 M 235 80 L 235 107" stroke="#0284C7" strokeWidth="1.8" strokeDasharray="3 3" />
          <text x="155" y="50" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">
            Geomanta 3D MacMat® + Pines
          </text>
          <text x="54" y="176" fontSize="11" fill="#1F5E3B" className="font-mono-tech">
            Retención radicular antierosión
          </text>
        </g>
      )}

      {type === 'rockfall' && (
        <g>
          {/* Macizo rocoso */}
          <polygon points="40,35 125,35 200,195 40,195" fill="currentColor" className="text-stone-600/25" />
          {/* Cortina Steelgrid */}
          <line x1="128" y1="35" x2="208" y2="195" stroke="#D95F18" strokeWidth="3" strokeDasharray="6 3" />
          {/* Pernos de anclaje */}
          <line x1="140" y1="68" x2="102" y2="82" stroke="currentColor" strokeWidth="3" className="text-slate-700 dark:text-slate-200" />
          <line x1="168" y1="125" x2="130" y2="138" stroke="currentColor" strokeWidth="3" className="text-slate-700 dark:text-slate-200" />
          {/* Barrera dinámica al pie */}
          <line x1="275" y1="195" x2="275" y2="130" stroke="currentColor" strokeWidth="3.5" className="text-slate-800 dark:text-slate-100" />
          <line x1="275" y1="130" x2="325" y2="195" stroke="#D95F18" strokeWidth="2" />
          <line x1="40" y1="195" x2="365" y2="195" stroke="currentColor" strokeWidth="2" className="text-slate-600" />
          <text x="172" y="55" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">
            Malla anclada Steelgrid®
          </text>
          <text x="235" y="118" fontSize="11" fill="#D95F18" className="font-mono-tech">
            Barrera dinámica
          </text>
        </g>
      )}

      {type === 'marine' && (
        <g>
          {/* Oleaje marino */}
          <path d="M 20 130 Q 65 110 110 130 T 200 130 L 200 205 L 20 205 Z" fill="#0284C7" fillOpacity="0.22" />
          <path d="M 20 130 Q 65 110 110 130 T 200 130" fill="none" stroke="#0284C7" strokeWidth="2.5" />
          {/* Estructura costera con recubrimiento PoliMac */}
          <rect x="170" y="145" width="130" height="45" fill={`url(#hex-${type})`} stroke="#D95F18" strokeWidth="2.5" />
          <rect x="200" y="100" width="120" height="45" fill={`url(#hex-${type})`} stroke="#D95F18" strokeWidth="2.5" />
          <line x1="20" y1="190" x2="375" y2="190" stroke="currentColor" strokeWidth="2" className="text-slate-600" />
          <text x="35" y="65" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">
            Recubrimiento Galmac® + PoliMac® / PVC Marino
          </text>
        </g>
      )}

      {type === 'accessories' && (
        <g>
          {/* Anillo C */}
          <path d="M 110 95 A 32 32 0 1 1 110 145" fill="none" stroke="#D95F18" strokeWidth="8" strokeLinecap="round" />
          <text x="66" y="175" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">Grapa Anillo C</text>
          {/* Alambre espiral */}
          <path d="M 190 95 Q 210 75 230 95 T 270 95 T 310 95" fill="none" stroke="currentColor" strokeWidth="3.5" className="text-slate-700 dark:text-slate-200" />
          <text x="196" y="128" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">Cosido Galmac®/PVC</text>
          {/* Pin en U */}
          <path d="M 225 180 L 225 148 Q 225 140 235 140 Q 245 140 245 148 L 245 180" fill="none" stroke="#1F5E3B" strokeWidth="4" />
          <text x="262" y="168" fontSize="11" fill="currentColor" className="font-mono-tech text-slate-700 dark:text-slate-200">Pin de anclaje</text>
        </g>
      )}
    </svg>
  );
};

/**
 * VISUALIZADOR INTERACTIVO DE CORTE TRANSVERSAL
 * Permite explorar cada componente de un muro de gaviones con su filtro y protección al pie.
 */
interface CrossSectionPart {
  id: string;
  label: string;
  simpleDesc: string;
  techDesc: string;
  productRefId: string;
}

const CROSS_SECTION_PARTS: CrossSectionPart[] = [
  {
    id: 'malla',
    label: '1. Malla hexagonal doble torsión',
    simpleDesc: 'Jaula tejida de acero Galmac® (y PVC/PoliMac® si hay humedad o salitre). Si un alambre se corta, la caja no se desteje.',
    techDesc: 'Malla tipo 8×10 cm según ASTM A975 / EN 10223-3 con diafragmas internos cada 1.0 m y tirantes horizontales frontales.',
    productRefId: 'gaviones-caja',
  },
  {
    id: 'piedra',
    label: '2. Relleno de piedra angular dura',
    simpleDesc: 'Piedra sana y pesada (10–20 cm) acomodada para darle peso al muro dejando huecos naturales para que salga el agua.',
    techDesc: 'Agregado pétreo denso (γ ≈ 2.4–2.6 t/m³), libre de arcillas/lutitas expansivas, compactado manualmente en la cara vista (porosidad ~30%).',
    productRefId: 'gaviones-caja',
  },
  {
    id: 'geotextil',
    label: '3. Filtro Geotextil MacTex® en trasdós',
    simpleDesc: 'Tela filtrante detrás del muro: deja salir el agua de lluvia sin presión, pero retiene la tierra para que no se lave.',
    techDesc: 'Geotextil no tejido punzonado (típicamente ≥150–200 g/m²) que satisface criterios hidráulicos de retención y permeabilidad (ASTM D4751/D4491).',
    productRefId: 'geotextiles',
  },
  {
    id: 'colchoneta',
    label: '4. Delantal antisocavación (Colchoneta Reno®)',
    simpleDesc: 'Colchón delgado de piedra enterrado al pie del muro cuando hay un río o cañada, para que la corriente no excave debajo.',
    techDesc: 'Colchoneta Reno® flexible (0.23–0.30 m) anclada bajo el nivel de socavación general/local estimado del cauce.',
    productRefId: 'colchonetas-reno',
  },
  {
    id: 'relleno',
    label: '5. Relleno drenante y cuneta de coronación',
    simpleDesc: 'Tierra bien compactada detrás del muro y una zanjita arriba para desviar el agua superficial de lluvia.',
    techDesc: 'Material granular compactado por capas tras el geotextil + drenaje superficial superior para prevenir saturación excesiva.',
    productRefId: 'terramesh',
  },
];

export const InteractiveGabionCrossSection: React.FC<{
  readingLevel: ReadingLevel;
  onSelectProduct: (id: string) => void;
}> = ({ readingLevel, onSelectProduct }) => {
  const [activeId, setActiveId] = useState<string>('malla');
  const activePart = CROSS_SECTION_PARTS.find((p) => p.id === activeId) || CROSS_SECTION_PARTS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Zona Izquierda: Plano SVG Interactivo */}
      <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono-tech text-[var(--text-muted)]">
            Corte transversal interactivo · Haz clic o pasa el cursor por cada zona
          </span>
        </div>

        <svg
          viewBox="0 0 640 360"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Corte transversal interactivo de un muro de gaviones Maccaferri"
        >
          <defs>
            <pattern id="cross-hex" width="14" height="12" patternUnits="userSpaceOnUse">
              <path d="M 3 0 L 11 0 L 14 6 L 11 12 L 3 12 L 0 6 Z" fill="none" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.45" />
            </pattern>
          </defs>

          {/* Terreno natural trasero */}
          <polygon
            points="30,90 230,90 230,275 30,275"
            fill={activeId === 'relleno' ? 'rgba(217, 95, 24, 0.24)' : 'rgba(146, 64, 14, 0.14)'}
            stroke={activeId === 'relleno' ? '#D95F18' : 'transparent'}
            strokeWidth="2"
            className="cursor-pointer transition-colors"
            onMouseEnter={() => setActiveId('relleno')}
            onClick={() => setActiveId('relleno')}
          />

          {/* Agua en cauce al frente */}
          <path d="M 420 235 Q 480 227 540 235 T 620 235 L 620 275 L 420 275 Z" fill="rgba(14, 165, 233, 0.22)" />
          <path d="M 420 235 Q 480 227 540 235 T 620 235" fill="none" stroke="#0284C7" strokeWidth="2" />

          {/* Línea de terreno base */}
          <line x1="20" y1="275" x2="620" y2="275" stroke="currentColor" strokeWidth="2" className="text-slate-600 dark:text-slate-400" />

          {/* Geotextil MacTex trasdós */}
          <rect
            x="230"
            y="88"
            width="12"
            height="190"
            fill={activeId === 'geotextil' ? 'rgba(2, 132, 199, 0.45)' : 'rgba(2, 132, 199, 0.2)'}
            stroke="#0284C7"
            strokeWidth={activeId === 'geotextil' ? '3' : '2'}
            strokeDasharray="6 3"
            className="cursor-pointer transition-all"
            onMouseEnter={() => setActiveId('geotextil')}
            onClick={() => setActiveId('geotextil')}
          />

          {/* Módulos de Gaviones (Piedra + Malla) */}
          {[
            { x: 245, y: 215, w: 170, h: 60 },
            { x: 245, y: 155, w: 130, h: 60 },
            { x: 245, y: 95, w: 90, h: 60 },
          ].map((box, i) => (
            <g
              key={i}
              className="cursor-pointer"
              onMouseEnter={() => setActiveId(i === 1 ? 'piedra' : 'malla')}
              onClick={() => setActiveId(i === 1 ? 'piedra' : 'malla')}
            >
              <rect
                x={box.x}
                y={box.y}
                width={box.w}
                height={box.h}
                fill={
                  activeId === 'piedra'
                    ? 'rgba(217, 95, 24, 0.22)'
                    : 'rgba(100, 116, 139, 0.18)'
                }
              />
              <rect
                x={box.x}
                y={box.y}
                width={box.w}
                height={box.h}
                fill="url(#cross-hex)"
                stroke={activeId === 'malla' ? '#D95F18' : 'currentColor'}
                strokeWidth={activeId === 'malla' ? '3' : '2'}
                className="text-slate-700 dark:text-slate-200"
              />
            </g>
          ))}

          {/* Colchoneta Reno antisocavación */}
          <rect
            x="415"
            y="258"
            width="155"
            height="22"
            fill={activeId === 'colchoneta' ? 'rgba(217, 95, 24, 0.28)' : 'url(#cross-hex)'}
            stroke={activeId === 'colchoneta' ? '#D95F18' : 'currentColor'}
            strokeWidth={activeId === 'colchoneta' ? '3' : '2'}
            className="cursor-pointer text-slate-700 dark:text-slate-200"
            onMouseEnter={() => setActiveId('colchoneta')}
            onClick={() => setActiveId('colchoneta')}
          />

          {/* Flechas de drenaje */}
          <path d="M 155 150 L 275 150 M 268 145 L 276 150 L 268 155" fill="none" stroke="#0284C7" strokeWidth="2" />
          <path d="M 155 240 L 315 240 M 308 235 L 316 240 L 308 245" fill="none" stroke="#0284C7" strokeWidth="2" />

          {/* Puntos interactivos numerados */}
          {[
            { id: 'relleno', cx: 120, cy: 180, num: '5' },
            { id: 'geotextil', cx: 236, cy: 130, num: '3' },
            { id: 'piedra', cx: 305, cy: 185, num: '2' },
            { id: 'malla', cx: 290, cy: 125, num: '1' },
            { id: 'colchoneta', cx: 492, cy: 268, num: '4' },
          ].map((pt) => {
            const selected = activeId === pt.id;
            return (
              <g
                key={pt.id}
                className="cursor-pointer"
                onMouseEnter={() => setActiveId(pt.id)}
                onClick={() => setActiveId(pt.id)}
              >
                <circle
                  cx={pt.cx}
                  cy={pt.cy}
                  r={selected ? 15 : 13}
                  fill={selected ? '#D95F18' : '#141A21'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={pt.cx}
                  y={pt.cy + 4}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="#FFFFFF"
                  className="font-mono-tech"
                >
                  {pt.num}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Zona Derecha: Lista de partes y explicación */}
      <div className="lg:col-span-5 flex flex-col gap-3 justify-between">
        <div className="space-y-2">
          {CROSS_SECTION_PARTS.map((part) => {
            const isSelected = part.id === activeId;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => setActiveId(part.id)}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--accent-primary)]/10 border-[var(--accent-primary)] text-[var(--text-primary)]'
                    : 'bg-[var(--bg-surface)] border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)]'
                }`}
              >
                <div className="font-semibold text-sm">{part.label}</div>
              </button>
            );
          })}
        </div>

        <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-5">
          <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-1">
            {readingLevel === 'simple' ? 'Explicación simple' : 'Especificación técnica'}
          </div>
          <h4 className="font-display font-bold text-lg text-[var(--text-primary)] mb-2">
            {activePart.label}
          </h4>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
            {readingLevel === 'simple' ? activePart.simpleDesc : activePart.techDesc}
          </p>
          <button
            type="button"
            onClick={() => onSelectProduct(activePart.productRefId)}
            className="text-sm font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer"
          >
            Ver ficha completa del producto relacionado →
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * SIMULADOR "ANTES Y DESPUÉS"
 * Deslizador interactivo comparando talud/cauce sin protección vs. solución Maccaferri.
 */
export const BeforeAfterSlopeSimulator: React.FC = () => {
  const [sliderPos, setSliderPos] = useState<number>(52);

  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-5 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
            Simulador comparativo: Sin protección vs. Solución Maccaferri
          </h3>
          <p className="text-sm text-[var(--text-secondary)]">
            Desliza el control central para comparar un talud fluvial erosionado frente a un sistema combinado de gaviones, Colchoneta Reno® y revegetación.
          </p>
        </div>
        <div className="font-mono-tech text-xs text-[var(--text-muted)] shrink-0">
          Comparación: {sliderPos}% / {100 - sliderPos}%
        </div>
      </div>

      <div className="relative w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-alt)] select-none">
        {/* CAPA BASE: DESPUÉS (PROTEGIDO) */}
        <svg viewBox="0 0 800 360" className="w-full h-auto block" aria-label="Escenario protegido con solución Maccaferri">
          <rect width="800" height="360" fill="#E8F1F5" className="dark:fill-slate-900" />
          {/* Cielo y montaña */}
          <path d="M 0 110 Q 190 60 390 120 T 800 95 L 800 360 L 0 360 Z" fill="#1F5E3B" fillOpacity="0.16" />
          {/* Talud superior vegetado con MacMat / Green Terramesh */}
          <polygon points="0,70 300,150 300,275 0,275" fill="#1F5E3B" fillOpacity="0.35" />
          <path d="M 0 70 L 300 150" stroke="#16A34A" strokeWidth="6" />
          {/* Muro escalonado de gaviones */}
          <rect x="295" y="150" width="90" height="60" fill="#64748B" fillOpacity="0.45" stroke="#334155" strokeWidth="2" />
          <rect x="295" y="210" width="140" height="65" fill="#64748B" fillOpacity="0.55" stroke="#334155" strokeWidth="2" />
          {/* Colchoneta Reno en el cauce */}
          <rect x="435" y="255" width="220" height="22" fill="#475569" fillOpacity="0.5" stroke="#1E293B" strokeWidth="2" />
          {/* Río estable */}
          <path d="M 435 225 Q 525 218 615 225 T 800 225 L 800 360 L 0 360 L 0 275 L 435 275 Z" fill="#0284C7" fillOpacity="0.28" />
          {/* Etiqueta derecha */}
          <rect x="520" y="20" width="260" height="58" rx="6" fill="#0F172A" fillOpacity="0.82" />
          <text x="536" y="42" fontSize="13" fontWeight="700" fill="#34D399" className="font-display">
            CON SOLUCIÓN MACCAFERRI
          </text>
          <text x="536" y="62" fontSize="11" fill="#E2E8F0">
            Talud drenante, cauce protegido y suelo estable
          </text>
        </svg>

        {/* CAPA RECORTADA: ANTES (SIN PROTECCIÓN) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <svg viewBox="0 0 800 360" className="w-full h-auto block" aria-label="Escenario sin protección con erosión y socavación">
            <rect width="800" height="360" fill="#F3EFEA" className="dark:fill-slate-950" />
            {/* Talud deslavado y con cárcavas */}
            <path d="M 0 70 L 180 125 L 220 190 L 325 265 L 445 315 L 0 315 Z" fill="#92400E" fillOpacity="0.32" />
            <path d="M 80 95 L 145 170 M 145 120 L 210 215 M 195 160 L 265 255" stroke="#78350F" strokeWidth="4" strokeDasharray="6 4" />
            {/* Bloques caídos / erosión */}
            <circle cx="345" cy="285" r="14" fill="#78350F" fillOpacity="0.55" />
            <circle cx="380" cy="296" r="11" fill="#78350F" fillOpacity="0.5" />
            {/* Agua turbia socavando la orilla */}
            <path d="M 275 230 Q 410 215 540 232 T 800 228 L 800 360 L 0 360 L 0 310 L 325 295 Z" fill="#B45309" fillOpacity="0.35" />
            <path d="M 290 250 L 245 270" stroke="#DC2626" strokeWidth="3" />
            {/* Etiqueta izquierda */}
            <rect x="20" y="20" width="265" height="58" rx="6" fill="#7F1D1D" fillOpacity="0.88" />
            <text x="36" y="42" fontSize="13" fontWeight="700" fill="#FCA5A5" className="font-display">
              SIN PROTECCIÓN (EROSIÓN ACTIVA)
            </text>
            <text x="36" y="62" fontSize="11" fill="#FEE2E2">
              Cárcavas por lluvia y socavación de la orilla
            </text>
          </svg>
        </div>

        {/* Línea divisoria vertical */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[var(--accent-primary)] pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[var(--accent-primary)] text-white flex items-center justify-center shadow-md font-mono-tech text-xs font-bold">
            ↔
          </div>
        </div>
      </div>

      {/* Control deslizador accesible */}
      <div className="mt-4 flex items-center gap-4">
        <label htmlFor="before-after-slider" className="text-xs font-semibold text-[var(--text-secondary)] whitespace-nowrap">
          Deslizador visual
        </label>
        <input
          id="before-after-slider"
          type="range"
          min={5}
          max={95}
          value={sliderPos}
          onChange={(e) => setSliderPos(Number(e.target.value))}
          className="w-full accent-[var(--accent-primary)] cursor-pointer"
          aria-label="Comparar escenario sin protección versus solución Maccaferri"
        />
      </div>
    </div>
  );
};
