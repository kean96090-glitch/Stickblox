
import React, { useRef, useEffect, useState } from 'react';
import { touchInput } from '../game/InputState';

export const MobileControls: React.FC = () => {
  const joystickRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleStart = (e: React.TouchEvent | React.MouseEvent) => {
    setActive(true);
    updatePosition(e);
  };

  const handleEnd = () => {
    setActive(false);
    setPosition({ x: 0, y: 0 });
    touchInput.moveX = 0;
    touchInput.moveY = 0;
    touchInput.isMoving = false;
  };

  const updatePosition = (e: React.TouchEvent | React.MouseEvent) => {
    if (!joystickRef.current) return;
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    const rect = joystickRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const maxDist = rect.width / 2;
    
    let dx = clientX - centerX;
    let dy = clientY - centerY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > maxDist) {
      const angle = Math.atan2(dy, dx);
      dx = Math.cos(angle) * maxDist;
      dy = Math.sin(angle) * maxDist;
    }

    setPosition({ x: dx, y: dy });

    // Normalize input -1 to 1
    touchInput.moveX = dx / maxDist;
    touchInput.moveY = dy / maxDist;
    touchInput.isMoving = true;
  };

  const handleMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (active) {
      updatePosition(e);
    }
  };

  const handleJumpStart = () => {
    touchInput.jump = true;
  };
  
  const handleJumpEnd = () => {
    touchInput.jump = false;
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
      {/* Joystick Area */}
      <div 
        className="absolute bottom-10 left-10 w-32 h-32 bg-white/10 rounded-full backdrop-blur-sm border border-white/20 pointer-events-auto touch-none"
        ref={joystickRef}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
        onMouseDown={handleStart}
        onMouseMove={handleMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
      >
        <div 
          className="absolute w-12 h-12 bg-white/50 rounded-full shadow-lg transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
          style={{ 
            left: '50%', 
            top: '50%',
            transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`
          }}
        />
      </div>

      {/* Action Buttons */}
      <div className="absolute bottom-12 right-10 flex gap-4 pointer-events-auto">
        <button
          className="w-20 h-20 bg-blue-500/50 rounded-full backdrop-blur-sm border border-white/30 active:bg-blue-600/70 flex items-center justify-center text-white font-bold select-none touch-none"
          onTouchStart={handleJumpStart}
          onTouchEnd={handleJumpEnd}
          onMouseDown={handleJumpStart}
          onMouseUp={handleJumpEnd}
        >
          JUMP
        </button>
      </div>
      
      {/* Info text for desktop users */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/50 text-xs hidden md:block">
        WASD to Move • SPACE to Jump • Mouse to Look
      </div>
    </div>
  );
};
    