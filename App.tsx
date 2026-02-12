import React from 'react';
import { GameProvider, useGame } from './contexts/GameContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AuthForms } from './components/AuthForms';
import { Lobby } from './components/Lobby';
import { LoadingScreen } from './components/LoadingScreen';
import { GameScene } from './game/GameScene';
import { GameState } from './types';
import { KeyboardControls } from '@react-three/drei';

const AppContent = () => {
  const { currentGameState } = useGame();
  const { isAuthenticated } = useAuth();

  // If not authenticated, always show AuthForms regardless of game state
  if (!isAuthenticated) {
    return <AuthForms />;
  }

  switch (currentGameState) {
    case GameState.AUTH:
      return <AuthForms />; 
    case GameState.LOBBY:
      return <Lobby />;
    case GameState.LOADING:
      return <LoadingScreen />;
    case GameState.IN_GAME:
      return <GameScene />;
    default:
      return <div className="text-white flex items-center justify-center h-full">Unknown State</div>;
  }
};

const keyboardMap = [
  { name: 'forward', keys: ['ArrowUp', 'w', 'W'] },
  { name: 'backward', keys: ['ArrowDown', 's', 'S'] },
  { name: 'left', keys: ['ArrowLeft', 'a', 'A'] },
  { name: 'right', keys: ['ArrowRight', 'd', 'D'] },
  { name: 'jump', keys: ['Space'] },
  { name: 'run', keys: ['Shift'] },
];

function App() {
  return (
    <div className="w-full h-screen bg-gray-900 text-white overflow-hidden select-none">
      <AuthProvider>
        <GameProvider>
          <KeyboardControls map={keyboardMap}>
            <AppContent />
          </KeyboardControls>
        </GameProvider>
      </AuthProvider>
    </div>
  );
}

export default App;