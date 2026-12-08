import './Base10Blocks.css';

interface Base10BlocksProps {
  value: number;             // Número a representar (hasta 9999)
  interactive?: boolean;     // ¿El alumno puede añadir/quitar bloques?
  showLabels?: boolean;
}

export function Base10Blocks({ value, interactive: _interactive = false, showLabels = true }: Base10BlocksProps) {
  const thousands = Math.floor(value / 1000);
  const hundreds = Math.floor((value % 1000) / 100);
  const tens = Math.floor((value % 100) / 10);
  const ones = value % 10;

  const renderBlocks = (count: number, type: 'thousand' | 'hundred' | 'ten' | 'one') => {
    return Array.from({ length: count }, (_, i) => (
      <div key={`${type}-${i}`} className={`block block-${type}`} title={
        type === 'thousand' ? '1000' :
        type === 'hundred' ? '100' :
        type === 'ten' ? '10' : '1'
      }>
        {type === 'thousand' && <span className="block-inner">1000</span>}
        {type === 'hundred' && <span className="block-inner">100</span>}
      </div>
    ));
  };

  return (
    <div className="base10-container">
      <div className="base10-display">
        {thousands > 0 && (
          <div className="block-group">
            {showLabels && <span className="group-label">Millares</span>}
            <div className="blocks-row">{renderBlocks(thousands, 'thousand')}</div>
          </div>
        )}
        {hundreds > 0 && (
          <div className="block-group">
            {showLabels && <span className="group-label">Centenas</span>}
            <div className="blocks-row">{renderBlocks(hundreds, 'hundred')}</div>
          </div>
        )}
        {tens > 0 && (
          <div className="block-group">
            {showLabels && <span className="group-label">Decenas</span>}
            <div className="blocks-row">{renderBlocks(tens, 'ten')}</div>
          </div>
        )}
        {ones > 0 && (
          <div className="block-group">
            {showLabels && <span className="group-label">Unidades</span>}
            <div className="blocks-row">{renderBlocks(ones, 'one')}</div>
          </div>
        )}
      </div>
      <div className="base10-value">
        <span className="value-label">= </span>
        <span className="value-number">{value.toLocaleString('es-ES')}</span>
      </div>
    </div>
  );
}
