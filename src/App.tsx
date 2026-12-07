import { useEffect, useState } from 'react';
import {
  Sun,
  Moon,
  Presentation,
  BookOpen,
  FileSpreadsheet,
  ArrowDownRight,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { DISTRIBUTOR_CONFIG, ReadingLevel } from './data/maccaferriCatalog';
import { DominicanMapSection } from './components/DominicanMapSection';
import {
  ProductCatalogSection,
  SolutionSelectorSection,
} from './components/ProductCatalogSection';
import {
  BeforeAfterSlopeSimulator,
  InteractiveGabionCrossSection,
} from './components/EngineeringDiagrams';
import { EngineeringToolsSection } from './components/EngineeringToolsSection';
import { TrainingAndConversionSection } from './components/TrainingAndConversionSection';
import { PresentationMode } from './components/PresentationMode';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [readingLevel, setReadingLevel] = useState<ReadingLevel>('simple');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [preselectedQuoteProduct, setPreselectedQuoteProduct] = useState<string>('');
  const [presentationOpen, setPresentationOpen] = useState<boolean>(false);

  // Sincronizar clase .dark en <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const scrollToQuote = (productName?: string) => {
    if (productName) {
      setPreselectedQuoteProduct(productName);
    }
    const el = document.getElementById('contacto-cotizacion');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors">
      {/* =====================================================================
          BARRA DE NAVEGACIÓN SUPERIOR (ESTRICTAMENTE 3 ZONAS)
          ===================================================================== */}
      <header className="sticky top-0 z-40 h-14 bg-[var(--bg-surface)]/95 backdrop-blur-sm border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zona 1: Wordmark limpio de una sola línea */}
          <a
            href="#inicio"
            className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0"
          >
            Maccaferri RD
          </a>

          {/* Zona 2: 5 enlaces concisos de una sola línea */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text-secondary)]"
          >
            <a
              href="#territorio"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Territorio
            </a>
            <a
              href="#catalogo"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Catálogo
            </a>
            <a
              href="#visualizador"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Visualizador
            </a>
            <a
              href="#herramientas"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Herramientas
            </a>
            <a
              href="#preguntas"
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Preguntas
            </a>
          </nav>

          {/* Zona 3: 1 acción primaria */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToQuote()}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cotizar
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          1. HERO + BARRA DE TRABAJO (MODO PRESENTACIÓN, TEMA, LECTURA)
          ===================================================================== */}
      <section
        id="inicio"
        className="relative overflow-hidden border-b border-[var(--border-hairline)]"
      >
        {/* Animación sutil de malla hexagonal de doble torsión en SVG */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] dark:opacity-[0.09] overflow-hidden"
        >
          <svg className="w-[120%] h-[120%] animate-mesh-subtle" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-hex-mesh" width="36" height="32" patternUnits="userSpaceOnUse">
                <path
                  d="M 9 0 L 27 0 L 36 16 L 27 32 L 9 32 L 0 16 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-hex-mesh)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 md:pb-20">
          {/* Barra de controles de trabajo: Nivel de lectura + Modo claro/oscuro + Modo presentación */}
          <div className="mb-10 p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[var(--text-muted)] px-2">
                Nivel de lectura:
              </span>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)]">
                <button
                  type="button"
                  onClick={() => setReadingLevel('simple')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    readingLevel === 'simple'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Resumen simple</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReadingLevel('tecnico')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    readingLevel === 'tecnico'
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Ficha técnica</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDarkMode((d) => !d)}
                aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-alt)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span>{darkMode ? 'Modo claro' : 'Modo oscuro'}</span>
              </button>

              <button
                type="button"
                onClick={() => setPresentationOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[var(--text-primary)] text-[var(--bg-surface)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Presentation className="w-3.5 h-3.5" />
                <span>Modo presentación</span>
              </button>
            </div>
          </div>

          {/* Grid Hero 2 columnas equilibradas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-3">
                Ingeniería geotécnica, hidráulica y control de erosión · República Dominicana
              </div>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.6rem)] font-bold tracking-tight text-[var(--text-primary)] leading-[1.08] mb-5">
                Soluciones Maccaferri explicadas con claridad técnica para obras en RD
              </h1>
              <p className="text-base md:text-lg text-[var(--text-secondary)] leading-relaxed mb-8 max-w-2xl">
                Guía interactiva de presentación y capacitación sobre gaviones, Colchonetas Reno®, Terramesh®, geomallas, geotextiles y protección de taludes frente a lluvias tropicales, ríos y suelos complejos.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#catalogo"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explorar productos</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => scrollToQuote()}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Solicitar cotización</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface-alt)] relative">
                <img
                  src="/src/assets/images/hero_gabion_retaining_wall_1796647792409.jpg"
                  alt="Muro de contención escalonado con gaviones Maccaferri en talud de carretera tropical"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white">
                  <div className="text-xs font-mono-tech text-amber-300 mb-0.5">
                    Referencia visual ilustrativa · Reemplazar con foto real en RD
                  </div>
                  <div className="text-sm font-medium">
                    Contención escalonada permeable en talud vial de montaña
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Franja de 4 pilares técnicos debajo del hero */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
              <div className="font-mono-tech text-xl font-bold text-[var(--accent-primary)]">
                Desde 1879
              </div>
              <div className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                Trayectoria global en estructuras de doble torsión y geotecnia
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
              <div className="font-mono-tech text-xl font-bold text-[var(--text-primary)]">
                11 líneas
              </div>
              <div className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                Catálogo completo con lectura simple y ficha técnica
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
              <div className="font-mono-tech text-xl font-bold text-[var(--text-primary)]">
                ASTM / EN
              </div>
              <div className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                Especificaciones alineadas a normas internacionales de ensayo
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
              <div className="font-mono-tech text-xl font-bold text-[var(--text-primary)]">
                100% Drenante
              </div>
              <div className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                Sistemas flexibles pensados para huracanes y zona sísmica
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. ¿QUIÉN ES MACCAFERRI? Y ROL DEL DISTRIBUIDOR EN RD
          ===================================================================== */}
      <section id="quienes-somos" className="py-16 md:py-20 border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-mono-tech text-[var(--accent-primary)]">
                Respaldo técnico e historia
              </div>
              <h2 className="font-display text-2xl md:text-4xl font-bold text-[var(--text-primary)] tracking-tight">
                ¿Quién es Maccaferri y cuál es nuestro rol en República Dominicana?
              </h2>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                Officine Maccaferri nace en Italia en 1879 y desarrolla soluciones de ingeniería civil, geotécnica y ambiental en más de 100 países. Fue pionera en el uso de malla metálica hexagonal de doble torsión para gaviones modernos y hoy integra geosintéticos, sistemas de suelo reforzado y barreras contra caída de rocas.
              </p>
              <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                En República Dominicana, el distribuidor local acerca estos sistemas certificados a constructoras, ingenieros, arquitectos, ayuntamientos, hoteles, proyectos mineros y fincas agrícolas, brindando orientación preliminar de cubicación, verificación de disponibilidad y enlace técnico para diseños especializados.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <div className="p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
                <div className="flex items-center gap-2 font-display font-bold text-sm text-[var(--text-primary)] mb-2">
                  <ShieldCheck className="w-4 h-4 text-[var(--accent-primary)]" />
                  <span>Respaldo técnico transparente</span>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Acompañamos la selección del producto correcto según el suelo y clima dominicano, recordando siempre que el cálculo estructural definitivo corresponde a un ingeniero calificado.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
                <div className="flex items-center gap-2 font-display font-bold text-sm text-[var(--text-primary)] mb-2">
                  <Building2 className="w-4 h-4 text-[var(--accent-primary)]" />
                  <span>Distribuidor / Representante en RD</span>
                </div>
                <p className="text-sm font-medium text-[var(--text-primary)] mb-1">
                  {DISTRIBUTOR_CONFIG.companyName}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {DISTRIBUTOR_CONFIG.catalogVersionNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. SOLUCIONES PARA NUESTRO TERRITORIO + MAPA INTERACTIVO DE RD
          ===================================================================== */}
      <DominicanMapSection onSelectProduct={(id) => setSelectedProductId(id)} />

      {/* =====================================================================
          4. SELECTOR INTELIGENTE DE SOLUCIONES
          ===================================================================== */}
      <SolutionSelectorSection onSelectProduct={(id) => setSelectedProductId(id)} />

      {/* =====================================================================
          5. CATÁLOGO INTERACTIVO DE PRODUCTOS (11 LÍNEAS + FICHA MODAL)
          ===================================================================== */}
      <ProductCatalogSection
        readingLevel={readingLevel}
        onChangeReadingLevel={setReadingLevel}
        selectedProductId={selectedProductId}
        onSelectProduct={setSelectedProductId}
        onRequestQuoteForProduct={(name) => scrollToQuote(name)}
      />

      {/* =====================================================================
          6. VISUALIZADOR INTERACTIVO DE CORTE TRANSVERSAL
          ===================================================================== */}
      <section id="visualizador" className="py-16 md:py-20 border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="max-w-3xl mb-8">
              <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-2">
                Anatomía de la solución
              </div>
              <h2 className="font-display text-2xl md:text-4xl font-bold text-[var(--text-primary)] tracking-tight mb-3">
                Visualizador interactivo: cómo trabaja un muro de gaviones por dentro
              </h2>
              <p className="text-base text-[var(--text-secondary)]">
                Un gavión bien construido no es solo piedra dentro de alambre. Explora cada componente del corte transversal para entender por qué funciona y dura décadas.
              </p>
            </div>

            <InteractiveGabionCrossSection
              readingLevel={readingLevel}
              onSelectProduct={(id) => setSelectedProductId(id)}
            />
          </div>

          {/* =================================================================
              7. SIMULADOR "ANTES Y DESPUÉS"
              ================================================================= */}
          <BeforeAfterSlopeSimulator />
        </div>
      </section>

      {/* =====================================================================
          8, 9 y 10. CÓMO SE INSTALA + CALCULADORAS + COMPARADOR
          ===================================================================== */}
      <EngineeringToolsSection readingLevel={readingLevel} />

      {/* =====================================================================
          11, 12, 13, 14 y 15. PROYECTOS, FAQ, QUIZ, DESCARGAS Y COTIZACIÓN
          ===================================================================== */}
      <TrainingAndConversionSection
        readingLevel={readingLevel}
        preselectedProduct={preselectedQuoteProduct}
      />

      {/* =====================================================================
          16. PIE DE PÁGINA
          ===================================================================== */}
      <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-hairline)] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="font-display font-bold text-lg text-[var(--text-primary)]">
                Maccaferri República Dominicana
              </div>
              <div className="text-xs text-[var(--text-secondary)] mt-1">
                {DISTRIBUTOR_CONFIG.companyName} · {DISTRIBUTOR_CONFIG.address}
              </div>
            </div>

            <div className="flex flex-wrap gap-5 text-xs font-medium text-[var(--text-secondary)]">
              <a href="#territorio" className="hover:text-[var(--text-primary)]">
                Territorio RD
              </a>
              <a href="#catalogo" className="hover:text-[var(--text-primary)]">
                Catálogo
              </a>
              <a href="#herramientas" className="hover:text-[var(--text-primary)]">
                Calculadoras
              </a>
              <a href="#quiz" className="hover:text-[var(--text-primary)]">
                Quiz
              </a>
              <a href="#contacto-cotizacion" className="hover:text-[var(--text-primary)]">
                Cotizar
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--border-hairline)] text-xs text-[var(--text-muted)] space-y-2 leading-relaxed">
            <p>
              <strong>Aviso técnico y legal:</strong> La información, estimaciones de calculadoras y ejemplos ilustrativos tienen fines educativos y de presentación comercial preliminar. Todo proyecto definitivo de contención, hidráulica o estabilización requiere estudio geotécnico/hidráulico y diseño estructural realizado por un ingeniero civil calificado.
            </p>
            <p>
              Marcas registradas como Maccaferri®, Reno Mattress®, Terramesh®, Green Terramesh®, MacGrid®, ParaGrid®, ParaLink®, MacTex®, MacWeb®, MacMat®, Steelgrid®, Galmac® y PoliMac® pertenecen a Officine Maccaferri S.p.A. / Grupo Maccaferri. Verificar disponibilidad local de líneas y medidas con el catálogo vigente en República Dominicana.
            </p>
          </div>
        </div>
      </footer>

      {/* MODO PRESENTACIÓN EN PANTALLA COMPLETA */}
      <PresentationMode
        isOpen={presentationOpen}
        onClose={() => setPresentationOpen(false)}
        readingLevel={readingLevel}
        onChangeReadingLevel={setReadingLevel}
        onGoToQuote={(prodName) => scrollToQuote(prodName)}
      />
    </div>
  );
}
