import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Calculator, AlertTriangle, Scale } from 'lucide-react';
import { MACCAFERRI_PRODUCTS, ReadingLevel } from '../data/maccaferriCatalog';

const INSTALL_TIMELINE_STEPS = [
  {
    step: 1,
    title: 'Replanteo y preparación del terreno',
    simple: 'Se limpia la zona, se excava hasta suelo firme y se nivela bien la base antes de armar nada.',
    tech: 'Excavación a cota de cimentación, verificación de capacidad portante del suelo y colocación de lecho nivelador.',
  },
  {
    step: 2,
    title: 'Despliegue y cosido de módulos',
    simple: 'Se abren los paquetes planos en el suelo, se levantan los paneles y se cosen las esquinas con alambre o grapas certificadas.',
    tech: 'Armado de cajas eliminando dobleces, uniendo aristas y diafragmas con anillos C o alambre de amarre según ASTM A975.',
  },
  {
    step: 3,
    title: 'Colocación del filtro geotextil MacTex®',
    simple: 'Se tiende la tela filtrante detrás o debajo de las cajas para que salga el agua sin que se escape la tierra.',
    tech: 'Instalación del geotextil no tejido en el trasdós con traslapes de 30–50 cm cumpliendo función de filtración y separación.',
  },
  {
    step: 4,
    title: 'Llenado con piedra y colocación de tirantes',
    simple: 'Se llena con piedra sana en capas, poniendo alambres tirantes por dentro para que el frente quede derecho.',
    tech: 'Llenado en tercios (0.33 m), acomodo manual frontal y colocación de tirantes horizontales en celdas vistas.',
  },
  {
    step: 5,
    title: 'Cierre, cosido de tapa y relleno compactado',
    simple: 'Se cierra bien tensa la tapa superior y se compacta la tierra detrás del muro hasta terminar.',
    tech: 'Cosido continuo de tapa a bordes y diafragmas, seguido de compactación controlada del relleno granular posterior.',
  },
];

export const EngineeringToolsSection: React.FC<{ readingLevel: ReadingLevel }> = ({
  readingLevel,
}) => {
  // Línea de tiempo animada
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  React.useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev >= INSTALL_TIMELINE_STEPS.length ? 1 : prev + 1));
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  // Calculadora 1: Gaviones
  const [wallLength, setWallLength] = useState<number>(20);
  const [wallHeight, setWallHeight] = useState<number>(2);
  const [wallWidth, setWallWidth] = useState<number>(1);
  const [unitSize, setUnitSize] = useState<'2x1x1' | '3x1x1' | '2x1x0.5'>('2x1x1');

  const unitVolume = unitSize === '2x1x1' ? 2 : unitSize === '3x1x1' ? 3 : 1;
  const totalWallVolume = Math.max(0, wallLength * wallHeight * wallWidth);
  const estimatedUnits = Math.ceil(totalWallVolume / unitVolume);
  // Aproximación referencial de piedra (considerando acomodo en obra ~1.05x volumen neto de caja; validar en sitio)
  const estimatedStoneM3 = +(totalWallVolume * 1.05).toFixed(1);
  // Referencia aproximada de geotextil trasero (altura * largo * 1.15 por traslapes)
  const estimatedGeotextileM2 = +(wallLength * (wallHeight + 0.5) * 1.15).toFixed(1);

  // Calculadora 2: Área (Colchonetas / Geomallas / Geotextiles)
  const [areaProduct, setAreaProduct] = useState<'reno' | 'geomalla' | 'geotextil' | 'macmat'>('reno');
  const [areaLength, setAreaLength] = useState<number>(30);
  const [areaWidth, setAreaWidth] = useState<number>(6);
  const [slopeAngle, setSlopeAngle] = useState<number>(15);

  const netSurfaceM2 = Math.max(0, areaLength * areaWidth);
  const overlapFactor = areaProduct === 'reno' ? 1.0 : areaProduct === 'macmat' ? 1.08 : 1.12;
  const grossAreaM2 = +(netSurfaceM2 * overlapFactor).toFixed(1);
  const renoThickness = 0.23; // Espesor medio ilustrativo
  const renoStoneM3 = +(netSurfaceM2 * renoThickness * 1.05).toFixed(1);
  const renoUnitsApprox = Math.ceil(netSurfaceM2 / 12); // Módulo ref. 6x2m = 12 m²

  const currentStepData =
    INSTALL_TIMELINE_STEPS.find((s) => s.step === activeStep) || INSTALL_TIMELINE_STEPS[0];

  return (
    <section id="herramientas" className="py-16 md:py-20 border-b border-[var(--border-hairline)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 1. LÍNEA DE TIEMPO ANIMADA DE INSTALACIÓN */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-2">
                Cómo se instala en obra
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                Secuencia constructiva estándar (ejemplo en muro de gaviones)
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-white cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pausar secuencia' : 'Reproducir secuencia'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStep(1);
                }}
                aria-label="Reiniciar secuencia"
                className="p-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-5 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-6">
              {INSTALL_TIMELINE_STEPS.map((st) => {
                const active = st.step === activeStep;
                const passed = st.step < activeStep;
                return (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStep(st.step);
                    }}
                    className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-primary)]/10 border-[var(--accent-primary)]'
                        : passed
                        ? 'bg-[var(--bg-surface-alt)] border-[var(--accent-green)]/40'
                        : 'bg-[var(--bg-surface-alt)] border-[var(--border-hairline)]'
                    }`}
                  >
                    <div className="font-mono-tech text-xs font-semibold text-[var(--accent-primary)] mb-1">
                      0{st.step}
                    </div>
                    <div className="font-display font-semibold text-xs sm:text-sm text-[var(--text-primary)] leading-snug">
                      {st.title}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-5 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono-tech text-[var(--text-muted)] mb-1">
                  Paso 0{currentStepData.step} de 05 ·{' '}
                  {readingLevel === 'simple' ? 'Explicación práctica' : 'Criterio técnico'}
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-1">
                  {currentStepData.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                  {readingLevel === 'simple' ? currentStepData.simple : currentStepData.tech}
                </p>
              </div>
              <div className="font-mono-tech text-2xl font-bold text-[var(--accent-primary)] shrink-0">
                0{currentStepData.step} / 05
              </div>
            </div>
          </div>
        </div>

        {/* 2. CALCULADORAS PRELIMINARES */}
        <div>
          <div className="max-w-3xl mb-6">
            <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-2">
              Calculadoras preliminares de obra
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-tight mb-2">
              Estima cantidades aproximadas para tu presupuesto inicial
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Útil en reuniones preliminares para dimensionar órdenes de magnitud antes de pasar a planos de ingeniería.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] mb-6 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
              <strong>Advertencia técnica obligatoria:</strong> Estos cálculos son estimaciones geométricas preliminares de cubicación. El diseño estructural definitivo, factor de seguridad y estabilidad geotécnica deben ser realizados por un ingeniero civil o geotécnico calificado.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Calculadora de Gaviones */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6">
              <div className="flex items-center gap-2 font-display font-bold text-lg text-[var(--text-primary)] mb-4">
                <Calculator className="w-5 h-5 text-[var(--accent-primary)]" />
                <span>Calculadora de cantidad de gaviones</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-5">
                <div>
                  <label htmlFor="calc-largo" className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                    Largo del muro (m)
                  </label>
                  <input
                    id="calc-largo"
                    type="number"
                    min={1}
                    max={500}
                    value={wallLength}
                    onChange={(e) => setWallLength(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 text-sm font-mono-tech rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label htmlFor="calc-alto" className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                    Alto promedio (m)
                  </label>
                  <input
                    id="calc-alto"
                    type="number"
                    min={0.5}
                    max={12}
                    step={0.5}
                    value={wallHeight}
                    onChange={(e) => setWallHeight(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 text-sm font-mono-tech rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label htmlFor="calc-ancho" className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                    Espesor / ancho promedio (m)
                  </label>
                  <input
                    id="calc-ancho"
                    type="number"
                    min={0.5}
                    max={6}
                    step={0.5}
                    value={wallWidth}
                    onChange={(e) => setWallWidth(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 text-sm font-mono-tech rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label htmlFor="calc-modulo" className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                    Módulo de referencia
                  </label>
                  <select
                    id="calc-modulo"
                    value={unitSize}
                    onChange={(e) => setUnitSize(e.target.value as '2x1x1' | '3x1x1' | '2x1x0.5')}
                    className="w-full px-3 py-2 text-xs font-mono-tech rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                  >
                    <option value="2x1x1">2.0 × 1.0 × 1.0 m (2 m³)</option>
                    <option value="3x1x1">3.0 × 1.0 × 1.0 m (3 m³)</option>
                    <option value="2x1x0.5">2.0 × 1.0 × 0.5 m (1 m³)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[var(--border-hairline)]">
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Cajas aprox.</div>
                  <div className="font-mono-tech text-xl font-bold text-[var(--accent-primary)]">
                    {estimatedUnits} uds
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Piedra aprox. (+5%)</div>
                  <div className="font-mono-tech text-xl font-bold text-[var(--text-primary)]">
                    {estimatedStoneM3} m³
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Geotextil trasdós</div>
                  <div className="font-mono-tech text-xl font-bold text-[var(--text-primary)]">
                    {estimatedGeotextileM2} m²
                  </div>
                </div>
              </div>
            </div>

            {/* Calculadora de Área (Colchonetas, Geomallas, Geotextiles, MacMat) */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6">
              <div className="flex items-center gap-2 font-display font-bold text-lg text-[var(--text-primary)] mb-4">
                <Calculator className="w-5 h-5 text-[var(--accent-primary)]" />
                <span>Calculadora de área (Colchonetas / Geosintéticos)</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="col-span-2 sm:col-span-1">
                  <label htmlFor="calc-area-prod" className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                    Línea a estimar
                  </label>
                  <select
                    id="calc-area-prod"
                    value={areaProduct}
                    onChange={(e) =>
                      setAreaProduct(e.target.value as 'reno' | 'geomalla' | 'geotextil' | 'macmat')
                    }
                    className="w-full px-3 py-2 text-xs font-medium rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                  >
                    <option value="reno">Colchonetas Reno® (0.23 m ref.)</option>
                    <option value="geomalla">Geomallas MacGrid® / ParaGrid®</option>
                    <option value="geotextil">Geotextiles MacTex®</option>
                    <option value="macmat">Manta antierosión MacMat®</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="calc-area-pend" className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                    Inclinación ref. (°)
                  </label>
                  <input
                    id="calc-area-pend"
                    type="number"
                    min={0}
                    max={75}
                    value={slopeAngle}
                    onChange={(e) => setSlopeAngle(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 text-sm font-mono-tech rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label htmlFor="calc-area-largo" className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                    Largo de tramo (m)
                  </label>
                  <input
                    id="calc-area-largo"
                    type="number"
                    min={1}
                    max={1000}
                    value={areaLength}
                    onChange={(e) => setAreaLength(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 text-sm font-mono-tech rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                  />
                </div>
                <div>
                  <label htmlFor="calc-area-ancho" className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                    Ancho / desarrollo talud (m)
                  </label>
                  <input
                    id="calc-area-ancho"
                    type="number"
                    min={1}
                    max={200}
                    value={areaWidth}
                    onChange={(e) => setAreaWidth(Math.max(0, Number(e.target.value)))}
                    className="w-full px-3 py-2 text-sm font-mono-tech rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[var(--border-hairline)]">
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Área neta</div>
                  <div className="font-mono-tech text-xl font-bold text-[var(--text-primary)]">
                    {netSurfaceM2} m²
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">
                    {areaProduct === 'reno' ? 'Módulos 6×2 m ref.' : 'Con traslape ref.'}
                  </div>
                  <div className="font-mono-tech text-xl font-bold text-[var(--accent-primary)]">
                    {areaProduct === 'reno' ? `${renoUnitsApprox} uds` : `${grossAreaM2} m²`}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">
                    {areaProduct === 'reno' ? 'Piedra aprox.' : 'Sobrematerial traslape'}
                  </div>
                  <div className="font-mono-tech text-xl font-bold text-[var(--text-primary)]">
                    {areaProduct === 'reno'
                      ? `${renoStoneM3} m³`
                      : `${Math.round((overlapFactor - 1) * 100)}%`}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. COMPARADOR VISUAL: GAVIONES VS CONCRETO VS ESCOLLERA */}
        <div id="comparador">
          <div className="max-w-3xl mb-6">
            <div className="flex items-center gap-2 text-xs font-mono-tech text-[var(--accent-primary)] mb-2">
              <Scale className="w-4 h-4" />
              <span>Comparador de alternativas constructivas</span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-tight mb-2">
              Gaviones Maccaferri vs. Muro de Concreto vs. Escollera Suelta
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Comparativa técnica equilibrada (el desempeño final depende del diseño y condiciones reales de cada sitio).
            </p>
          </div>

          <div className="overflow-x-auto bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--bg-surface-alt)] text-xs font-semibold text-[var(--text-muted)]">
                <tr>
                  <th className="px-5 py-3.5">Criterio de ingeniería</th>
                  <th className="px-5 py-3.5 text-[var(--accent-primary)]">Gaviones / Colchonetas Maccaferri</th>
                  <th className="px-5 py-3.5">Muro de Concreto Armado</th>
                  <th className="px-5 py-3.5">Escollera (Roca Suelta)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                <tr>
                  <td className="px-5 py-4 font-semibold text-[var(--text-primary)]">Costo relativo típico</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Medio–bajo (aprovecha piedra local y sin formaleta compleja)</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Alto (acero de refuerzo, hormigón, formaleta y cimentación profunda)</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Variable (caro si no hay cantera de bloques grandes cerca)</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-[var(--text-primary)]">Rapidez de puesta en obra</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Rápida y modular; trabaja de inmediato sin esperar curado</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Más lenta (armado de hierro, encofrado, vaciado y tiempo de fraguado)</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Rápida con maquinaria pesada si la roca ya está disponible</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-[var(--text-primary)]">Flexibilidad (asentamientos y sismos)</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Alta: se deforma gradualmente sin perder estabilidad monolítica</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Rígido: asentamientos diferenciales generan grietas o fracturas</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Media: las rocas sueltas pueden rodar o separarse ante corrientes extremas</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-[var(--text-primary)]">Drenaje / Presión hidrostática</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Permeable 100% en toda la cara (sin acumulación de presión de agua)</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Impermeable: depende de lloraderos que pueden taponarse</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Muy permeable (requiere filtro geotextil pesado debajo)</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-[var(--text-primary)]">Impacto ambiental e integración</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Bajo impacto; permite vegetación natural entre piedras o Green Terramesh®</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Mayor huella de carbono (cemento) y barrera visual gris artificial</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Natural, pero ocupa mucho espacio y requiere gran tamaño de piedra</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-[var(--text-primary)]">Cuándo preferir la otra opción</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Ideal en cauces, suelos deformables y zonas con piedra disponible</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Preferible cuando no hay ancho de base disponible en zona urbana densa</td>
                  <td className="px-5 py-4 text-[var(--text-secondary)]">Preferible en rompeolas oceánicos de altísima energía de oleaje</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Nota: Para muros de gran altura con espacio posterior, considere además el Sistema Terramesh®, detallado en el catálogo superior ({MACCAFERRI_PRODUCTS[2].commercialName}).
          </p>
        </div>
      </div>
    </section>
  );
};
