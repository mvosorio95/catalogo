import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  Award,
  FileDown,
  MessageCircle,
  Send,
  CheckCircle2,
  Camera,
  RotateCcw,
} from 'lucide-react';
import {
  CASE_STUDY_PLACEHOLDERS,
  DISTRIBUTOR_CONFIG,
  DOWNLOAD_RESOURCES,
  FAQS,
  MACCAFERRI_PRODUCTS,
  QUIZ_QUESTIONS,
  ReadingLevel,
} from '../data/maccaferriCatalog';

interface TrainingAndConversionProps {
  readingLevel: ReadingLevel;
  preselectedProduct: string;
}

export const TrainingAndConversionSection: React.FC<TrainingAndConversionProps> = ({
  readingLevel,
  preselectedProduct,
}) => {
  // Acordeón FAQ
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  // Quiz de aprendizaje
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  // Formulario de contacto y cotización
  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    telefono: '',
    correo: '',
    tipoProyecto: 'Carretera / Estabilización de talud',
    ubicacion: '',
    productoInteres: preselectedProduct || MACCAFERRI_PRODUCTS[0].commercialName,
    mensaje: '',
  });
  const [formError, setFormError] = useState<string>('');
  const [submittedSummary, setSubmittedSummary] = useState<string>('');

  useEffect(() => {
    if (preselectedProduct) {
      setFormData((prev) => ({ ...prev, productoInteres: preselectedProduct }));
    }
  }, [preselectedProduct]);

  const buildWhatsappUrl = () => {
    const text = [
      `Hola, solicito información/cotización sobre soluciones Maccaferri en RD.`,
      `Nombre: ${formData.nombre || '[Sin especificar]'}`,
      `Empresa/Institución: ${formData.empresa || '[Sin especificar]'}`,
      `Teléfono: ${formData.telefono || '[Sin especificar]'}`,
      `Tipo de proyecto: ${formData.tipoProyecto}`,
      `Ubicación en RD: ${formData.ubicacion || '[Por definir]'}`,
      `Producto de interés: ${formData.productoInteres}`,
      formData.mensaje ? `Detalles: ${formData.mensaje}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${DISTRIBUTOR_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmittedSummary('');

    if (!formData.nombre.trim() || !formData.telefono.trim() || !formData.correo.trim()) {
      setFormError('Por favor completa nombre, teléfono y correo electrónico.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.correo.trim())) {
      setFormError('Ingresa un correo electrónico válido.');
      return;
    }
    if (formData.telefono.replace(/\D/g, '').length < 7) {
      setFormError('Ingresa un número de teléfono válido (ej. 809-000-0000).');
      return;
    }

    setSubmittedSummary(
      `Solicitud preparada para ${formData.nombre} (${formData.productoInteres}). Puedes enviarla directamente por WhatsApp abajo o conectarla a tu servidor/correo al publicar.`
    );
  };

  return (
    <>
      {/* 11. CASOS DE ÉXITO / PROYECTOS (PLACEHOLDERS EDITABLES) */}
      <section id="proyectos" className="py-16 md:py-20 border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-2">
              Galería de proyectos y casos de aplicación
            </div>
            <h2 className="font-display text-2xl md:text-4xl font-bold text-[var(--text-primary)] tracking-tight mb-3">
              Casos de referencia (plantillas editables para tus obras en RD)
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              Estos espacios muestran el formato recomendado para presentar obras ejecutadas. Reemplaza las imágenes y campos marcados con [COMPLETAR] por tus proyectos reales antes de presentar a clientes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDY_PLACEHOLDERS.map((cs) => (
              <article
                key={cs.id}
                className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] bg-[var(--bg-surface-alt)] relative overflow-hidden border-b border-[var(--border-hairline)]">
                  {cs.imagePath ? (
                    <img
                      src={cs.imagePath}
                      alt={cs.imagePlaceholderText}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : null}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 flex items-center gap-2 text-xs text-white">
                    <Camera className="w-3.5 h-3.5 shrink-0 text-[var(--accent-primary)]" />
                    <span>{cs.imagePlaceholderText}</span>
                  </div>
                </div>

                <div className="p-5 md:p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-[var(--text-muted)] mb-1">{cs.statusTag}</div>
                    <h3 className="font-display font-bold text-lg text-[var(--text-primary)] mb-1">
                      {cs.title}
                    </h3>
                    <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-3">
                      {cs.location}
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] mb-2">
                      <strong className="text-[var(--text-primary)]">Reto:</strong> {cs.challenge}
                    </p>
                    <p className="text-sm text-[var(--text-secondary)] mb-2">
                      <strong className="text-[var(--text-primary)]">Solución:</strong> {cs.solutionUsed}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[var(--border-hairline)] text-xs font-mono-tech text-[var(--text-muted)]">
                    Resultado: {cs.resultMetric}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. PREGUNTAS FRECUENTES */}
      <section id="preguntas" className="py-16 md:py-20 border-b border-[var(--border-hairline)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-2">
              Preguntas frecuentes de obra y especificación
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
              Dudas comunes de ingenieros, maestros y clientes
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-display font-semibold text-sm sm:text-base text-[var(--text-primary)] cursor-pointer hover:bg-[var(--bg-surface-alt)] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[var(--text-muted)] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-hairline)]">
                      {readingLevel === 'simple' ? faq.answerSimple : faq.answerTech}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. MINI QUIZ DE APRENDIZAJE */}
      <section id="quiz" className="py-16 md:py-20 border-b border-[var(--border-hairline)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-2">
                Capacitación interactiva
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
                Comprueba lo aprendido en 6 preguntas clave
              </h2>
            </div>

            {answeredCount > 0 && (
              <div className="flex items-center gap-3 shrink-0">
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] font-mono-tech text-xs font-semibold text-[var(--text-primary)]">
                  <Award className="w-4 h-4 text-[var(--accent-primary)]" />
                  <span>
                    {correctCount} / {QUIZ_QUESTIONS.length} aciertos
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setAnswers({})}
                  aria-label="Reiniciar quiz"
                  className="p-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="space-y-5">
            {QUIZ_QUESTIONS.map((q) => {
              const chosen = answers[q.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-5"
                >
                  <h3 className="font-display font-bold text-base text-[var(--text-primary)] mb-3">
                    {q.question}
                  </h3>
                  <div className="space-y-2">
                    {q.options.map((opt, idx) => {
                      const selectedThis = chosen === idx;
                      let stateStyle =
                        'bg-[var(--bg-surface-alt)] border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]';
                      if (isAnswered) {
                        if (idx === q.correctIndex) {
                          stateStyle =
                            'bg-emerald-500/10 border-emerald-600 text-[var(--text-primary)] font-medium';
                        } else if (selectedThis) {
                          stateStyle =
                            'bg-red-500/10 border-red-600 text-[var(--text-primary)]';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                          className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer ${stateStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-3 p-3.5 rounded-lg text-xs sm:text-sm leading-relaxed border ${
                        isCorrect
                          ? 'bg-emerald-500/10 border-emerald-600/40 text-[var(--text-primary)]'
                          : 'bg-amber-500/10 border-amber-600/40 text-[var(--text-primary)]'
                      }`}
                    >
                      <strong className="mr-1.5">
                        {isCorrect ? '✓ Correcto:' : '× Revisemos:'}
                      </strong>
                      {isCorrect ? q.feedbackCorrect : q.feedbackIncorrect}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. DESCARGAS */}
      <section id="descargas" className="py-16 border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-2">
              Documentación técnica
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--text-primary)] tracking-tight mb-2">
              Catálogos, fichas técnicas y certificados
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Conecta estos accesos con tus PDFs oficiales del catálogo Maccaferri vigente o solicita los archivos por correo/WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DOWNLOAD_RESOURCES.map((res) => (
              <a
                key={res.id}
                href={res.placeholderUrl}
                onClick={() => {
                  setFormData((prev) => ({
                    ...prev,
                    mensaje: `Solicito copia digital de: ${res.title}`,
                  }));
                }}
                className="p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--accent-primary)] transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="text-xs font-mono-tech text-[var(--accent-primary)] mb-1">
                    {res.category}
                  </div>
                  <div className="font-display font-bold text-sm text-[var(--text-primary)] mb-2">
                    {res.title}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">{res.fileNote}</div>
                </div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                  <FileDown className="w-4 h-4 text-[var(--accent-primary)]" />
                  <span>Solicitar / Descargar PDF</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 15. CONTACTO Y COTIZACIÓN */}
      <section id="contacto-cotizacion" className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="text-xs font-mono-tech text-[var(--accent-primary)]">
                Cotización y asesoría técnica en RD
              </div>
              <h2 className="font-display text-2xl md:text-4xl font-bold text-[var(--text-primary)] tracking-tight">
                Solicita tu cotización o visita técnica
              </h2>
              <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                Compártenos los datos básicos de tu proyecto (ubicación, longitud o área estimada y producto de interés) para prepararte una propuesta de suministro u orientación técnica.
              </p>

              <div className="p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] space-y-3 text-sm">
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Distribuidor en RD</div>
                  <div className="font-semibold text-[var(--text-primary)]">
                    {DISTRIBUTOR_CONFIG.companyName}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Teléfono / Oficina</div>
                  <div className="font-mono-tech text-[var(--text-primary)]">
                    {DISTRIBUTOR_CONFIG.phoneDisplay}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Correo</div>
                  <div className="font-mono-tech text-[var(--text-primary)]">
                    {DISTRIBUTOR_CONFIG.email}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Dirección</div>
                  <div className="text-[var(--text-secondary)]">{DISTRIBUTOR_CONFIG.address}</div>
                </div>
              </div>

              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#1F5E3B] hover:bg-[#184b2f] text-white font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar solicitud directa por WhatsApp</span>
              </a>
            </div>

            <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-xl p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-nombre" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                      Nombre completo *
                    </label>
                    <input
                      id="q-nombre"
                      type="text"
                      required
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      placeholder="Ing. / Arq. / Sr(a)..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="q-empresa" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                      Empresa / Constructora / Institución
                    </label>
                    <input
                      id="q-empresa"
                      type="text"
                      value={formData.empresa}
                      onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                      placeholder="Constructora, Ayuntamiento, Hotel..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-tel" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      id="q-tel"
                      type="tel"
                      required
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      placeholder="(809) 000-0000"
                      className="w-full px-3.5 py-2.5 text-sm font-mono-tech rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="q-correo" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                      Correo electrónico *
                    </label>
                    <input
                      id="q-correo"
                      type="email"
                      required
                      value={formData.correo}
                      onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                      placeholder="nombre@empresa.com.do"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="q-tipo" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                      Tipo de proyecto
                    </label>
                    <select
                      id="q-tipo"
                      value={formData.tipoProyecto}
                      onChange={(e) => setFormData({ ...formData, tipoProyecto: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                    >
                      <option>Carretera / Estabilización de talud</option>
                      <option>Río / Cañada / Drenaje pluvial</option>
                      <option>Puente / Alcantarilla</option>
                      <option>Edificación / Hotel / Residencial</option>
                      <option>Obra costera / Puerto</option>
                      <option>Minería / Presa / Finca agrícola</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="q-ubicacion" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                      Provincia / Ubicación en RD
                    </label>
                    <input
                      id="q-ubicacion"
                      type="text"
                      value={formData.ubicacion}
                      onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                      placeholder="Ej. Santiago, Punta Cana, Santo Domingo..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="q-prod" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Producto o sistema de interés
                  </label>
                  <select
                    id="q-prod"
                    value={formData.productoInteres}
                    onChange={(e) => setFormData({ ...formData, productoInteres: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                  >
                    {MACCAFERRI_PRODUCTS.map((p) => (
                      <option key={p.id} value={p.commercialName}>
                        {p.commercialName}
                      </option>
                    ))}
                    <option value="Necesito recomendación según planos/problema">
                      Necesito recomendación según planos / problema
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="q-msg" className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Detalles de dimensiones estimadas o consulta
                  </label>
                  <textarea
                    id="q-msg"
                    rows={3}
                    value={formData.mensaje}
                    onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                    placeholder="Ej. Muro de 35 m de largo × 2.5 m de alto junto a cañada..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[var(--bg-surface-alt)] border border-[var(--border-hairline)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>

                {formError && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-600/40 text-xs sm:text-sm text-red-700 dark:text-red-300">
                    {formError}
                  </div>
                )}

                {submittedSummary && (
                  <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-600/40 text-xs sm:text-sm text-[var(--text-primary)] space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-[var(--accent-green)]">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Datos validados correctamente</span>
                    </div>
                    <p>{submittedSummary}</p>
                    <a
                      href={buildWhatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      <span>Abrir mensaje listo en WhatsApp →</span>
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Preparar solicitud de cotización</span>
                  </button>
                  <span className="text-xs text-[var(--text-muted)]">
                    * Campos requeridos
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
