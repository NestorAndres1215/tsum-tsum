
import type { TsumTsum } from '../../../models/tsumTsum.model';

import './TsumTsumCard.scss';

interface TsumTsumCardProps {
  character: TsumTsum;
  discovered: boolean;
  onClick: (character: TsumTsum) => void;
}

function TsumTsumCard({
  character,
  discovered,
  onClick,
}: TsumTsumCardProps) {
  return (
    <button
      className={`tsum-card ${discovered ? 'tsum-card--discovered' : ''}`}
      type="button"
      onClick={() => onClick(character)}
    >
      <div className="tsum-card__image-container">
        <img
          className="tsum-card__image"
          src={character.image}
          alt={character.name}
          loading="lazy"
        />

        {discovered && (
          <span className="tsum-card__check">
            ✓
          </span>
        )}
      </div>

      <span className="tsum-card__name">
        {character.name}
      </span>

      {discovered && (
        <span className="tsum-card__status">
          Descubierto ♥
        </span>
      )}
    </button>
  );
}

export default TsumTsumCard;
