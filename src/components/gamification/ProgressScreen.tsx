import { Flame, Trophy, Target, Star } from 'lucide-react';
import type { PersonalProgress, Achievement, AchievementCategory } from '../../types/gamification';
import './ProgressScreen.css';

interface ProgressScreenProps {
  progress: PersonalProgress;
  achievements: Achievement[];
}

const categoryInfo: Record<AchievementCategory, { label: string; icon: string; color: string }> = {
  constancy: { label: 'Constancia', icon: '🔥', color: '#c4956a' },
  improvement: { label: 'Superación', icon: '📈', color: '#5cb88a' },
  strategy: { label: 'Estrategia', icon: '🧠', color: '#7c6fbe' },
  exploration: { label: 'Exploración', icon: '🔍', color: '#5a9ab8' },
};

export function ProgressScreen({ progress, achievements }: ProgressScreenProps) {
  const unlockedByCategory = (cat: AchievementCategory) =>
    achievements.filter(a => a.category === cat && a.unlocked);
  const totalByCategory = (cat: AchievementCategory) =>
    achievements.filter(a => a.category === cat && !a.hidden);

  return (
    <div className="progress-screen">
      <h2 className="progress-title">Mi progreso</h2>

      {/* Stats principales */}
      <div className="stats-grid">
        <div className="stat-card">
          <Flame size={24} className="stat-icon flame" />
          <span className="stat-value">{progress.currentStreak}</span>
          <span className="stat-label">días seguidos</span>
        </div>
        <div className="stat-card">
          <Target size={24} className="stat-icon target" />
          <span className="stat-value">{progress.totalCorrect}</span>
          <span className="stat-label">aciertos</span>
        </div>
        <div className="stat-card">
          <Star size={24} className="stat-icon star" />
          <span className="stat-value">{progress.achievementsUnlocked}</span>
          <span className="stat-label">logros</span>
        </div>
        <div className="stat-card">
          <Trophy size={24} className="stat-icon trophy" />
          <span className="stat-value">{progress.longestStreak}</span>
          <span className="stat-label">mejor racha</span>
        </div>
      </div>

      {/* Objetivo semanal */}
      <div className="weekly-goal">
        <div className="weekly-header">
          <span className="weekly-title">Objetivo semanal</span>
          <span className="weekly-count">
            {progress.weeklyProgress}/{progress.weeklyGoal}
          </span>
        </div>
        <div className="weekly-bar-track">
          <div
            className="weekly-bar-fill"
            style={{ width: `${Math.min(100, (progress.weeklyProgress / progress.weeklyGoal) * 100)}%` }}
          />
        </div>
        {progress.weeklyProgress >= progress.weeklyGoal && (
          <span className="weekly-done">🎉 ¡Objetivo cumplido esta semana!</span>
        )}
      </div>

      {/* Logros por categoría */}
      <div className="achievements-section">
        <h3>Logros</h3>
        {(Object.keys(categoryInfo) as AchievementCategory[]).map(cat => {
          const info = categoryInfo[cat];
          const unlocked = unlockedByCategory(cat);
          const total = totalByCategory(cat);

          return (
            <div key={cat} className="category-group">
              <div className="category-header">
                <span>{info.icon} {info.label}</span>
                <span className="category-count">{unlocked.length}/{total.length}</span>
              </div>
              <div className="achievements-grid">
                {achievements
                  .filter(a => a.category === cat)
                  .filter(a => !a.hidden || a.unlocked)
                  .map(achievement => (
                    <div
                      key={achievement.id}
                      className={`achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`}
                      style={{ '--cat-color': info.color } as React.CSSProperties}
                    >
                      <span className="achievement-icon">
                        {achievement.unlocked ? achievement.icon : '🔒'}
                      </span>
                      <span className="achievement-name">{achievement.name}</span>
                      {achievement.unlocked ? (
                        <span className="achievement-desc">{achievement.description}</span>
                      ) : (
                        <span className="achievement-condition">{achievement.condition}</span>
                      )}
                      {achievement.progress !== undefined && !achievement.unlocked && (
                        <div className="achievement-progress-bar">
                          <div
                            className="achievement-progress-fill"
                            style={{ width: `${achievement.progress}%` }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Autonomía */}
      <div className="autonomy-section">
        <h3>Tu autonomía</h3>
        <p className="autonomy-desc">
          {progress.autonomyTrend === 'up'
            ? '📈 Cada vez necesitas menos ayuda. ¡Sigue así!'
            : progress.autonomyTrend === 'stable'
            ? '➡️ Vas constante. Los apoyos están ahí cuando los necesites.'
            : '💪 No te preocupes, usa los apoyos siempre que los necesites. Para eso están.'}
        </p>
      </div>
    </div>
  );
}
