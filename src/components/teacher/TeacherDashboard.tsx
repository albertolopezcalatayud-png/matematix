import { useState } from 'react';
import { TrendingUp, TrendingDown, Minus, AlertTriangle, Download, Users } from 'lucide-react';
import { INTERVENTION_LIBRARY } from '../../types/teacher';
import type { GroupDashboard, StudentSummary, InterventionSuggestion } from '../../types/teacher';
import type { ProcessProfile } from '../../types/exercise';
import './TeacherDashboard.css';

interface TeacherDashboardProps {
  dashboard: GroupDashboard;
  onSelectStudent: (studentId: string) => void;
  onExportReport: (studentId: string, type: 'diac' | 'pi' | 'family') => void;
}

type View = 'group' | 'student' | 'interventions' | 'export';

export function TeacherDashboard({ dashboard, onSelectStudent: _onSelectStudent, onExportReport }: TeacherDashboardProps) {
  const [view, setView] = useState<View>('group');
  const [selectedStudent, setSelectedStudent] = useState<StudentSummary | null>(null);
  const [sortBy, setSortBy] = useState<'name' | 'trend' | 'autonomy'>('trend');

  const sortedStudents = [...dashboard.students].sort((a, b) => {
    if (sortBy === 'trend') {
      const order = { down: 0, stable: 1, up: 2 };
      return order[a.trend] - order[b.trend]; // Los que bajan primero
    }
    if (sortBy === 'autonomy') return a.autonomyScore - b.autonomyScore;
    return a.name.localeCompare(b.name);
  });

  const TrendIcon = ({ trend }: { trend: 'up' | 'stable' | 'down' }) => {
    if (trend === 'up') return <TrendingUp size={16} className="trend-up" />;
    if (trend === 'down') return <TrendingDown size={16} className="trend-down" />;
    return <Minus size={16} className="trend-stable" />;
  };

  const processLabels: Record<string, string> = {
    P1_sentido_numerico: 'Sentido numérico',
    P2_memoria_trabajo: 'Memoria de trabajo',
    P3_visoespacial: 'Visoespacial',
    P4_comprension_enunciado: 'Comprensión enunciado',
    P5_calculo_procedimental: 'Cálculo procedimental',
    P6_razonamiento_logico: 'Razonamiento lógico',
  };

  const getScoreColor = (score: number) => {
    if (score >= 4) return '#5cb88a';
    if (score === 3) return '#bfb25e';
    if (score === 2) return '#c4956a';
    return '#c0392b';
  };

  const getInterventions = (profile: ProcessProfile): InterventionSuggestion[] => {
    const interventions: InterventionSuggestion[] = [];
    const entries = Object.entries(profile) as [string, number][];
    for (const [key, value] of entries) {
      if (value <= 2) {
        const processNum = key.split('_')[0]; // P1, P2, etc.
        const libKey = `${processNum}_low`;
        if (INTERVENTION_LIBRARY[libKey]) {
          interventions.push({ ...INTERVENTION_LIBRARY[libKey], score: value });
        }
      }
    }
    return interventions.sort((a, b) => a.score - b.score);
  };

  // === PANTALLA 1: DASHBOARD DE GRUPO ===
  if (view === 'group') {
    return (
      <div className="teacher-dashboard">
        <div className="dash-header">
          <div>
            <h2><Users size={20} /> {dashboard.groupName}</h2>
            <span className="student-count">{dashboard.totalStudents} alumnos</span>
          </div>
          <div className="sort-controls">
            <span className="sort-label">Ordenar:</span>
            <button className={sortBy === 'trend' ? 'active' : ''} onClick={() => setSortBy('trend')}>Tendencia</button>
            <button className={sortBy === 'autonomy' ? 'active' : ''} onClick={() => setSortBy('autonomy')}>Autonomía</button>
            <button className={sortBy === 'name' ? 'active' : ''} onClick={() => setSortBy('name')}>Nombre</button>
          </div>
        </div>

        {/* Alertas */}
        {dashboard.alerts.length > 0 && (
          <div className="alerts-panel">
            <h3><AlertTriangle size={16} /> Alertas</h3>
            {dashboard.alerts.slice(0, 5).map((alert, i) => (
              <div key={i} className={`alert-item ${alert.type}`}>
                <strong>{alert.studentName}</strong>: {alert.detail}
              </div>
            ))}
          </div>
        )}

        {/* Lista de alumnos */}
        <div className="students-list">
          {sortedStudents.map(student => (
            <button
              key={student.id}
              className="student-card"
              onClick={() => {
                setSelectedStudent(student);
                setView('student');
              }}
            >
              <div className="student-main">
                <span className="student-name">{student.name}</span>
                <TrendIcon trend={student.trend} />
              </div>

              {/* Mini perfil de procesos */}
              <div className="mini-profile">
                {Object.entries(student.profile).map(([key, value]) => (
                  <div
                    key={key}
                    className="mini-bar"
                    style={{ '--bar-height': `${(value as number) * 20}%`, '--bar-color': getScoreColor(value as number) } as React.CSSProperties}
                    title={`${processLabels[key]}: ${value}`}
                  />
                ))}
              </div>

              <div className="student-meta">
                <span className="autonomy-score">Autonomía: {student.autonomyScore}%</span>
                {student.alertProcesses.length > 0 && (
                  <span className="alert-badge">⚠ {student.alertProcesses.length}</span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // === PANTALLA 2: PERFIL INDIVIDUAL ===
  if (view === 'student' && selectedStudent) {
    return (
      <div className="teacher-dashboard">
        <button className="back-btn" onClick={() => setView('group')}>← Volver al grupo</button>
        <h2>{selectedStudent.name}</h2>
        <span className="student-course">{selectedStudent.course}</span>

        {/* Perfil hexagonal (simplificado como barras) */}
        <div className="profile-chart">
          <h3>Perfil de procesos</h3>
          {Object.entries(selectedStudent.profile).map(([key, value]) => (
            <div key={key} className="process-row">
              <span className="process-label">{processLabels[key]}</span>
              <div className="process-bar-track">
                <div
                  className="process-bar-fill"
                  style={{ width: `${(value as number) * 20}%`, background: getScoreColor(value as number) }}
                />
              </div>
              <span className="process-score" style={{ color: getScoreColor(value as number) }}>
                {value as number}/5
              </span>
            </div>
          ))}
        </div>

        {/* Track Bases del número */}
        {selectedStudent.trackProgress && (
          <div className="track-status">
            <h3>Track «Bases del número»</h3>
            <p>Bloque actual: {selectedStudent.trackProgress.currentBlock}</p>
            <p>Dominados: {selectedStudent.trackProgress.mastered}/{selectedStudent.trackProgress.total}</p>
          </div>
        )}

        <div className="student-actions">
          <button onClick={() => setView('interventions')}>
            Ver sugerencias de intervención
          </button>
          <button onClick={() => setView('export')}>
            <Download size={16} /> Exportar informe
          </button>
        </div>
      </div>
    );
  }

  // === PANTALLA 3: SUGERENCIAS DE INTERVENCIÓN ===
  if (view === 'interventions' && selectedStudent) {
    const interventions = getInterventions(selectedStudent.profile);
    return (
      <div className="teacher-dashboard">
        <button className="back-btn" onClick={() => setView('student')}>← Volver al perfil</button>
        <h2>Sugerencias de intervención</h2>
        <p className="subtitle">{selectedStudent.name}</p>

        {interventions.length === 0 ? (
          <div className="no-interventions">
            Todos los procesos están en nivel adecuado. No se requieren intervenciones prioritarias.
          </div>
        ) : (
          interventions.map(intervention => (
            <div key={intervention.processId} className={`intervention-card priority-${intervention.priority}`}>
              <div className="intervention-header">
                <span className="intervention-process">{intervention.processName}</span>
                <span className={`priority-badge ${intervention.priority}`}>
                  {intervention.priority === 'high' ? 'Prioritaria' :
                   intervention.priority === 'medium' ? 'Media' : 'Baja'}
                </span>
              </div>
              <p className="intervention-suggestion">{intervention.suggestion}</p>
              <div className="intervention-activities">
                <strong>Actividades recomendadas:</strong>
                <ul>
                  {intervention.activities.map((act, i) => <li key={i}>{act}</li>)}
                </ul>
              </div>
              <span className="intervention-duration">⏱ {intervention.estimatedDuration}</span>
            </div>
          ))
        )}
      </div>
    );
  }

  // === PANTALLA 4: EXPORTAR INFORME ===
  if (view === 'export' && selectedStudent) {
    return (
      <div className="teacher-dashboard">
        <button className="back-btn" onClick={() => setView('student')}>← Volver al perfil</button>
        <h2>Exportar informe</h2>
        <p className="subtitle">{selectedStudent.name}</p>

        <div className="export-options">
          <button className="export-card" onClick={() => onExportReport(selectedStudent.id, 'diac')}>
            <span className="export-icon">📋</span>
            <span className="export-title">Informe para DIAC</span>
            <span className="export-desc">Perfil de procesos, evolución temporal, niveles de apoyo activos, recomendaciones</span>
          </button>

          <button className="export-card" onClick={() => onExportReport(selectedStudent.id, 'pi')}>
            <span className="export-icon">📝</span>
            <span className="export-title">Informe para PI</span>
            <span className="export-desc">Objetivos trabajados, progreso en el track, apoyos utilizados, sugerencias</span>
          </button>

          <button className="export-card" onClick={() => onExportReport(selectedStudent.id, 'family')}>
            <span className="export-icon">👨‍👩‍👧</span>
            <span className="export-title">Informe para familias</span>
            <span className="export-desc">Lenguaje accesible, progreso general, fortalezas y áreas de mejora, recomendaciones para casa</span>
          </button>
        </div>
      </div>
    );
  }

  return null;
}
