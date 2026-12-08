// === GAMIFICACIÓN SIN ANSIEDAD ===

export type AchievementCategory = 'constancy' | 'improvement' | 'strategy' | 'exploration';

export interface Achievement {
  id: string;
  category: AchievementCategory;
  name: string;
  description: string;
  icon: string;
  condition: string;              // Descripción legible de cómo se desbloquea
  unlocked: boolean;
  unlockedDate?: Date;
  progress?: number;              // 0-100 para logros progresivos
  hidden?: boolean;               // Logro sorpresa (no se ve hasta desbloquearlo)
}

// 4 categorías de logros — ninguno basado en comparación con otros alumnos
export const ACHIEVEMENT_TEMPLATES: Omit<Achievement, 'unlocked' | 'unlockedDate' | 'progress'>[] = [
  // === CONSTANCIA (entrar y practicar) ===
  { id: 'first_session', category: 'constancy', name: 'Primer paso', description: 'Completaste tu primera sesión', icon: '🌱', condition: 'Completar 1 sesión' },
  { id: 'week_streak_3', category: 'constancy', name: 'Tres días seguidos', description: '¡3 días practicando sin faltar!', icon: '🔥', condition: '3 días consecutivos con al menos 1 ejercicio' },
  { id: 'week_streak_7', category: 'constancy', name: 'Semana completa', description: 'Toda la semana practicando', icon: '⭐', condition: '7 días consecutivos' },
  { id: 'month_streak', category: 'constancy', name: 'Un mes entero', description: '30 días seguidos. ¡Increíble!', icon: '🏆', condition: '30 días consecutivos' },
  { id: 'exercises_50', category: 'constancy', name: 'Medio centenar', description: '50 ejercicios completados', icon: '📚', condition: 'Completar 50 ejercicios' },
  { id: 'exercises_500', category: 'constancy', name: 'Quinientos', description: '¡500 ejercicios!', icon: '💪', condition: 'Completar 500 ejercicios' },

  // === SUPERACIÓN (mejorar respecto a uno mismo) ===
  { id: 'first_no_support', category: 'improvement', name: 'Sin ayuda', description: 'Resolviste un ejercicio sin usar ningún apoyo', icon: '🦅', condition: '1 ejercicio correcto sin apoyos' },
  { id: 'process_up', category: 'improvement', name: 'Subiendo', description: 'Un proceso subió un punto en la recalibración', icon: '📈', condition: 'Subir 1 punto en un proceso' },
  { id: 'block_mastered', category: 'improvement', name: 'Bloque dominado', description: '¡Has dominado un bloque del track!', icon: '🎯', condition: 'Dominar 1 bloque de Bases del número' },
  { id: 'track_complete', category: 'improvement', name: 'Bases sólidas', description: 'Has completado todo el track Bases del número', icon: '🏅', condition: 'Dominar los 6 bloques' },
  { id: 'autonomy_up', category: 'improvement', name: 'Más autónomo', description: 'Tu índice de autonomía subió 10 puntos', icon: '🚀', condition: 'Índice de autonomía +10 en un mes' },
  { id: 'less_hints', category: 'improvement', name: 'Menos pistas', description: 'Esta semana usaste menos pistas que la anterior', icon: '🧠', condition: 'Media de pistas usadas menor que la semana anterior' },

  // === ESTRATEGIA (usar bien los apoyos) ===
  { id: 'used_hint', category: 'strategy', name: 'Pedir ayuda es de sabios', description: 'Usaste una pista y luego acertaste', icon: '💡', condition: 'Usar pista + acertar en el mismo ejercicio' },
  { id: 'used_example', category: 'strategy', name: 'Aprender del ejemplo', description: 'Consultaste un ejemplo resuelto', icon: '📖', condition: 'Abrir un ejemplo resuelto' },
  { id: 'notepad_user', category: 'strategy', name: 'Calculadora manual', description: 'Usaste el bloc de notas para hacer cálculos', icon: '📝', condition: 'Escribir en el bloc de notas' },
  { id: 'microsteps_complete', category: 'strategy', name: 'Paso a paso', description: 'Completaste todos los micropasos de un ejercicio', icon: '🪜', condition: 'Completar los micropasos de 1 ejercicio' },
  { id: 'retry_success', category: 'strategy', name: 'No me rindo', description: 'Fallaste, lo intentaste de nuevo y acertaste', icon: '💪', condition: 'Fallar + reintentar + acertar' },

  // === EXPLORACIÓN (probar cosas nuevas) ===
  { id: 'tried_representation', category: 'exploration', name: 'Otra manera de verlo', description: 'Probaste una representación visual nueva', icon: '🔍', condition: 'Usar una representación por primera vez' },
  { id: 'all_areas', category: 'exploration', name: 'Todoterreno', description: 'Has practicado en todas las áreas', icon: '🌍', condition: 'Al menos 1 ejercicio en cada área' },
  { id: 'tried_harder', category: 'exploration', name: 'Un reto más', description: 'Probaste un ejercicio de nivel superior al tuyo', icon: '⬆️', condition: 'Intentar un ejercicio de dificultad superior', hidden: true },
];

// Feedback motivacional adaptado al perfil
export interface MotivationalFeedback {
  profileType: string;
  onCorrect: string[];
  onIncorrect: string[];
  onStreak: string[];
  onStreakBreak: string[];          // Nunca penalizar; normalizar
}

export const MOTIVATIONAL_FEEDBACK: MotivationalFeedback[] = [
  {
    profileType: 'default',
    onCorrect: ['¡Bien hecho!', '¡Correcto!', '¡Genial!', '¡Sigue así!'],
    onIncorrect: ['No pasa nada, inténtalo de nuevo', 'Casi, fíjate bien', 'Los errores nos enseñan'],
    onStreak: ['¡{n} días seguidos! Vas muy bien', '¡Racha de {n}! Eres constante'],
    onStreakBreak: ['¡Hola de nuevo! Retomamos donde lo dejaste', 'Cada día que practicas cuenta'],
  },
  {
    profileType: 'anxiety',
    onCorrect: ['Bien', 'Correcto', 'Eso es'],
    onIncorrect: ['Vamos a verlo de otra manera', 'Normal equivocarse, es parte del proceso'],
    onStreak: ['Llevas {n} días — a tu ritmo, que es el bueno'],
    onStreakBreak: ['Bienvenido/a de vuelta', 'Seguimos desde donde lo dejamos'],
  },
  {
    profileType: 'adhd',
    onCorrect: ['¡Boom! ¡Acertaste!', '¡Rápido y bien!', '¡Crack!'],
    onIncorrect: ['¡Casi! Un intento más', '¡Venga, que lo tienes!'],
    onStreak: ['🔥 ¡{n} días seguidos! ¡Eres una máquina!'],
    onStreakBreak: ['¡Hey! ¿Listo para unos ejercicios rápidos?'],
  },
  {
    profileType: 'tea',
    onCorrect: ['Respuesta correcta.', 'Correcto. Siguiente ejercicio.'],
    onIncorrect: ['Respuesta incorrecta. La respuesta correcta es: {answer}'],
    onStreak: ['Sesión {n} completada.'],
    onStreakBreak: ['Sesión iniciada.'],
  },
];

// Progreso personal (nunca rankings)
export interface PersonalProgress {
  totalExercises: number;
  totalCorrect: number;
  currentStreak: number;            // Días consecutivos
  longestStreak: number;
  achievementsUnlocked: number;
  achievementsTotal: number;
  weeklyGoal: number;               // Ejercicios/semana (configurable)
  weeklyProgress: number;
  autonomyTrend: 'up' | 'stable' | 'down';
}
