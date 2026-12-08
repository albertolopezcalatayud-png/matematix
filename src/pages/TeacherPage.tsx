import { TopBar } from '@/components/Layout';
import { TeacherDashboard } from '@/components/teacher/TeacherDashboard';
import { useT } from '@/i18n';
import type { GroupDashboard } from '@/types/teacher';

export default function TeacherPage() {
  const { t } = useT();

  // Demo dashboard — in production this would come from the store
  const dashboard: GroupDashboard = {
    groupName: t('teacher_demo_group') ?? 'Mi clase',
    totalStudents: 0,
    students: [],
    averageByProcess: {},
    alerts: [],
  };

  return (
    <div className="min-h-dvh">
      <TopBar title={t('teacher_title') ?? 'Panel docente'} back="/adultos" />
      <main className="max-w-4xl mx-auto px-4 py-4">
        <TeacherDashboard
          dashboard={dashboard}
          onSelectStudent={() => {}}
          onExportReport={() => {}}
        />
      </main>
    </div>
  );
}
