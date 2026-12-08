import type { TrackBlock } from '../../types/track';

export const BASES_DEL_NUMERO_BLOCKS: TrackBlock[] = [
  {
    id: 'B1_subitizacion',
    order: 1,
    name: 'Subitización y estimación',
    description: 'Reconocer cantidades de un vistazo y estimar sin contar. La base del sentido numérico.',
    icon: '👁️',
    color: '#5cb88a',
    masteryThreshold: 80,
    masteryConsecutive: 3,
    totalActivities: 60,
    activityTypes: ['subitize', 'estimate_quantity', 'compare'],
  },
  {
    id: 'B2_composicion',
    order: 2,
    name: 'Composición y descomposición',
    description: 'Entender que los números se forman combinando partes. 35 = 30 + 5 = 20 + 15.',
    icon: '🧩',
    color: '#5a9ab8',
    prerequisite: 'B1_subitizacion',
    masteryThreshold: 80,
    masteryConsecutive: 3,
    totalActivities: 60,
    activityTypes: ['compose', 'decompose'],
  },
  {
    id: 'B3_valor_posicional',
    order: 3,
    name: 'Valor posicional',
    description: 'El 3 en 345 no vale 3, vale 300. Entender qué vale cada cifra según su posición.',
    icon: '📍',
    color: '#7c6fbe',
    prerequisite: 'B2_composicion',
    masteryThreshold: 85,
    masteryConsecutive: 3,
    totalActivities: 50,
    activityTypes: ['place_value', 'expanded_form', 'estimate_line'],
  },
  {
    id: 'B4_hechos_numericos',
    order: 4,
    name: 'Hechos numéricos',
    description: 'Automatizar tablas, dobles, mitades y complementarios para liberar memoria de trabajo.',
    icon: '⚡',
    color: '#c4956a',
    prerequisite: 'B3_valor_posicional',
    masteryThreshold: 90,
    masteryConsecutive: 5,
    totalActivities: 80,
    activityTypes: ['times_table', 'doubles_halves', 'complements', 'spaced_practice'],
  },
  {
    id: 'B5_estimacion_avanzada',
    order: 5,
    name: 'Estimación avanzada',
    description: 'Estimar resultados antes de calcular: "4.8 × 21 es aprox. 5 × 20 = 100".',
    icon: '🎯',
    color: '#7da35e',
    prerequisite: 'B4_hechos_numericos',
    masteryThreshold: 75,
    masteryConsecutive: 3,
    totalActivities: 50,
    activityTypes: ['estimate_quantity', 'estimate_line', 'compare'],
  },
  {
    id: 'B6_resolucion_esquemas',
    order: 6,
    name: 'Resolución con esquemas visuales',
    description: 'Representar problemas con el modelo de barras antes de calcular. Ver el problema, no solo leerlo.',
    icon: '📐',
    color: '#bfb25e',
    prerequisite: 'B5_estimacion_avanzada',
    masteryThreshold: 75,
    masteryConsecutive: 3,
    totalActivities: 50,
    activityTypes: ['bar_model', 'identify_operation', 'schema_draw', 'multi_step'],
  },
];

// Criterios de desbloqueo: solo se abre el siguiente bloque cuando el anterior
// tiene mastered = true (3-5 sesiones consecutivas por encima del umbral SIN apoyos).
// El alumno puede volver a cualquier bloque ya dominado para repasar.

// Práctica espaciada (Bloque 4): una vez dominado, el sistema programa repasos
// automáticos a intervalos crecientes (1 día, 3 días, 7 días, 14 días, 30 días).
// Si en un repaso baja del umbral, se acorta el intervalo.
