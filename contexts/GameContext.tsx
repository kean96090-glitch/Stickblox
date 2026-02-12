import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { GameState, GameContextType } from '../types';
import { useAuth } from './AuthContext';

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  // Initialize state based on auth status
  const [currentGameState, setCurrentGameState] = useState<GameState>(
    isAuthenticated ? GameState.LOBBY : GameState.AUTH
  );
  
  const [loadingMessage, setLoadingMessage] = useState<string | null>(null);

  // Sync state when auth changes
  useEffect(() => {
    if (isAuthenticated && currentGameState === GameState.AUTH) {
      setCurrentGameState(GameState.LOBBY);
    } else if (!isAuthenticated) {
      setCurrentGameState(GameState.AUTH);
    }
  }, [isAuthenticated, currentGameState]);

  const joinGame = async (gameId: string) => {
    setLoadingMessage("Launching client file...");
    setCurrentGameState(GameState.LOADING);
    
    // Simulate connection/loading delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setLoadingMessage(null);
    setCurrentGameState(GameState.IN_GAME);
  };

  const leaveGame = () => {
    setCurrentGameState(GameState.LOBBY);
    setLoadingMessage(null);
  };

  return (
    <GameContext.Provider value={{ 
      currentGameState, 
      setCurrentGameState, 
      joinGame, 
      leaveGame,
      loadingMessage 
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};