import React, { useEffect, useRef } from 'react';
import { useSphere } from '@react-three/cannon';
import { useFrame, useThree } from '@react-three/fiber';
import { Vector3, Euler, Group } from 'three';
import { useKeyboardControls } from '@react-three/drei';
import { touchInput } from './InputState';

// Fix: Augment JSX.IntrinsicElements to include R3F elements for strict TS setups
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any;
      sphereGeometry: any;
      meshStandardMaterial: any;
      group: any;
      cylinderGeometry: any;
    }
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any;
      sphereGeometry: any;
      meshStandardMaterial: any;
      group: any;
      cylinderGeometry: any;
    }
  }
}

const SPEED = 6;
const JUMP_FORCE = 5;

// Procedural Animation Component for the Stickman Mesh
const StickmanMesh = ({ isMoving, velocityY }: { isMoving: boolean; velocityY: number }) => {
  const group = useRef<Group>(null);
  const leftLeg = useRef<Group>(null);
  const rightLeg = useRef<Group>(null);
  const leftArm = useRef<Group>(null);
  const rightArm = useRef<Group>(null);
  
  useFrame(({ clock }) => {
    if (!leftLeg.current || !rightLeg.current || !leftArm.current || !rightArm.current) return;

    const t = clock.getElapsedTime();
    
    // Jump Animation
    if (Math.abs(velocityY) > 0.5) {
      leftLeg.current.rotation.x = 0.5;
      rightLeg.current.rotation.x = -0.2;
      leftArm.current.rotation.x = -2.5;
      rightArm.current.rotation.x = -2.5;
    } 
    // Walk Animation
    else if (isMoving) {
      const speed = 15;
      leftLeg.current.rotation.x = Math.sin(t * speed) * 0.8;
      rightLeg.current.rotation.x = Math.sin(t * speed + Math.PI) * 0.8;
      
      leftArm.current.rotation.x = Math.sin(t * speed + Math.PI) * 0.6;
      rightArm.current.rotation.x = Math.sin(t * speed) * 0.6;
    } 
    // Idle Animation
    else {
      leftLeg.current.rotation.x = 0;
      rightLeg.current.rotation.x = 0;
      
      leftArm.current.rotation.x = Math.sin(t * 2) * 0.05;
      leftArm.current.rotation.z = 0.1;
      rightArm.current.rotation.x = Math.sin(t * 2 + 1) * 0.05;
      rightArm.current.rotation.z = -0.1;
    }
  });

  return (
    <group ref={group}>
      {/* Torso */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.7, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      
      {/* Head */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {/* Face (Eyes) */}
      <mesh position={[0.1, 0.48, 0.15]} castShadow>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="black" />
      </mesh>
      <mesh position={[-0.1, 0.48, 0.15]} castShadow>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="black" />
      </mesh>

      {/* Arms */}
      <group position={[0, 0.2, 0]}>
        <group ref={leftArm} position={[-0.15, 0, 0]}>
          <mesh position={[0, -0.25, 0]} rotation={[0, 0, 0.1]}>
            <cylinderGeometry args={[0.04, 0.04, 0.5, 8]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
        </group>
        <group ref={rightArm} position={[0.15, 0, 0]}>
          <mesh position={[0, -0.25, 0]} rotation={[0, 0, -0.1]}>
            <cylinderGeometry args={[0.04, 0.04, 0.5, 8]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
        </group>
      </group>

      {/* Legs */}
      <group position={[0, -0.35, 0]}>
        <group ref={leftLeg} position={[-0.1, 0, 0]}>
          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.7, 8]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
        </group>
        <group ref={rightLeg} position={[0.1, 0, 0]}>
          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.7, 8]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
        </group>
      </group>
    </group>
  );
};

export const PlayerCharacter: React.FC = () => {
  const { camera } = useThree();
  
  // Physics Body
  const [ref, api] = useSphere(() => ({
    mass: 1,
    type: 'Dynamic',
    position: [0, 5, 0],
    fixedRotation: true,
    args: [0.35],
    material: { friction: 0 }
  }));

  // Controls - Handle case where useKeyboardControls might be called outside provider gracefully
  const keyboardControls = useKeyboardControls();
  // If keyboardControls is null (no provider), return empty state function
  const getKeys = keyboardControls && keyboardControls[1] ? keyboardControls[1] : () => ({});

  const velocity = useRef([0, 0, 0]);
  const isMoving = useRef(false);

  useEffect(() => {
    // Subscribe to physics velocity
    const unsubscribe = api.velocity.subscribe((v) => (velocity.current = v));
    return unsubscribe;
  }, [api.velocity]);

  useFrame(() => {
    if (!ref.current) return;

    // 1. Gather Inputs
    const keys = getKeys();
    
    // Combine Keyboard + Touch Input
    // WASD / Arrows
    const kForward = keys.forward || keys.ArrowUp || keys.w || keys.W;
    const kBackward = keys.backward || keys.ArrowDown || keys.s || keys.S;
    const kLeft = keys.left || keys.ArrowLeft || keys.a || keys.A;
    const kRight = keys.right || keys.ArrowRight || keys.d || keys.D;
    const kJump = keys.jump || keys.Space;

    // Joystick thresholds
    const tForward = touchInput.moveY < -0.2 ? Math.abs(touchInput.moveY) : 0;
    const tBackward = touchInput.moveY > 0.2 ? Math.abs(touchInput.moveY) : 0;
    const tLeft = touchInput.moveX < -0.2 ? Math.abs(touchInput.moveX) : 0;
    const tRight = touchInput.moveX > 0.2 ? Math.abs(touchInput.moveX) : 0;

    const moveForward = (kForward ? 1 : 0) || tForward;
    const moveBackward = (kBackward ? 1 : 0) || tBackward;
    const moveLeft = (kLeft ? 1 : 0) || tLeft;
    const moveRight = (kRight ? 1 : 0) || tRight;
    
    const jump = kJump || touchInput.jump;

    // 2. Calculate Direction Relative to Camera
    const frontInput = moveForward - moveBackward;
    const sideInput = moveLeft - moveRight;
    
    // We update isMoving ref for animations
    isMoving.current = Math.abs(frontInput) > 0.1 || Math.abs(sideInput) > 0.1;

    // 3. Apply Movement
    if (isMoving.current) {
      const direction = new Vector3(0, 0, -frontInput); // Forward is -Z
      direction.add(new Vector3(-sideInput, 0, 0)); // Left is -X
      
      // Rotate input vector to match camera Y rotation
      const camY = camera.rotation.y;
      direction.applyEuler(new Euler(0, camY, 0));
      direction.normalize().multiplyScalar(SPEED);

      // Set velocity (preserve Y for gravity)
      api.velocity.set(direction.x, velocity.current[1], direction.z);

      // Rotate Character to face direction
      const angle = Math.atan2(direction.x, direction.z);
      api.rotation.set(0, angle, 0);
    } else {
      // Damping/Stopping
      api.velocity.set(velocity.current[0] * 0.8, velocity.current[1], velocity.current[2] * 0.8);
    }

    // 4. Jump
    if (jump && Math.abs(velocity.current[1]) < 0.1) {
      api.velocity.set(velocity.current[0], JUMP_FORCE, velocity.current[2]);
    }

    // 5. Camera Follow
    // Simple 3rd person follow
    const playerPos = ref.current.position;
    
    camera.position.x = playerPos.x;
    camera.position.y = playerPos.y + 4;
    camera.position.z = playerPos.z + 8;
    camera.lookAt(playerPos.x, playerPos.y, playerPos.z);
  });

  return (
    <mesh ref={ref as any}>
       <group position={[0, -0.35, 0]}>
         <StickmanMesh isMoving={isMoving.current} velocityY={velocity.current[1]} />
       </group>
    </mesh>
  );
};