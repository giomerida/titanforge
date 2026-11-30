import React, { useState } from 'react';
import { WhyTitanForge } from './WhyTitanForge';
import { ReadyToStartCTA } from './ReadyToStartCTA';

interface EntrenamientosSectionProps {
  onOpenCalculator: () => void;
  onScrollToBooking: () => void;
}

type ProgramKey = 'fundation' | 'performance' | 'elite';

interface ExerciseRow {
  name: string;
  value: string;
}

interface TrainingProgramData {
  key: ProgramKey;
  titleLines: string[];
  objective: string;
  duration: string;
  intensity: string;
  frequency: string;
  phase1Title: string;
  phase1Items: ExerciseRow[];
  phase1Note: string;
  phase1Important: string;
  phase2Title: string;
  phase2StrengthItems: ExerciseRow[];
  phase2PowerItems: ExerciseRow[];
  phase3Title: string;
  phase3Items: ExerciseRow[];
  phase3Note: string;
}

const FEATURE_ITEMS = [
  {
    titleLines: ['Plan a tu medida', 'entrena a tu ritmo'],
    descLines: ['Entrena según', 'tus condiciones reales'],
  },
  {
    titleLines: ['Resultados', 'Medibles'],
    descLines: [],
  },
  {
    titleLines: ['Coach', 'de respaldo'],
    descLines: ['Te acompañamos', 'en cada etapa.'],
  },
  {
    titleLines: ['Sin Límites'],
    descLines: ['Tu mejor versión', 'empieza hoy.'],
  },
];

const TRAINING_PROGRAMS: TrainingProgramData[] = [
  {
    key: 'fundation',
    titleLines: ['FUNDATION'],
    objective:
      'construir una base sólida de técnica, control motor, estabilidad articular y acondicionamiento físico general mediante progresiones seguras y estructuradas.',
    duration: '45–55 minutos.',
    intensity: 'moderada, priorizando control técnico y rango completo de movimiento.',
    frequency: '3 sesiones semanales con al menos un día de recuperación entre bloques.',
    phase1Title: 'Fase 1. Calentamiento — 10 minutos',
    phase1Items: [
      { name: 'Caminata rápida, bicicleta estática o remo suave', time: '3 min' },
      { name: 'Movilidad articular de hombros, cadera y tobillos', time: '2 min' },
      { name: 'Sentadillas con peso corporal controladas', time: '2 min' },
      { name: 'Puente de glúteo y activación de core (dead bug)', time: '2 min' },
      { name: 'Desplazamientos laterales suaves', time: '1 min' },
    ].map((item) => ({ name: item.name, value: item.time })),
    phase1Note:
      'activar la musculatura estabilizadora, lubricar las articulaciones principales y preparar los patrones básicos de empuje, tracción y sentadilla.',
    phase1Important:
      'Importante: mantén siempre una respiración controlada y prioriza la ejecución técnica antes de incrementar las cargas.',
    phase2Title: 'Fase 2. Volumen de entrenamiento — 30–35 minutos',
    phase2StrengthItems: [
      { name: 'Sentadilla copa (Goblet Squat)', value: '10–12' },
      { name: 'Press de pecho con mancuernas', value: '10–12' },
      { name: 'Remo con mancuerna o polea', value: '10–12' },
    ],
    phase2PowerItems: [
      { name: 'Peso muerto rumano con mancuernas', value: '10 repeticiones' },
      { name: 'Plancha frontal isométrica', value: '30–40 segundos' },
      { name: 'Paso al cajón bajo controlado', value: '8 repeticiones' },
    ],
    phase3Title: 'Fase 3. Estiramiento final — 8 minutos',
    phase3Items: [
      { name: 'Estiramiento de flexores de cadera y cuádriceps', value: '2 min' },
      { name: 'Estiramiento de isquiotibiales y glúteo', value: '2 min' },
      { name: 'Apertura pectoral y movilidad torácica', time: '2 min' },
      { name: 'Respiración diafragmática para vuelta a la calma', time: '2 min' },
    ].map((item) => ({ name: item.name, value: 'time' in item && item.time ? item.time : item.value || '' })),
    phase3Note:
      'reducir la frecuencia cardíaca de forma gradual y favorecer la recuperación muscular post-sesión.',
  },
  {
    key: 'performance',
    titleLines: ['PERFORMANCE'],
    objective:
      'desarrollar hipertrofia muscular, fuerza submáxima y eficiencia metabólica mediante sobrecarga progresiva y volumen estructurado.',
    duration: '55–65 minutos.',
    intensity: 'moderada a alta, trabajando con esfuerzos controlados (RIR 1–2).',
    frequency: '4 sesiones semanales organizadas por bloques de fuerza y acondicionamiento.',
    phase1Title: 'Fase 1. Calentamiento — 12 minutos',
    phase1Items: [
      { name: 'Carrera suave o remo ergómetro', value: '3 min' },
      { name: 'Movilidad dinámica de cadera, escápulas y columna torácica', value: '2 min' },
      { name: 'Sentadillas profundas con pausa controlada', value: '2 min' },
      { name: 'Zancadas dinámicas con rotación de tronco', value: '2 min' },
      { name: 'Activación escapular con banda elástica', value: '2 min' },
      { name: 'Desplazamientos laterales y saltos reactivos suaves', value: '1 min' },
    ],
    phase1Note:
      'elevar la temperatura intramuscular, mejorar la movilidad activa y realizar series de aproximación antes de las cargas efectivas.',
    phase1Important:
      'Importante: ajusta las cargas progresivamente y mantén tiempos de descanso estructurados entre 60 y 90 segundos.',
    phase2Title: 'Fase 2. Volumen de entrenamiento — 35–45 minutos',
    phase2StrengthItems: [
      { name: 'Sentadilla trasera con barra', value: '6–8' },
      { name: 'Press de banca plano', value: '8–10' },
      { name: 'Remo con barra agarre prono', value: '8–10' },
    ],
    phase2PowerItems: [
      { name: 'Peso muerto rumano con barra', value: '8 repeticiones' },
      { name: 'Press militar con mancuernas', value: '10 repeticiones' },
      { name: 'Saltos al cajón de altura media', value: '6 repeticiones' },
    ],
    phase3Title: 'Fase 3. Estiramiento final — 8–10 minutos',
    phase3Items: [
      { name: 'Estiramiento estático de cadena posterior', value: '3 min' },
      { name: 'Liberación de cadera, aductores y cuádriceps', value: '3 min' },
      { name: 'Estiramiento dorsal, hombro y pectoral', value: '2 min' },
      { name: 'Descompresión lumbar y respiración nasal lenta', value: '2 min' },
    ],
    phase3Note:
      'disminuir la tensión acumulada del bloque principal y acelerar la recuperación neuromuscular.',
  },
  {
    key: 'elite',
    titleLines: ['ELITE'],
    objective:
      'desarrollar fuerza, potencia, resistencia anaeróbica y capacidad de trabajo mediante un estímulo híbrido de fuerza y acondicionamiento metabólico.',
    duration: '60–70 minutos.',
    intensity: 'alta, con esfuerzos vigorosos controlados.',
    frequency:
      '3–5 sesiones semanales, ajustadas a la experiencia, recuperación y carga total del atleta.',
    phase1Title: 'Fase 1. Calentamiento — 12 minutos',
    phase1Items: [
      { name: 'Carrera suave o remo ergómetro', value: '3 min' },
      { name: 'Movilidad dinámica de cadera, tobillos y columna torácica', value: '2 min' },
      { name: 'Sentadillas profundas controladas', value: '1 min' },
      { name: 'Zancadas dinámicas con rotación de tronco', value: '2 min' },
      { name: 'Skipping y desplazamientos laterales', value: '2 min' },
      { name: 'Saltos cortos de baja amplitud o pogos', value: '1 min' },
      { name: 'Aceleraciones progresivas', value: '1 min' },
    ],
    phase1Note:
      'preparar el sistema neuromuscular, aumentar la movilidad activa y ensayar progresivamente los patrones de movimiento que se utilizarán en la sesión.',
    phase1Important:
      'Importante: los saltos y las aceleraciones deben realizarse únicamente si existe experiencia previa y no hay dolor o limitaciones que comprometan la técnica.',
    phase2Title: 'Fase 2. Volumen de entrenamiento — 40–45 minutos',
    phase2StrengthItems: [
      { name: 'Sentadilla con barra', value: '5–6' },
      { name: 'Press de banca', value: '6–8' },
      { name: 'Peso muerto rumano', value: '6–8' },
    ],
    phase2PowerItems: [
      { name: 'Saltos al cajón de altura apropiada', value: '5 repeticiones' },
      { name: 'Lanzamientos de balón medicinal al suelo', value: '8 repeticiones' },
      { name: 'Aceleración de 20 metros', value: '2 repeticiones' },
    ],
    phase3Title: 'Fase 3. Estiramiento final — 8–10 minutos',
    phase3Items: [
      { name: 'Caminata lenta de enfriamiento y control respiratorio', value: '2 min' },
      { name: 'Estiramiento profundo de cadera, glúteo e isquiotibiales', value: '3 min' },
      { name: 'Movilidad torácica y elongación de pectoral y dorsales', value: '3 min' },
      { name: 'Relajación parasimpática en decúbito supino', value: '2 min' },
    ],
    phase3Note:
      'facilitar la recuperación del sistema nervioso central y restaurar la longitud muscular tras los esfuerzos de alta potencia.',
  },
];

const BoldArrowUpRight: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={`inline-block shrink-0 ${className}`}
    aria-hidden="true"
  >
    <path
      d="M5 19L17.5 6.5M17.5 6.5H7.5M17.5 6.5V16.5"
      stroke="currentColor"
      strokeWidth="3.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

export const EntrenamientosSection: React.FC<EntrenamientosSectionProps> = ({
  onOpenCalculator,
}) => {
  const [expandedProgram, setExpandedProgram] = useState<ProgramKey | null>('elite');
  const [showPhase3Map, setShowPhase3Map] = useState<Record<ProgramKey, boolean>>({
    fundation: false,
    performance: false,
    elite: false,
  });

  const handleToggleProgram = (key: ProgramKey) => {
    setExpandedProgram((prev) => (prev === key ? null : key));
  };

  const togglePhase3 = (key: ProgramKey) => {
    setShowPhase3Map((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div id="entrenamientos" className="w-full bg-[#111111]">
      {/* Hero exclusivo de Entrenamientos */}
      <section className="relative w-full bg-[#111111] overflow-hidden pt-10 pb-32 sm:pt-16 sm:pb-44 lg:pb-48">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src="/img/entrenamiento.png"
            alt="Entrenamientos Titan Forge"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Espaciador equivalente para conservar exactamente el mismo tamaño del fondo */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="h-[309px] sm:h-[373px] lg:h-[398px]" aria-hidden="true" />
        </div>
      </section>

      {/* Sección separada: Barra negra con CTA y pilares clave */}
      <section className="w-full bg-black text-white py-10 sm:py-12 lg:py-14 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
          {/* Botón CTA Rojo estilo píldora */}
          <div className="shrink-0 w-full sm:w-auto flex justify-center lg:justify-start">
            <button
              type="button"
              onClick={onOpenCalculator}
              className="inline-flex items-center justify-center gap-4 bg-[#E50914] hover:bg-[#c90812] text-white font-montserrat font-semibold text-base sm:text-lg px-7 sm:px-9 py-4 rounded-full shadow-lg shadow-red-600/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <span>Calcula tu entrenamiento</span>
              <BoldArrowUpRight className="w-6 h-6" />
            </button>
          </div>

          {/* 4 Columnas de información separadas por líneas verticales rojas */}
          <div className="w-full lg:w-auto grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-stretch gap-6 lg:gap-0">
            {FEATURE_ITEMS.map((item, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && (
                  <div
                    className="hidden lg:block w-[2px] bg-[#E50914] self-stretch mx-6 xl:mx-8 shrink-0"
                    aria-hidden="true"
                  />
                )}
                <div className="flex flex-col justify-center border-l-2 border-[#E50914] pl-4 lg:border-l-0 lg:pl-0 py-1 min-w-[140px]">
                  <h3 className="font-montserrat font-bold text-base sm:text-[17px] text-white leading-snug tracking-tight">
                    {item.titleLines.map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < item.titleLines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </h3>
                  {item.descLines.length > 0 && (
                    <p className="font-montserrat text-xs sm:text-[13px] text-zinc-200 leading-snug mt-2.5 font-normal">
                      {item.descLines.map((line, i) => (
                        <React.Fragment key={i}>
                          {line}
                          {i < item.descLines.length - 1 && <br />}
                        </React.Fragment>
                      ))}
                    </p>
                  )}
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Sección Editorial: Objetivo y Programas TITANS FUNDATION / PERFORMANCE / ELITE */}
      <section className="w-full bg-white text-[#111111] py-16 sm:py-24 font-montserrat">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Bloque Objetivo */}
          <div className="space-y-5 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight text-black leading-tight flex items-center gap-2.5">
              <span>Objetivo</span>
              <BoldArrowUpRight className="w-6 h-6 sm:w-7 sm:h-7 text-black" />
            </h2>

            <div className="space-y-5 text-sm sm:text-[16px] text-zinc-900 leading-relaxed">
              <p>
                Desarrollar la condición física mediante una estructura progresiva de{' '}
                <strong className="font-bold text-black">
                  calentamiento, volumen principal de entrenamiento y estiramiento final.
                </strong>
              </p>
              <p>
                Los siguientes programas están diseñados para tres perfiles de usuario:{' '}
                <strong className="font-bold text-black">
                  principiante, intermedio y avanzado.
                </strong>{' '}
                Cada nivel adapta la intensidad, el volumen, los tiempos de recuperación y la
                complejidad de los ejercicios.
              </p>
            </div>
          </div>

          {/* Lista Interactiva de Programas: TITANS / FUNDATION, PERFORMANCE, ELITE */}
          <div className="mt-10 sm:mt-12">
            <div className="py-2 sm:py-3">
              <div className="py-1 font-montserrat font-black italic uppercase tracking-tight leading-[0.95] text-4xl sm:text-6xl lg:text-[74px] text-black">
                TITANS
              </div>
            </div>

            {TRAINING_PROGRAMS.map((program) => {
              const isExpanded = expandedProgram === program.key;
              const isPhase3Open = showPhase3Map[program.key];

              return (
                <div
                  key={program.key}
                  className="py-2 sm:py-3"
                >
                  {/* Encabezado Gigante Clickeable del Nivel */}
                  <button
                    type="button"
                    onClick={() => handleToggleProgram(program.key)}
                    aria-expanded={isExpanded}
                    className="w-full text-left group cursor-pointer focus:outline-none py-1"
                  >
                    <div className="font-montserrat font-black italic uppercase tracking-tight leading-[0.95] text-4xl sm:text-6xl lg:text-[74px] text-black">
                      {program.titleLines.map((line, lineIdx) => {
                        const isLastLine = lineIdx === program.titleLines.length - 1;
                        return (
                          <span
                            key={lineIdx}
                            className={`block ${isLastLine ? 'inline-flex items-center gap-3 sm:gap-5 flex-wrap' : ''}`}
                          >
                            <span className="group-hover:text-zinc-800 transition-colors">
                              {line}
                            </span>
                            {isLastLine && (
                              <BoldArrowUpRight className="w-7 h-7 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-[#E50914] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                            )}
                          </span>
                        );
                      })}
                    </div>
                  </button>

                  {/* Contenido Expandible del Programa */}
                  {isExpanded && (
                    <div className="pt-6 sm:pt-8 pb-2 space-y-6 text-black animate-fadeIn">
                      {/* Objetivo y parámetros generales */}
                      <div className="space-y-4 text-sm sm:text-[16px] leading-relaxed text-zinc-900 max-w-4xl">
                        <p>Objetivo: {program.objective}</p>
                        <div className="space-y-1">
                          <p>Duración total: {program.duration}</p>
                          <p>Intensidad: {program.intensity}</p>
                          <p>Frecuencia recomendada: {program.frequency}</p>
                        </div>
                      </div>

                      {/* Fase 1. Calentamiento */}
                      <div className="space-y-4 pt-2">
                        <h3 className="text-base sm:text-lg font-normal text-black">
                          {program.phase1Title}
                        </h3>

                        <div className="max-w-3xl space-y-1 text-xs sm:text-[14px] text-zinc-900">
                          {program.phase1Items.map((item, idx) => (
                            <div
                              key={idx}
                              className="grid grid-cols-12 gap-3 items-baseline"
                            >
                              <span className="col-span-8 sm:col-span-7">{item.name}</span>
                              <span className="col-span-4 sm:col-span-5">{item.value}</span>
                            </div>
                          ))}
                        </div>

                        <div className="space-y-3 text-xs sm:text-[13px] text-zinc-900 leading-relaxed max-w-4xl pt-1">
                          <p>{program.phase1Note}</p>
                          <p>{program.phase1Important}</p>
                        </div>
                      </div>

                      {/* Fase 2. Volumen de entrenamiento */}
                      <div className="space-y-4 pt-2">
                        <h3 className="text-base sm:text-lg font-normal text-black">
                          {program.phase2Title}
                        </h3>

                        <div className="max-w-3xl space-y-4 text-xs sm:text-[14px] text-zinc-900">
                          <div className="space-y-1">
                            {program.phase2StrengthItems.map((item, idx) => (
                              <div
                                key={idx}
                                className="grid grid-cols-12 gap-3 items-baseline"
                              >
                                <span className="col-span-8 sm:col-span-7">{item.name}</span>
                                <span className="col-span-4 sm:col-span-5">{item.value}</span>
                              </div>
                            ))}
                          </div>

                          <div className="space-y-1">
                            {program.phase2PowerItems.map((item, idx) => (
                              <div
                                key={idx}
                                className="grid grid-cols-12 gap-3 items-baseline"
                              >
                                <span className="col-span-8 sm:col-span-7">{item.name}</span>
                                <span className="col-span-4 sm:col-span-5">{item.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Fase 3 opcional al hacer clic en el indicador triangular inferior */}
                      {isPhase3Open && (
                        <div className="space-y-4 pt-2 animate-fadeIn">
                          <h3 className="text-base sm:text-lg font-normal text-black">
                            {program.phase3Title}
                          </h3>
                          <div className="max-w-3xl space-y-1 text-xs sm:text-[14px] text-zinc-900">
                            {program.phase3Items.map((item, idx) => (
                              <div
                                key={idx}
                                className="grid grid-cols-12 gap-3 items-baseline"
                              >
                                <span className="col-span-8 sm:col-span-7">{item.name}</span>
                                <span className="col-span-4 sm:col-span-5">{item.value}</span>
                              </div>
                            ))}
                          </div>
                          <p className="text-xs sm:text-[13px] text-zinc-900 leading-relaxed max-w-4xl">
                            {program.phase3Note}
                          </p>
                        </div>
                      )}

                      {/* Indicador triangular inferior (despliega Fase 3: Estiramiento final) */}
                      <div className="pt-2 flex justify-center">
                        <button
                          type="button"
                          onClick={() => togglePhase3(program.key)}
                          title={
                            isPhase3Open
                              ? 'Ocultar Fase 3: Estiramiento final'
                              : 'Ver Fase 3: Estiramiento final'
                          }
                          aria-expanded={isPhase3Open}
                          className="p-2 text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer"
                        >
                          <svg
                            viewBox="0 0 36 14"
                            fill="currentColor"
                            className={`w-9 h-3.5 transition-transform duration-200 ${
                              isPhase3Open ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          >
                            <polygon points="0,0 36,0 18,14" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sección: ¿Por qué elegir a Titan Forge? */}
      <WhyTitanForge />

      {/* Banner Final CTA: "¿LISTO PARA EMPEZAR?" */}
      <ReadyToStartCTA onOpenCalculator={onOpenCalculator} />
    </div>
  );
};
