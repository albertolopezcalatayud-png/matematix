import { TopBar } from '@/components/Layout';
import { ProgressScreen } from '@/components/gamification/ProgressScreen';
import { useT } from '@/i18n';
import type { PersonalProgress, Achievement } from '@/types/gamification';

export default function ProgressNEAEPage() {
  const { t } = useT();

  // Load from localStorage or use defaults
  const stored = localStorage.getItem('mat_gamification');
  const data = stored ? JSON.parse(stored) : null;

  const progress: PersonalProgress = data?.progress ?? {
    totalExercises: 0,
    totalCorrect: 0,
    currentStreak: 0,
    bestStreak: 0,
    weeklyGoal: 20,
    weeklyCompleted: 0,
    lastPractice: null,
    level: 1,
    xp: 0,
    xpToNextLevel: 100,
  };

  const achievements: Achievement[] = data?.achievements ?? [];

  return (
    <div className="min-h-dvh">
      <TopBar title={t('achievements_title') ?? 'Mis logros'} back="/" />
      <main className="max-w-xl mx-auto px-4 py-4">
        <ProgressScreen progress={progress} achievements={achievements} />
      </main>
    </div>
  );
}
