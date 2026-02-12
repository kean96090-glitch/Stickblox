import React from 'react';
import { usePlane, useBox } from '@react-three/cannon';

// Fix: Augment JSX.IntrinsicElements to include R3F elements for strict TS setups
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any;
      planeGeometry: any;
      meshStandardMaterial: any;
      boxGeometry: any;
      group: any;
    }
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any;
      planeGeometry: any;
      meshStandardMaterial: any;
      boxGeometry: any;
      group: any;
    }
  }
}

const Floor = (props: any) => {
  const [ref] = usePlane(() => ({ rotation: [-Math.PI / 2, 0, 0], ...props }));
  return (
    <mesh ref={ref as any} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="#4ade80" />
    </mesh>
  );
};

const Cube = (props: any) => {
  const [ref] = useBox(() => ({ mass: 1, ...props }));
  return (
    <mesh ref={ref as any} castShadow receiveShadow>
      <boxGeometry />
      <meshStandardMaterial color={props.color || "orange"} />
    </mesh>
  );
};

export const GameMap: React.FC = () => {
  return (
    <group>
      {/* Ground */}
      <Floor />

      {/* Obstacles */}
      <Cube position={[0, 5, -5]} />
      <Cube position={[2, 2, -5]} color="hotpink" />
      <Cube position={[-2, 4, -5]} color="cyan" />
      
      <Cube position={[5, 1, 0]} />
      <Cube position={[-5, 1, 0]} />

      {/* Static Structures */}
      <mesh position={[0, 1, -10]} receiveShadow castShadow>
        <boxGeometry args={[10, 2, 1]} />
        <meshStandardMaterial color="gray" />
      </mesh>
      {/* Note: Static meshes need useBox with type:'Static' to be collidable. 
          For simplicity, visual-only meshes are just visual here. 
          Let's make a static wall using physics.
      */}
      <StaticWall position={[0, 1, 10]} args={[10, 2, 1]} />
      <StaticWall position={[10, 1, 0]} rotation={[0, -Math.PI/2, 0]} args={[10, 2, 1]} />
      <StaticWall position={[-10, 1, 0]} rotation={[0, -Math.PI/2, 0]} args={[10, 2, 1]} />

    </group>
  );
};

const StaticWall = (props: any) => {
  const [ref] = useBox(() => ({ type: 'Static', ...props }));
  return (
    <mesh ref={ref as any} receiveShadow castShadow>
       <boxGeometry args={props.args} />
       <meshStandardMaterial color="#64748b" />
    </mesh>
  )
}