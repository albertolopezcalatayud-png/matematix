import { Lock, Check, Play } from 'lucide-react';
import type { TrackBlock, TrackProgress } from '../../types/track';
import './TrackMap.css';

interface TrackMapProps {
  blocks: TrackBlock[];
  progress: TrackProgress[];
  currentBlockId: string;
  onSelectBlock: (blockId: string) => void;
}

export function TrackMap({ blocks, progress, currentBlockId, onSelectBlock }: TrackMapProps) {
  const getBlockStatus = (block: TrackBlock): 'locked' | 'current' | 'mastered' | 'available' => {
    const prog = progress.find(p => p.blockId === block.id);
    if (prog?.mastered) return 'mastered';
    if (block.id === currentBlockId) return 'current';

    // Comprobar prerequisito
    if (block.prerequisite) {
      const prereqProgress = progress.find(p => p.blockId === block.prerequisite);
      if (!prereqProgress?.mastered) return 'locked';
    }
    return 'available';
  };

  const getProgressPercent = (block: TrackBlock): number => {
    const prog = progress.find(p => p.blockId === block.id);
    if (!prog) return 0;
    return Math.round((prog.activitiesCompleted / block.totalActivities) * 100);
  };

  return (
    <div className="track-map">
      <h2 className="track-title">Bases del número</h2>
      <p className="track-subtitle">Tu camino para dominar los números</p>

      <div className="blocks-path">
        {blocks.map((block, i) => {
          const status = getBlockStatus(block);
          const percent = getProgressPercent(block);

          return (
            <div key={block.id} className="block-wrapper">
              {/* Conector entre bloques */}
              {i > 0 && (
                <div className={`connector ${
                  getBlockStatus(blocks[i - 1]) === 'mastered' ? 'active' : ''
                }`} />
              )}

              <button
                className={`block-node ${status}`}
                style={{
                  '--block-color': block.color,
                  '--block-color-light': block.color + '20',
                } as React.CSSProperties}
                onClick={() => status !== 'locked' && onSelectBlock(block.id)}
                disabled={status === 'locked'}
              >
                <div className="block-icon-wrapper">
                  {status === 'locked' && <Lock size={20} className="status-icon" />}
                  {status === 'mastered' && <Check size={20} className="status-icon" />}
                  {status === 'current' && <Play size={16} className="status-icon" />}
                  {status === 'available' && <span className="block-order">{block.order}</span>}
                  <span className="block-emoji">{block.icon}</span>
                </div>

                <div className="block-info">
                  <span className="block-name">{block.name}</span>
                  <span className="block-desc">{block.description}</span>
                </div>

                {/* Barra de progreso */}
                {status !== 'locked' && (
                  <div className="progress-bar-container">
                    <div
                      className="progress-bar-fill"
                      style={{ width: `${percent}%` }}
                    />
                    <span className="progress-text">{percent}%</span>
                  </div>
                )}

                {/* Badge de dominio */}
                {status === 'mastered' && (
                  <div className="mastery-badge">✅ Dominado</div>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
