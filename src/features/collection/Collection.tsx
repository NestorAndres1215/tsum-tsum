
import { tsumTsumData } from '../../data/tsumTsumData';
import type { TsumTsum } from '../../models/tsumTsum.model';

import TsumTsumCard from '../../components/tsum-tsum/TsumTsumCard/TsumTsumCard';

import './Collection.scss';

interface CollectionProps {
  discoveredCharacters: number[];
  onSelectCharacter: (character: TsumTsum) => void;
}

function Collection({
  discoveredCharacters,
  onSelectCharacter,
}: CollectionProps) {
  const discoveredCount = discoveredCharacters.length;
  const totalCharacters = tsumTsumData.length;

  return (
    <main className="collection">
      <section className="collection__content">
        <header className="collection__header">
          <span className="collection__subtitle">
            Una colección especial para ti
          </span>

          <h1 className="collection__title">
            ¡Nuestros Tsum Tsum!
          </h1>

          <p className="collection__description">
            Cada uno guarda un mensajito especial.
            <br />
            Haz clic en cada Tsum Tsum para descubrirlo.
          </p>

          <div className="collection__progress">
            <span className="collection__progress-text">
              Has descubierto {discoveredCount} de {totalCharacters} Tsum Tsum
            </span>

            <div className="collection__progress-track">
              <div
                className="collection__progress-fill"
                style={{
                  width: `${(discoveredCount / totalCharacters) * 100}%`,
                }}
              />
            </div>
          </div>
        </header>

        <div className="collection__grid">
          {tsumTsumData.map((character) => (
            <TsumTsumCard
              key={character.id}
              character={character}
              discovered={discoveredCharacters.includes(character.id)}
              onClick={onSelectCharacter}
            />
          ))}
        </div>

        <p className="collection__footer">
          Con mucho cariño, para ti ♥
        </p>
      </section>
    </main>
  );
}

export default Collection;
