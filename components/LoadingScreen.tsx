import React from 'react';
import { useGame } from '../contexts/GameContext';

export const LoadingScreen: React.FC = () => {
  const { loadingMessage } = useGame();

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-gray-900 text-white">
      <div className="relative">
        <div className="w-24 h-24 border-4 border-gray-700 rounded-full"></div>
        <div className="w-24 h-24 border-4 border-blue-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
      </div>
      
      <h2 className="mt-8 text-2xl font-bold tracking-wider animate-pulse text-blue-400">
        {loadingMessage || "LOADING..."}
      </h2>
      
      <div className="mt-4 flex gap-1">
        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
      
      <p className="mt-8 text-gray-500 text-xs uppercase tracking-widest">
        Initializing Physics Engine...
      </p>
    </div>
  );
};