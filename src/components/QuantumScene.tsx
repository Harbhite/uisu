/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/* eslint-disable @typescript-eslint/no-explicit-any */

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Box, Cylinder, Stars } from '@react-three/drei';

// Declare IntrinsicElements using interface merging instead of namespace to avoid eslint errors
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    interface IntrinsicElements {
      ambientLight: any;
      pointLight: any;
      spotLight: any;
      group: any;
      meshStandardMaterial: any;
    }
  }
}

/**
 * A Three.js scene displaying abstract 3D shapes and stars for the hero section background.
 * Uses floating animations to create a dynamic effect.
 *
 * @returns {JSX.Element} The rendered HeroScene component.
 */
export const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-100 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#C5A059" />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            {/* Abstract Shapes representing the structure */}
            <Box args={[1, 1, 1]} position={[2, 1, -2]} rotation={[0.5, 0.5, 0]}>
                <meshStandardMaterial color="#C5A059" wireframe transparent opacity={0.3} />
            </Box>
            
            <Box args={[0.5, 0.5, 0.5]} position={[-3, 2, -2]}>
                <meshStandardMaterial color="#002147" transparent opacity={0.6} />
            </Box>
            <Cylinder args={[0.2, 0.2, 1]} position={[3, -2, -1]} rotation={[Math.PI/4, 0, 0]}>
                <meshStandardMaterial color="#C5A059" transparent opacity={0.6} />
            </Cylinder>
        </Float>

        <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  );
};

// The homepage tower is now a procedural model of the real University of Ibadan clock tower.
export { TowerScene } from "./UITowerScene";
