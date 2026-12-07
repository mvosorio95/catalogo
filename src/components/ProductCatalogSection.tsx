import React, { useMemo, useState } from 'react';
import {
  Search,
  X,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Wrench,
  BookOpen,
  FileSpreadsheet,
  Camera,
} from 'lucide-react';
import {
  MACCAFERRI_PRODUCTS,
  MaccaferriProduct,
  ProductCategory,
  ReadingLevel,
  SOLUTION_SELECTOR_PROBLEMS,
} from '../data/maccaferriCatalog';
import { ProductSchematicSVG } from './EngineeringDiagrams';

interface SolutionSelectorProps {
  onSelectProduct: (id: string) => void;
}

export const SolutionSelectorSection: React.FC<SolutionSelectorProps> = ({ onSelectProduct }) => {
  const [selectedProblemId, setSelectedProblemId] = useState<string>(
    SOLUTION_SELECTOR_PROBLEMS[0].id
  );
  const current =
    SOLUTION_SELECTOR_PROBLEMS.find((p) => p.id === selectedProblemId) ||
    SOLUTION_SELECTOR_PROBLEMS[0];

  return (
    <section id="selector" className="py-16 md:py-20 border-b border-[var(--border-hairline)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-2">
            Selector inteligente de soluciones
          </div>
          <h2 className="font-display text-2xl md:text-4xl font-bold text-[var(--text-primary)] tracking-tight mb-3">
            ¿Qué problema tienes en tu obra?
          </h2>
          <p className="text-base text-[var(--text-secondary)]">
            Elige el escenario más parecido a tu proyecto para ver qué combinación de productos Maccaferri aplica y qué errores evitar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 space-y-2.5">
            {SOLUTION_SELECTOR_PROBLEMS.map((problem) => {
              const active = problem.id === current.id;
              return (
                <button
                  key={problem.id}
                  type="button"
                  onClick={() => setSelectedProblemId(problem.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--bg-surface)] border-[var(--accent-primary)] shadow-sm'
                      : 'bg-[var(--bg-surface)]/70 border-[var(--border-hairline)] hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  <div className="font-display font-semibold text-sm md:text-base text-[var(--text-primary)] mb-1">
                    {problem.label}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">{problem.plainContext}</div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-2">
                Recomendación técnica preliminar
              </div>
              <h3 className="font-display text-xl md:text-2xl font-bold text-[var(--text-primary)] mb-4">
                {current.label}
              </h3>

              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-green)] mb-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Por qué funciona esta solución</span>
                  </div>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                    {current.engineeringReason}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-primary)] mb-1.5">
                    <AlertCircle className="w-4 h-4" />
                    <span>Cuándo tener cuidado / Qué evitar</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {current.avoidNote}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-[var(--text-muted)] mb-3">
                Productos recomendados (abre la ficha para ver detalles e instalación)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {current.recommendedIds.map((pid) => {
                  const prod = MACCAFERRI_PRODUCTS.find((p) => p.id === pid);
                  if (!prod) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => onSelectProduct(pid)}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-alt)] hover:border-[var(--accent-primary)] text-left transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs text-[var(--text-muted)] truncate">
                          {prod.category}
                        </div>
                        <div className="font-display font-semibold text-sm text-[var(--text-primary)] truncate">
                          {prod.commercialName}
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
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

interface ProductCatalogSectionProps {
  readingLevel: ReadingLevel;
  onChangeReadingLevel: (level: ReadingLevel) => void;
  selectedProductId: string | null;
  onSelectProduct: (id: string | null) => void;
  onRequestQuoteForProduct: (productName: string) => void;
}

const CATEGORIES: Array<'Todas' | ProductCategory> = [
  'Todas',
  'Contención',
  'Hidráulica',
  'Geosintéticos',
  'Control de Erosión',
  'Caída de Rocas',
  'Especialidades y Accesorios',
];

export const ProductCatalogSection: React.FC<ProductCatalogSectionProps> = ({
  readingLevel,
  onChangeReadingLevel,
  selectedProductId,
  onSelectProduct,
  onRequestQuoteForProduct,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'Todas' | ProductCategory>('Todas');
  const [workTypeFilter, setWorkTypeFilter] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const allWorkTypes = useMemo(() => {
    const set = new Set<string>();
    MACCAFERRI_PRODUCTS.forEach((p) => p.workTypes.forEach((w) => set.add(w)));
    return ['Todas', ...Array.from(set)];
  }, []);

  const filteredProducts = useMemo(() => {
    return MACCAFERRI_PRODUCTS.filter((p) => {
      const matchCat = categoryFilter === 'Todas' || p.category === categoryFilter;
      const matchWork = workTypeFilter === 'Todas' || p.workTypes.includes(workTypeFilter);
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.commercialName.toLowerCase().includes(q) ||
        p.genericName.toLowerCase().includes(q) ||
        p.simple.whatIs.toLowerCase().includes(q) ||
        p.applications.some((a) => a.toLowerCase().includes(q));
      return matchCat && matchWork && matchQuery;
    });
  }, [categoryFilter, workTypeFilter, searchQuery]);

  const activeProduct = useMemo(
    () => MACCAFERRI_PRODUCTS.find((p) => p.id === selectedProductId) || null,
    [selectedProductId]
  );

  return (
    <section id="catalogo" className="py-16 md:py-20 border-b border-[var(--border-hairline)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-2">
              Catálogo técnico completo · 11 líneas de producto
            </div>
            <h2 className="font-display text-2xl md:text-4xl font-bold text-[var(--text-primary)] tracking-tight mb-3">
              Explora cada solución Maccaferri disponible o aplicable en RD
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              Alterna entre explicación clara para clientes y ficha técnica para ingenieros. Haz clic en cualquier producto para abrir su ficha completa.
            </p>
          </div>

          {/* Interruptor de lectura Resumen Simple / Ficha Técnica */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] self-start lg:self-auto shrink-0">
            <button
              type="button"
              onClick={() => onChangeReadingLevel('simple')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
              onClick={() => onChangeReadingLevel('tecnico')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

        {/* Barra de filtros */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-4 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar gavión, río, talud, MacTex®, geomalla..."
                aria-label="Buscar producto o aplicación"
                className="w-full pl-9 pr-4 py-2 text-sm rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
              />
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="work-type-select" className="text-xs font-medium text-[var(--text-muted)] whitespace-nowrap">
                Tipo de obra:
              </label>
              <select
                id="work-type-select"
                value={workTypeFilter}
                onChange={(e) => setWorkTypeFilter(e.target.value)}
                className="px-3 py-2 text-xs font-medium rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] cursor-pointer"
              >
                {allWorkTypes.map((wt) => (
                  <option key={wt} value={wt}>
                    {wt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'bg-[var(--bg-surface-alt)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid de Tarjetas */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-10 text-center">
            <p className="text-sm text-[var(--text-secondary)] mb-3">
              No se encontraron líneas con ese filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('Todas');
                setWorkTypeFilter('Todas');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[var(--accent-primary)] text-white cursor-pointer"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const summaryText =
                readingLevel === 'simple' ? product.simple.whatIs : product.technical.whatIs;
              return (
                <article
                  key={product.id}
                  className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div>
                    {/* Visual superior: foto real o esquema SVG */}
                    <div className="aspect-[16/10] bg-[var(--bg-surface-alt)] border-b border-[var(--border-hairline)] overflow-hidden relative">
                      {product.imagePath ? (
                        <img
                          src={product.imagePath}
                          alt={product.imageAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ProductSchematicSVG type={product.diagramType} className="w-full h-full p-2" />
                      )}
                    </div>

                    <div className="p-5">
                      {/* Metadatos limpios sin pills */}
                      <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-2">
                        <span className="font-semibold text-[var(--accent-primary)]">
                          {product.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{product.applications.slice(0, 2).join(' / ')}</span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-1">
                        {product.commercialName}
                      </h3>
                      <div className="text-xs text-[var(--text-muted)] mb-3 leading-snug">
                        {product.genericName}
                      </div>

                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                        {summaryText}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <span>Abrir ficha completa</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onRequestQuoteForProduct(product.commercialName)}
                      className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer whitespace-nowrap"
                    >
                      Cotizar
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal de Ficha Completa del Producto */}
      {activeProduct && (
        <ProductDetailModal
          product={activeProduct}
          readingLevel={readingLevel}
          onChangeReadingLevel={onChangeReadingLevel}
          onClose={() => onSelectProduct(null)}
          onSelectRelated={(id) => onSelectProduct(id)}
          onRequestQuote={(name) => {
            onSelectProduct(null);
            onRequestQuoteForProduct(name);
          }}
        />
      )}
    </section>
  );
};

interface ProductDetailModalProps {
  product: MaccaferriProduct;
  readingLevel: ReadingLevel;
  onChangeReadingLevel: (level: ReadingLevel) => void;
  onClose: () => void;
  onSelectRelated: (id: string) => void;
  onRequestQuote: (productName: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  readingLevel,
  onChangeReadingLevel,
  onClose,
  onSelectRelated,
  onRequestQuote,
}) => {
  const data = readingLevel === 'simple' ? product.simple : product.technical;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-2xl w-full max-w-5xl max-h-[92vh] overflow-y-auto shadow-2xl">
        {/* Encabezado sticky del modal */}
        <div className="sticky top-0 z-10 bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs font-mono-tech text-[var(--accent-primary)]">
              {product.category} · {product.workTypes.join(' / ')}
            </div>
            <h3
              id="modal-product-title"
              className="font-display text-lg md:text-2xl font-bold text-[var(--text-primary)] truncate"
            >
              {product.commercialName}
            </h3>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Toggle Simple / Técnico dentro del modal */}
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => onChangeReadingLevel('simple')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  readingLevel === 'simple'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                Resumen simple
              </button>
              <button
                type="button"
                onClick={() => onChangeReadingLevel('tecnico')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  readingLevel === 'tecnico'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                Ficha técnica
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ficha del producto"
              className="p-2 rounded-lg border border-[var(--border-hairline)] hover:bg-[var(--bg-surface-alt)] text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cuerpo de la ficha */}
        <div className="p-5 md:p-8 space-y-8">
          {/* Bloque superior: foto + esquema + qué es + para qué sirve */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-3">
              {product.imagePath ? (
                <div className="rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface-alt)]">
                  <img
                    src={product.imagePath}
                    alt={product.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-56 object-cover"
                  />
                </div>
              ) : null}
              <div className="rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface-alt)] p-3">
                <div className="text-xs font-mono-tech text-[var(--text-muted)] mb-1">
                  Diagrama esquemático de funcionamiento
                </div>
                <ProductSchematicSVG type={product.diagramType} className="w-full h-44" />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="text-xs font-semibold text-[var(--text-muted)] mb-1">
                  Nombre genérico en español
                </div>
                <p className="text-sm font-medium text-[var(--text-primary)]">{product.genericName}</p>
              </div>

              <div>
                <h4 className="font-display font-bold text-base text-[var(--text-primary)] mb-1.5">
                  ¿Qué es?
                </h4>
                <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                  {data.whatIs}
                </p>
              </div>

              <div>
                <h4 className="font-display font-bold text-base text-[var(--text-primary)] mb-1.5">
                  ¿Para qué sirve?
                </h4>
                <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                  {data.whatFor}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)]">
                <h4 className="font-display font-bold text-sm text-[var(--text-primary)] mb-2">
                  Aplicaciones típicas en República Dominicana
                </h4>
                <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc pl-5">
                  {data.drApplications.map((app, i) => (
                    <li key={i}>{app}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Ventajas vs Limitaciones */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)]">
              <div className="flex items-center gap-2 font-display font-bold text-base text-[var(--accent-green)] mb-3">
                <CheckCircle2 className="w-4 h-4" />
                <span>Ventajas clave</span>
              </div>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)] list-disc pl-5">
                {data.keyBenefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)]">
              <div className="flex items-center gap-2 font-display font-bold text-base text-[var(--accent-primary)] mb-3">
                <AlertCircle className="w-4 h-4" />
                <span>Limitaciones y cuándo NO usarlo</span>
              </div>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)] list-disc pl-5">
                {data.limitations.map((lim, i) => (
                  <li key={i}>{lim}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tabla de Especificaciones Técnicas (siempre visible en Ficha técnica, o resumen compacto si está en simple) */}
          <div>
            <h4 className="font-display font-bold text-lg text-[var(--text-primary)] mb-3">
              Especificaciones técnicas y normas
            </h4>
            <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)]">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--bg-surface-alt)] text-xs font-semibold text-[var(--text-muted)]">
                  <tr>
                    <th className="px-4 py-3">Parámetro</th>
                    <th className="px-4 py-3">Valor / Descripción</th>
                    <th className="px-4 py-3">Norma / Referencia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {product.technical.specsTable.map((row, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-3 font-medium text-[var(--text-primary)]">{row.param}</td>
                      <td className="px-4 py-3 font-mono-tech text-xs md:text-sm text-[var(--text-secondary)]">
                        {row.value}
                      </td>
                      <td className="px-4 py-3 font-mono-tech text-xs text-[var(--text-muted)]">
                        {row.standard || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              Nota: Los campos indicados con [COMPLETAR CON CATÁLOGO] o [CONFIRMAR] deben validarse con la ficha técnica oficial vigente en República Dominicana.
            </p>
          </div>

          {/* Proceso de Instalación paso a paso */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Wrench className="w-4 h-4 text-[var(--accent-primary)]" />
              <h4 className="font-display font-bold text-lg text-[var(--text-primary)]">
                Proceso de instalación paso a paso
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {product.installationSteps.map((st) => (
                <div
                  key={st.stepNumber}
                  className="p-4 rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)]"
                >
                  <div className="font-mono-tech text-xs font-semibold text-[var(--accent-primary)] mb-1">
                    Paso {st.stepNumber}
                  </div>
                  <div className="font-display font-bold text-sm text-[var(--text-primary)] mb-1.5">
                    {st.title}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {readingLevel === 'simple' ? st.simpleDesc : st.techDesc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mantenimiento + Galería Placeholder + Relacionados */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl border border-[var(--border-hairline)]">
              <h4 className="font-display font-bold text-sm text-[var(--text-primary)] mb-1.5">
                Mantenimiento recomendado
              </h4>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{data.maintenance}</p>
            </div>

            <div className="p-4 rounded-xl border border-[var(--border-hairline)]">
              <div className="flex items-center gap-2 font-display font-bold text-sm text-[var(--text-primary)] mb-2">
                <Camera className="w-4 h-4 text-[var(--accent-primary)]" />
                <span>Galería de proyectos (placeholders editables)</span>
              </div>
              <ul className="space-y-1 text-xs text-[var(--text-secondary)] list-disc pl-4">
                {product.galleryPlaceholders.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Pie del modal: productos complementarios + botón cotizar */}
          <div className="pt-5 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-[var(--text-muted)] mb-2">
                Productos complementarios sugeridos
              </div>
              <div className="flex flex-wrap gap-2">
                {product.relatedIds.map((rid) => {
                  const rel = MACCAFERRI_PRODUCTS.find((p) => p.id === rid);
                  if (!rel) return null;
                  return (
                    <button
                      key={rid}
                      type="button"
                      onClick={() => onSelectRelated(rid)}
                      className="px-3 py-1.5 text-xs font-medium rounded-md bg-[var(--bg-surface-alt)] hover:border-[var(--accent-primary)] border border-[var(--border-hairline)] text-[var(--text-primary)] cursor-pointer"
                    >
                      {rel.commercialName.split('(')[0].trim()}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onRequestQuote(product.commercialName)}
              className="px-6 py-3 rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Solicitar cotización de este producto
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
