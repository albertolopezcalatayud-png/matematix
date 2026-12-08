import { TopBar } from '@/components/Layout';
import { AccessibilityPanel } from '@/components/accessibility/AccessibilityPanel';
import { useT } from '@/i18n';
import { useAccessibility } from '@/hooks/useAccessibility';

export default function AccessibilityPage() {
  const { t } = useT();
  const { config, updateConfig, applyPreset } = useAccessibility();

  return (
    <div className="min-h-dvh">
      <TopBar title={t('accessibility_title') ?? 'Accesibilidad'} back="/ajustes" />
      <main className="max-w-xl mx-auto px-4 py-4">
        <AccessibilityPanel
          config={config}
          presets={[]}
          onUpdateConfig={updateConfig}
          onApplyPreset={applyPreset}
        />
      </main>
    </div>
  );
}
