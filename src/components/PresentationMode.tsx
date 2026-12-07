import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Eye,
  EyeOff,
  List,
  BookOpen,
  FileSpreadsheet,
} from 'lucide-react';
import {
  DISTRIBUTOR_CONFIG,
  MACCAFERRI_PRODUCTS,
  ReadingLevel,
} from '../data/maccaferriCatalog';
import { ProductSchematicSVG } from './EngineeringDiagrams';

interface PresentationModeProps {
  isOpen: boolean;
  onClose: () => void;
  readingLevel: ReadingLevel;
  onChangeReadingLevel: (level: ReadingLevel) => void;
  onGoToQuote: (productName: string) => void;
}

interface SlideItem {
  id: string;
  label: string;
  type: 'cover' | 'product' | 'closing';
  productIndex?: number;
}

export const PresentationMode: React.FC<PresentationModeProps> = ({
  isOpen,
  onClose,
  readingLevel,
  onChangeReadingLevel,
  onGoToQuote,
}) => {
  const slides: SlideItem[] = useMemo(() => {
    const productSlides: SlideItem[] = MACCAFERRI_PRODUCTS.map((p, idx) => ({
      id: p.id,
      label: `${idx + 1}. ${p.commercialName.split('(')[0].trim()}`,
      type: 'product',
      productIndex: idx,
    }));
    return [
      { id: 'portada', label: '0. Portada y respaldo Maccaferri', type: 'cover' },
      ...productSlides,
      { id: 'cierre', label: '12. Cierre y cotización', type: 'closing' },
    ];
  }, []);

  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [showSellerNotes, setShowSellerNotes] = useState<boolean>(false);
  const [showIndex, setShowIndex] = useState<boolean>(true);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setSlideIdx((prev) => Math.min(slides.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setSlideIdx((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, slides.length, onClose]);

  if (!isOpen) return null;

  const currentSlide = slides[slideIdx];
  const activeProduct =
    currentSlide.type === 'product' && currentSlide.productIndex !== undefined
      ? MACCAFERRI_PRODUCTS[currentSlide.productIndex]
      : null;

  const productData = activeProduct
    ? readingLevel === 'simple'
      ? activeProduct.simple
      : activeProduct.technical
    : null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Modo presentación para reuniones con clientes"
      onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchStartX === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX;
        if (delta < -60) setSlideIdx((p) => Math.min(slides.length - 1, p + 1));
        if (delta > 60) setSlideIdx((p) => Math.max(0, p - 1));
        setTouchStartX(null);
      }}
    >
      {/* Barra superior minimalista de presentación */}
      <div className="h-14 px-4 sm:px-6 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setShowIndex((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface-alt)] cursor-pointer"
          >
            <List className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Índice</span>
          </button>
          <span className="font-display font-bold text-sm sm:text-base truncate">
            Presentación Maccaferri RD
          </span>
          <span className="font-mono-tech text-xs text-[var(--text-muted)] shrink-0">
            {slideIdx + 1} / {slides.length}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Nivel de lectura en presentación */}
          <div className="hidden md:flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => onChangeReadingLevel('simple')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                readingLevel === 'simple'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <BookOpen className="w-3 h-3" />
              <span>Simple</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeReadingLevel('tecnico')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                readingLevel === 'tecnico'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <FileSpreadsheet className="w-3 h-3" />
              <span>Técnico</span>
            </button>
          </div>

          {/* Toggle Notas del vendedor */}
          <button
            type="button"
            onClick={() => setShowSellerNotes((s) => !s)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer ${
              showSellerNotes
                ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                : 'bg-[var(--bg-surface-alt)] text-[var(--text-primary)] border-[var(--border-hairline)]'
            }`}
          >
            {showSellerNotes ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>Notas vendedor</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Salir de modo presentación"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-[var(--border-hairline)] hover:bg-[var(--bg-surface-alt)] cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Salir</span>
          </button>
        </div>
      </div>

      {/* Área central: Índice + Diapositiva + Panel de notas */}
      <div className="flex-1 flex overflow-hidden">
        {/* Índice lateral rápido */}
        {showIndex && (
          <aside className="w-64 border-r border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-y-auto p-3 hidden md:block shrink-0">
            <div className="text-xs font-mono-tech text-[var(--text-muted)] px-2 pb-2">
              Saltar a línea
            </div>
            <div className="space-y-1">
              {slides.map((sl, idx) => (
                <button
                  key={sl.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer truncate ${
                    idx === slideIdx
                      ? 'bg-[var(--accent-primary)] text-white font-semibold'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {sl.label}
                </button>
              ))}
            </div>
          </aside>
        )}

        {/* Contenido principal de la diapositiva (tipografía grande para proyector/tablet) */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-10 lg:p-14 flex items-center justify-center">
          <div className="w-full max-w-5xl">
            {currentSlide.type === 'cover' && (
              <div className="space-y-6">
                <div className="text-sm font-mono-tech text-[var(--accent-primary)]">
                  Presentación ejecutiva y técnica · República Dominicana
                </div>
                <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                  Soluciones Maccaferri para contención, ríos, taludes y carreteras
                </h1>
                <p className="text-lg sm:text-2xl text-[var(--text-secondary)] max-w-3xl leading-relaxed">
                  Más de 145 años de ingeniería global (desde 1879), adaptados a las crecidas tropicales, sismos y suelos de República Dominicana.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  <div className="p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
                    <div className="font-mono-tech text-2xl font-bold text-[var(--accent-primary)]">
                      11 líneas
                    </div>
                    <div className="text-sm text-[var(--text-secondary)] mt-1">
                      Desde gaviones y Colchonetas Reno® hasta geomallas y rockfall
                    </div>
                  </div>
                  <div className="p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
                    <div className="font-mono-tech text-2xl font-bold text-[var(--accent-primary)]">
                      100% drenante
                    </div>
                    <div className="text-sm text-[var(--text-secondary)] mt-1">
                      Estructuras flexibles diseñadas para resistir lluvias ciclónicas
                    </div>
                  </div>
                  <div className="p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
                    <div className="font-mono-tech text-2xl font-bold text-[var(--accent-primary)]">
                      Soporte RD
                    </div>
                    <div className="text-sm text-[var(--text-secondary)] mt-1">
                      {DISTRIBUTOR_CONFIG.companyName}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentSlide.type === 'product' && activeProduct && productData && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                    {activeProduct.imagePath ? (
                      <img
                        src={activeProduct.imagePath}
                        alt={activeProduct.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-60 object-cover"
                      />
                    ) : (
                      <ProductSchematicSVG type={activeProduct.diagramType} className="w-full h-60 p-4" />
                    )}
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
                    <div className="text-xs font-mono-tech text-[var(--text-muted)] mb-1">
                      Aplicaciones típicas en RD
                    </div>
                    <ul className="space-y-1 text-sm text-[var(--text-secondary)] list-disc pl-4">
                      {productData.drApplications.map((a, i) => (
                        <li key={i}>{a}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <div className="text-sm font-mono-tech text-[var(--accent-primary)] mb-1">
                      {activeProduct.category} · {activeProduct.workTypes.join(' / ')}
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] tracking-tight">
                      {activeProduct.commercialName}
                    </h2>
                    <p className="text-base text-[var(--text-muted)] mt-1">
                      {activeProduct.genericName}
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] space-y-3">
                    <p className="text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
                      <strong>¿Qué es y para qué sirve? </strong>
                      {productData.whatIs} {productData.whatFor}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
                      <div className="text-xs font-bold text-[var(--accent-green)] mb-2">
                        Ventajas clave
                      </div>
                      <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc pl-4">
                        {productData.keyBenefits.slice(0, 3).map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
                      <div className="text-xs font-bold text-[var(--accent-primary)] mb-2">
                        Limitación / Criterio técnico
                      </div>
                      <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc pl-4">
                        {productData.limitations.slice(0, 2).map((l, i) => (
                          <li key={i}>{l}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentSlide.type === 'closing' && (
              <div className="space-y-6 text-center max-w-3xl mx-auto">
                <div className="text-sm font-mono-tech text-[var(--accent-primary)]">
                  Siguiente paso para tu obra
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-[var(--text-primary)]">
                  Evaluemos juntos la solución más segura y rentable
                </h2>
                <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                  Envíanos la ubicación, altura o área aproximada y fotos del sitio. Preparamos una estimación preliminar de materiales y orientamos la especificación con el ingeniero del proyecto.
                </p>
                <div className="pt-4 flex flex-wrap justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onGoToQuote('Necesito recomendación según planos/problema');
                    }}
                    className="px-7 py-4 rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white font-semibold text-base cursor-pointer"
                  >
                    Ir al formulario de cotización y WhatsApp
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Panel de notas privadas del vendedor */}
        {showSellerNotes && (
          <aside className="w-80 border-l border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-y-auto p-5 shrink-0">
            <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-2">
              Notas privadas del vendedor
            </div>
            <h3 className="font-display font-bold text-base text-[var(--text-primary)] mb-3">
              Argumentos clave en reunión
            </h3>
            {activeProduct ? (
              <ul className="space-y-3 text-sm text-[var(--text-secondary)] list-disc pl-4">
                {activeProduct.sellerNotes.map((note, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {note}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Usa las flechas del teclado (← →) o desliza en tablet para avanzar por cada línea de producto. Activa &ldquo;Simple&rdquo; para clientes no técnicos o &ldquo;Técnico&rdquo; para ingenieros.
              </p>
            )}
          </aside>
        )}
      </div>

      {/* Controles inferiores de navegación */}
      <div className="h-14 px-4 sm:px-6 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between shrink-0">
        <button
          type="button"
          disabled={slideIdx === 0}
          onClick={() => setSlideIdx((p) => Math.max(0, p - 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-[var(--border-hairline)] disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Anterior</span>
        </button>

        <div className="text-xs text-[var(--text-muted)] hidden sm:block">
          Usa las flechas ← y → del teclado · Esc para salir
        </div>

        <button
          type="button"
          disabled={slideIdx === slides.length - 1}
          onClick={() => setSlideIdx((p) => Math.min(slides.length - 1, p + 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[var(--accent-primary)] text-white disabled:opacity-40 cursor-pointer"
        >
          <span>Siguiente</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
