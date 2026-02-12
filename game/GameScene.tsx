import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import { Sky, PointerLockControls } from '@react-three/drei';
import { PlayerCharacter } from './PlayerCharacter';
import { GameMap } from './GameMap';
import { MobileControls } from '../components/MobileControls';
import { ChatWindow } from '../components/ChatWindow';

// Fix: Augment JSX.IntrinsicElements to include R3F elements for strict TS setups
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      directionalLight: any;
    }
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      directionalLight: any;
    }
  }
}

export const GameScene: React.FC = () => {
  return (
    <div className="relative w-full h-full bg-blue-300">
      <Canvas shadows camera={{ fov: 75, position: [0, 5, 10] }}>
        {/* Lights */}
        <ambientLight intensity={0.5} />
        <directionalLight 
          position={[10, 20, 10]} 
          intensity={1} 
          castShadow 
          shadow-mapSize={[2048, 2048]}
        />
        <Sky sunPosition={[100, 20, 100]} />

        {/* Physics World */}
        <Physics gravity={[0, -9.81, 0]}>
          <Suspense fallback={null}>
            <PlayerCharacter />
            <GameMap />
          </Suspense>
        </Physics>

        {/* Controls */}
        <PointerLockControls />
      </Canvas>

      {/* UI Overlays */}
      <MobileControls />
      <ChatWindow />
    </div>
  );
};