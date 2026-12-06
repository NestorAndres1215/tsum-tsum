
import { useState } from 'react';

import Welcome from './features/welcome/Welcome';
import Introduction from './features/introduction/Introduction';
import Collection from './features/collection/Collection';
import Dedication from './features/dedication/Dedication';

import type { TsumTsum } from './models/tsumTsum.model';

import './App.scss';
import Finale from './features/finale/Finale';

type Scene =
  | 'welcome'
  | 'introduction'
  | 'collection'
  | 'dedication'
  | 'finale';

function App() {
  const [currentScene, setCurrentScene] = useState<Scene>('welcome');

  const [selectedCharacter, setSelectedCharacter] =
    useState<TsumTsum | null>(null);

  const [discoveredCharacters, setDiscoveredCharacters] =
    useState<number[]>([]);

  const handleSelectCharacter = (character: TsumTsum) => {
    setSelectedCharacter(character);
    setCurrentScene('dedication');
  };

  const handleBackToCollection = () => {
    if (!selectedCharacter) {
      return;
    }

    const updatedCharacters = discoveredCharacters.includes(
      selectedCharacter.id,
    )
      ? discoveredCharacters
      : [...discoveredCharacters, selectedCharacter.id];

    setDiscoveredCharacters(updatedCharacters);
    setSelectedCharacter(null);

    if (updatedCharacters.length === 10) {
      setCurrentScene('finale');
      return;
    }

    setCurrentScene('collection');
  };

  switch (currentScene) {
    case 'welcome':
      return (
        <Welcome
          onContinue={() => setCurrentScene('introduction')}
        />
      );

    case 'introduction':
      return (
        <Introduction
          onContinue={() => setCurrentScene('collection')}
        />
      );

    case 'collection':
      return (
        <Collection
          discoveredCharacters={discoveredCharacters}
          onSelectCharacter={handleSelectCharacter}
        />
      );

    case 'dedication':
      if (!selectedCharacter) {
        return null;
      }

      return (
        <Dedication
          character={selectedCharacter}
          onBack={handleBackToCollection}
        />
      );

    case 'finale':
      return <Finale />;

    default:
      return null;
  }
}

export default App;
