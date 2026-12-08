// === TIPOS DE EJERCICIO Y SISTEMA DE APOYOS ===

export type ExerciseType =
  | 'multiple_choice'
  | 'true_false'
  | 'fill_dropdown'
  | 'match_columns'
  | 'order'
  | 'select_in_image'
  | 'complete_schema';

export type DifficultyLevel = 'basico' | 'intermedio' | 'avanzado';

export type SubjectArea =
  | 'aritmetica'
  | 'algebra'
  | 'geometria'
  | 'estadistica'
  | 'fisica'
  | 'quimica'
  | 'biologia';

// === PERFIL DE PROCESOS (viene de la evaluación inicial) ===

export interface ProcessProfile {
  P1_sentido_numerico: number;      // 1-5
  P2_memoria_trabajo: number;       // 1-5
  P3_visoespacial: number;          // 1-5
  P4_comprension_enunciado: number; // 1-5
  P5_calculo_procedimental: number; // 1-5
  P6_razonamiento_logico: number;   // 1-5
}

// === APOYOS ===

export type SupportLevel = 'access' | 'activatable' | 'microsteps';

export interface SupportConfig {
  // Nivel 1: Apoyos de acceso (siempre activos si el perfil lo requiere)
  numberLine: boolean;              // Recta numérica siempre visible
  visualQuantities: boolean;        // Representación visual de cantidades
  simplifiedLanguage: boolean;      // Enunciado simplificado
  highlightedKeywords: boolean;     // Palabras clave resaltadas
  dataAlwaysVisible: boolean;       // Datos del problema siempre visibles
  digitalNotepad: boolean;          // Bloc de notas digital

  // Nivel 2: Apoyos activables (el alumno los pide)
  progressiveHints: boolean;        // Pistas progresivas (3 niveles)
  solvedExample: boolean;           // Ejemplo resuelto similar
  vocabularyHelp: boolean;          // Ayuda de vocabulario
  operationIdentifier: boolean;     // «¿Qué me pide?» con la operación
  multiplicationTable: boolean;     // Tabla de multiplicar consultable
  stepByStepAlgorithm: boolean;     // Algoritmo descompuesto en pasos

  // Nivel 3: Micropasos (descomposición automática)
  microStepsEnabled: boolean;       // Descomponer en pasos con feedback
  intermediateCheck: boolean;       // Verificación intermedia
  structureHints: boolean;          // Pistas de estructura antes del ejercicio
}

export interface RepresentationType {
  id: string;
  name: string;
  icon: string;
  areas: SubjectArea[];             // En qué áreas se usa
  description: string;
}

// Representaciones múltiples disponibles
export const REPRESENTATIONS: RepresentationType[] = [
  {
    id: 'number_line',
    name: 'Recta numérica',
    icon: '📏',
    areas: ['aritmetica', 'algebra'],
    description: 'Recta numérica interactiva para situar y comparar números'
  },
  {
    id: 'base10_blocks',
    name: 'Bloques base 10',
    icon: '🧱',
    areas: ['aritmetica'],
    description: 'Unidades, decenas, centenas como bloques manipulables'
  },
  {
    id: 'fraction_bars',
    name: 'Barras de fracción',
    icon: '📊',
    areas: ['aritmetica'],
    description: 'Barras divididas para visualizar fracciones y equivalencias'
  },
  {
    id: 'bar_model',
    name: 'Modelo de barras',
    icon: '📐',
    areas: ['aritmetica', 'algebra'],
    description: 'Modelo Singapur para problemas: representar datos como barras'
  },
  {
    id: 'balance',
    name: 'Balanza',
    icon: '⚖️',
    areas: ['algebra'],
    description: 'Balanza para visualizar ecuaciones y equilibrio'
  },
  {
    id: 'coordinate_plane',
    name: 'Plano cartesiano',
    icon: '📈',
    areas: ['algebra', 'geometria', 'estadistica'],
    description: 'Plano de coordenadas interactivo'
  },
  {
    id: 'geometric_shapes',
    name: 'Figuras manipulables',
    icon: '🔷',
    areas: ['geometria'],
    description: 'Figuras geométricas arrastrables y rotables'
  },
  {
    id: 'pie_chart',
    name: 'Diagrama circular',
    icon: '🥧',
    areas: ['estadistica'],
    description: 'Gráficos circulares interactivos para porcentajes y proporciones'
  }
];

// === EJERCICIO CON APOYOS ===

export interface Exercise {
  id: string;
  type: ExerciseType;
  area: SubjectArea;
  difficulty: DifficultyLevel;
  course: string;                   // '1ESO', '2ESO', etc.
  block: string;                    // 'B1_Numeros_Naturales', etc.

  // Contenido
  statement: string;                // Enunciado original
  statementSimplified?: string;     // Enunciado simplificado (nivel lingüístico reducido)
  keywords?: string[];              // Palabras clave del enunciado
  data?: string[];                  // Datos del problema (siempre visibles si apoyo activo)
  operation?: string;               // Operación que pide (para el apoyo «¿Qué me pide?»)

  // Opciones/respuesta según tipo
  options?: string[];               // Para multiple_choice, true_false
  correctAnswer: string | string[]; // Respuesta correcta
  matchPairs?: [string, string][];  // Para match_columns
  orderItems?: string[];            // Para order (en orden correcto)

  // Sistema de apoyos
  hints: string[];                  // 3 pistas progresivas (de general a específica)
  solvedExampleId?: string;         // ID de un ejercicio análogo resuelto
  vocabularyTerms?: { term: string; definition: string }[];

  // Micropasos
  microSteps?: MicroStep[];

  // Representaciones visuales disponibles
  availableRepresentations: string[]; // IDs de RepresentationType

  // Feedback
  feedbackCorrect: string;
  feedbackIncorrect: string;
  feedbackExplanation: string;      // Explicación detallada (no solo correcto/incorrecto)

  // Metadatos curriculares
  saberesBasicos?: string[];        // Saberes básicos LOMLOE que trabaja
  competenciasClave?: string[];     // Competencias clave
}

export interface MicroStep {
  id: string;
  order: number;
  instruction: string;              // «Primero, identifica los datos del problema»
  expectedAction: string;           // Lo que el alumno debe hacer
  hint?: string;                    // Pista específica de este paso
  feedback: string;                 // Feedback al completar este paso
}

// === REGISTRO DE USO DE APOYOS (para el perfil del alumno) ===

export interface SupportUsageRecord {
  exerciseId: string;
  timestamp: Date;
  supportsUsed: string[];           // IDs de apoyos usados
  microStepsNeeded: boolean;
  hintsUsed: number;                // 0, 1, 2 o 3
  solvedExampleViewed: boolean;
  representationsUsed: string[];
  timeSpent: number;                // ms
  correct: boolean;
  attemptsBeforeCorrect: number;
}

// Índice de autonomía: evolución del alumno
export interface AutonomyIndex {
  date: Date;
  totalExercises: number;
  withoutSupports: number;          // Resueltos sin ningún apoyo
  withHintsOnly: number;            // Solo pistas
  withMicroSteps: number;           // Necesitó micropasos
  averageHints: number;             // Media de pistas usadas
  score: number;                    // 0-100, calculado
}
