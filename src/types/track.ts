// === TRACK «BASES DEL NÚMERO» ===

export interface TrackBlock {
  id: string;
  order: number;
  name: string;
  description: string;
  icon: string;
  color: string;
  prerequisite?: string;             // ID del bloque que debe estar dominado antes
  masteryThreshold: number;          // % acierto sin apoyos para considerar dominado
  masteryConsecutive: number;        // Sesiones consecutivas por encima del umbral
  activityTypes: ActivityType[];
  totalActivities: number;
}

export type ActivityType =
  | 'subitize'           // Ver puntos y decir cuántos (< 1s)
  | 'compare'            // ¿Cuál es mayor/menor?
  | 'estimate_line'      // Situar en recta numérica
  | 'estimate_quantity'   // ¿Cuántos hay aprox.?
  | 'compose'            // Componer: 3 decenas + 5 unidades = ?
  | 'decompose'          // Descomponer: 35 = ? decenas + ? unidades
  | 'place_value'        // ¿Qué vale el 3 en 345?
  | 'expanded_form'      // 345 = 300 + 40 + 5
  | 'times_table'        // Tablas de multiplicar (velocidad)
  | 'doubles_halves'     // Dobles y mitades
  | 'complements'        // Complementarios (a 10, a 100)
  | 'spaced_practice'    // Práctica espaciada mixta
  | 'bar_model'          // Modelo de barras Singapur
  | 'identify_operation' // Identificar la operación del problema
  | 'schema_draw'        // Dibujar esquema del problema
  | 'multi_step';        // Problemas de varios pasos

export interface TrackProgress {
  blockId: string;
  activitiesCompleted: number;
  activitiesCorrectNoSupport: number;
  currentStreak: number;             // Sesiones consecutivas por encima del umbral
  mastered: boolean;
  masteredDate?: Date;
  lastPracticeDate?: Date;
  spacedRepetitionDue?: Date;        // Siguiente repaso espaciado
}

export interface StudentTrackState {
  studentId: string;
  currentBlockId: string;
  progress: TrackProgress[];
  recommendedByProfile: boolean;     // ¿Lo recomendó la evaluación inicial?
  voluntaryAccess: boolean;          // ¿Accedió voluntariamente?
  startDate: Date;
}
