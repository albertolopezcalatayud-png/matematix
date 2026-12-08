// === PANEL PT / DOCENTE ===

export interface StudentSummary {
  id: string;
  name: string;
  course: string;
  avatar?: string;
  profile: import('./exercise').ProcessProfile;
  lastActivity: Date;
  trend: 'up' | 'stable' | 'down';     // Tendencia general
  alertProcesses: string[];              // Procesos que han bajado
  autonomyScore: number;                 // 0-100
  trackProgress?: {
    currentBlock: string;
    mastered: number;
    total: number;
  };
}

export interface GroupDashboard {
  groupName: string;
  totalStudents: number;
  students: StudentSummary[];
  averageByProcess: { [key: string]: number };
  alerts: GroupAlert[];
}

export interface GroupAlert {
  type: 'regression' | 'stagnation' | 'mastery';
  studentId: string;
  studentName: string;
  process: string;
  detail: string;
  date: Date;
}

export interface InterventionSuggestion {
  processId: string;
  processName: string;
  score: number;
  priority: 'high' | 'medium' | 'low';
  suggestion: string;
  activities: string[];
  estimatedDuration: string;
}

export interface ExportReport {
  studentId: string;
  studentName: string;
  reportType: 'diac' | 'pi' | 'family' | 'full';
  generatedAt: Date;
  sections: ReportSection[];
}

export interface ReportSection {
  title: string;
  content: string;
  data?: {
    process: string;
    initialScore: number;
    currentScore: number;
    trend: 'up' | 'stable' | 'down';
  }[];
}

// Sugerencias de intervención automáticas según perfil
export const INTERVENTION_LIBRARY: { [processId: string]: InterventionSuggestion } = {
  P1_low: {
    processId: 'P1',
    processName: 'Sentido numérico',
    score: 0,
    priority: 'high',
    suggestion: 'Priorizar el track Bases del número antes de contenido curricular. Las dificultades de cálculo pueden ser consecuencia de un sentido numérico débil.',
    activities: [
      'Subitización con puntos y objetos reales (5 min/día)',
      'Estimación en recta numérica vacía',
      'Comparación de magnitudes con apoyo visual',
      'Juegos de estimación de cantidades',
    ],
    estimatedDuration: '4-6 semanas (5 min/día)',
  },
  P2_low: {
    processId: 'P2',
    processName: 'Memoria de trabajo',
    score: 0,
    priority: 'high',
    suggestion: 'La memoria de trabajo limita el rendimiento. Mantener micropasos activos y reducir la carga de información por pantalla. Considerar valoración por el orientador.',
    activities: [
      'Ejercicios con datos siempre visibles (nunca de memoria)',
      'Descomposición en pasos: nunca más de 1 operación por pantalla',
      'Bloc de notas digital siempre disponible',
      'Cálculo mental progresivo: de 1 paso a 2',
    ],
    estimatedDuration: 'Apoyo continuo + revisión cada 4 semanas',
  },
  P3_low: {
    processId: 'P3',
    processName: 'Procesamiento visoespacial',
    score: 0,
    priority: 'medium',
    suggestion: 'Dificultades para leer tablas, interpretar gráficos y orientarse en geometría. Necesita guía paso a paso para contenido visual.',
    activities: [
      'Lectura guiada de tablas (flechas y resaltados)',
      'Geometría con manipulativos arrastrables',
      'Gráficos con ejes y datos señalizados',
    ],
    estimatedDuration: '3-4 semanas',
  },
  P4_low: {
    processId: 'P4',
    processName: 'Comprensión del enunciado',
    score: 0,
    priority: 'high',
    suggestion: 'Acierta cuando ve los números pero falla con el texto. Activar simplificación lingüística y trabajar la identificación de la operación.',
    activities: [
      'Enunciados simplificados + versión original para contrastar',
      'Subrayar palabras clave antes de resolver',
      'Ejercicios de «¿Qué me pide?» sin resolver',
      'Reformulación: que el alumno explique el problema con sus palabras',
    ],
    estimatedDuration: '4-6 semanas',
  },
  P5_low: {
    processId: 'P5',
    processName: 'Cálculo procedimental',
    score: 0,
    priority: 'medium',
    suggestion: 'Los algoritmos no están automatizados. Necesita ver los pasos y verificar cada uno antes de seguir.',
    activities: [
      'Algoritmos descompuestos con verificación intermedia',
      'Tabla de multiplicar consultable con un toque',
      'Detectar errores en operaciones resueltas',
      'Práctica espaciada de hechos numéricos (Bloque 4)',
    ],
    estimatedDuration: '6-8 semanas (práctica espaciada continua)',
  },
  P6_low: {
    processId: 'P6',
    processName: 'Razonamiento lógico',
    score: 0,
    priority: 'low',
    suggestion: 'Dificultad para ver patrones y transferir aprendizajes. Ofrecer estructura y ejemplo antes de cada ejercicio nuevo.',
    activities: [
      'Pistas de estructura antes del ejercicio',
      'Ejemplo resuelto siempre disponible',
      'Feedback explicativo extendido (no solo correcto/incorrecto)',
      'Secuencias y analogías con apoyo visual',
    ],
    estimatedDuration: '4-6 semanas',
  },
};
