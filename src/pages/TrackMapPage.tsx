import { useState } from 'react';
import { TopBar } from '@/components/Layout';
import { TrackMap } from '@/components/tracks/TrackMap';
import { useT } from '@/i18n';
import { BASES_DEL_NUMERO_BLOCKS } from '@/data/bases-del-numero/blocks';
import type { TrackProgress } from '@/types/track';

export default function TrackMapPage() {
  const { t } = useT();
  const [currentBlock, setCurrentBlock] = useState(BASES_DEL_NUMERO_BLOCKS[0].id);

  // Load progress from localStorage
  const stored = localStorage.getItem('mat_track_progress');
  const progress: TrackProgress[] = stored ? JSON.parse(stored) : BASES_DEL_NUMERO_BLOCKS.map(b => ({
    blockId: b.id,
    completed: 0,
    total: b.masteryThreshold,
    mastered: false,
    lastPractice: null,
  }));

  return (
    <div className="min-h-dvh">
      <TopBar title={t('bases_title') ?? 'Bases del número'} back="/" />
      <main className="max-w-xl mx-auto px-4 py-4">
        <TrackMap
          blocks={BASES_DEL_NUMERO_BLOCKS}
          progress={progress}
          currentBlockId={currentBlock}
          onSelectBlock={setCurrentBlock}
        />
      </main>
    </div>
  );
}
