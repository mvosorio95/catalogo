import React, { useState } from 'react';
import { MapPin, ArrowUpRight, AlertTriangle } from 'lucide-react';
import { DR_TERRITORY_REGIONS, MACCAFERRI_PRODUCTS } from '../data/maccaferriCatalog';

interface DominicanMapSectionProps {
  onSelectProduct: (productId: string) => void;
}

export const DominicanMapSection: React.FC<DominicanMapSectionProps> = ({ onSelectProduct }) => {
  const [selectedId, setSelectedId] = useState<string>(DR_TERRITORY_REGIONS[0].id);
  const activeRegion =
    DR_TERRITORY_REGIONS.find((r) => r.id === selectedId) || DR_TERRITORY_REGIONS[0];

  return (
    <section id="territorio" className="py-16 md:py-20 border-b border-[var(--border-hairline)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-2">
            Soluciones para nuestro territorio
          </div>
          <h2 className="font-display text-2xl md:text-4xl font-bold text-[var(--text-primary)] tracking-tight mb-3">
            Ingeniería adaptada a los suelos, ríos y clima de República Dominicana
          </h2>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            Desde tormentas tropicales y crecidas de ríos como el Yaque del Norte, Yuna u Ozama hasta cortes montañosos y costas turísticas, explora cada zona del país para ver los retos típicos y qué soluciones aplican.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Mapa SVG interactivo de República Dominicana */}
          <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-5 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs font-mono-tech text-[var(--text-muted)]">
                Mapa ilustrativo de aplicaciones por región · Haz clic en un punto
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                Punts. marcadas = Ejemplos ilustrativos
              </span>
            </div>

            <div className="relative w-full overflow-hidden rounded-lg bg-[#E4EEF4] dark:bg-[#0D1A26] border border-[var(--border-hairline)]">
              <svg
                viewBox="0 0 800 460"
                className="w-full h-auto block"
                role="img"
                aria-label="Mapa interactivo de aplicaciones típicas Maccaferri en República Dominicana"
              >
                {/* Retícula cartográfica sutil */}
                <g stroke="currentColor" strokeOpacity="0.08" className="text-slate-600 dark:text-slate-400">
                  <line x1="0" y1="115" x2="800" y2="115" />
                  <line x1="0" y1="230" x2="800" y2="230" />
                  <line x1="0" y1="345" x2="800" y2="345" />
                  <line x1="200" y1="0" x2="200" y2="460" />
                  <line x1="400" y1="0" x2="400" y2="460" />
                  <line x1="600" y1="0" x2="600" y2="460" />
                </g>

                {/* Etiquetas marinas */}
                <text x="415" y="42" fontSize="12" fill="currentColor" className="font-mono-tech text-sky-700/70 dark:text-sky-300/60">
                  Océano Atlántico
                </text>
                <text x="355" y="420" fontSize="12" fill="currentColor" className="font-mono-tech text-sky-700/70 dark:text-sky-300/60">
                  Mar Caribe
                </text>

                {/* Silueta estilizada de República Dominicana */}
                <path
                  d="M 140 85 L 220 82 L 305 92 L 385 110 L 455 128 L 510 132 L 560 120 L 580 138 L 540 155 L 555 178 L 620 205 L 705 240 L 728 272 L 695 292 L 620 296 L 545 288 L 480 294 L 440 302 L 385 305 L 330 315 L 265 302 L 225 322 L 205 380 L 168 388 L 145 348 L 122 308 L 105 268 L 128 215 L 145 155 Z"
                  fill="currentColor"
                  className="text-emerald-800/18 dark:text-emerald-500/20"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                {/* Península de Samaná detalle */}
                <path
                  d="M 510 132 Q 545 116 576 128 Q 565 148 532 145"
                  fill="currentColor"
                  className="text-emerald-800/20 dark:text-emerald-500/20"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />

                {/* Trazo ilustrativo Cordillera Central y Ríos principales */}
                <path
                  d="M 190 165 Q 290 185 385 225"
                  fill="none"
                  stroke="#78350F"
                  strokeOpacity="0.35"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="10 8"
                />
                <path
                  d="M 285 168 Q 245 125 175 100"
                  fill="none"
                  stroke="#0284C7"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                />
                <path
                  d="M 355 182 Q 425 175 495 168"
                  fill="none"
                  stroke="#0284C7"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                />
                <path
                  d="M 442 232 Q 455 268 462 294"
                  fill="none"
                  stroke="#0284C7"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                />

                {/* Puntos interactivos de regiones */}
                {DR_TERRITORY_REGIONS.map((region) => {
                  const isActive = region.id === activeRegion.id;
                  return (
                    <g
                      key={region.id}
                      className="cursor-pointer group"
                      onClick={() => setSelectedId(region.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Seleccionar ${region.regionName}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(region.id);
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          cx={region.x}
                          cy={region.y}
                          r={22}
                          fill="#D95F18"
                          fillOpacity="0.22"
                        />
                      )}
                      <circle
                        cx={region.x}
                        cy={region.y}
                        r={isActive ? 11 : 8}
                        fill={isActive ? '#D95F18' : '#141A21'}
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                      />
                      <text
                        x={region.x}
                        y={region.y - 16}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight={isActive ? '700' : '500'}
                        fill="currentColor"
                        className="font-display text-slate-900 dark:text-slate-100 pointer-events-none"
                      >
                        {region.provinceExamples.split(',')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selector rápido en botones debajo del mapa para móvil/teclado */}
            <div className="mt-4 flex flex-wrap gap-2">
              {DR_TERRITORY_REGIONS.map((region) => (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setSelectedId(region.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    region.id === activeRegion.id
                      ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                      : 'bg-[var(--bg-surface-alt)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {region.provinceExamples.split(',')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Tarjeta de detalle de la región seleccionada */}
          <div className="lg:col-span-5 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-2">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                <span>{activeRegion.provinceExamples}</span>
                <span aria-hidden="true">·</span>
                <span>Ejemplo ilustrativo</span>
              </div>

              <h3 className="font-display text-xl md:text-2xl font-bold text-[var(--text-primary)] mb-4">
                {activeRegion.regionName}
              </h3>

              <div className="space-y-4">
                <div>
                  <div className="text-xs font-semibold text-[var(--text-muted)] mb-1">
                    Problema frecuente en obra
                  </div>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                    {activeRegion.commonProblem}
                  </p>
                </div>

                <div>
                  <div className="text-xs font-semibold text-[var(--text-muted)] mb-1">
                    Condición climática / geotécnica típica
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {activeRegion.climateOrSoilNote}
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-primary)] mb-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Aplicación ilustrativa recomendada</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {activeRegion.illustrativeExample}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--border-hairline)]">
              <div className="text-xs font-semibold text-[var(--text-muted)] mb-2.5">
                Líneas Maccaferri aplicables (clic para ver ficha)
              </div>
              <div className="flex flex-wrap gap-2">
                {activeRegion.recommendedProductIds.map((pid) => {
                  const prod = MACCAFERRI_PRODUCTS.find((p) => p.id === pid);
                  if (!prod) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => onSelectProduct(pid)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[var(--bg-surface-alt)] hover:bg-[var(--accent-primary)] hover:text-white text-[var(--text-primary)] border border-[var(--border-hairline)] transition-colors cursor-pointer"
                    >
                      <span>{prod.commercialName.split('(')[0].trim()}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
