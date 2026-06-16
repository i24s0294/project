import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text, Tube } from '@react-three/drei';
import * as THREE from 'three';
import { KeyboardConfig, KeycapOption } from '../types';
import { playSwitchSound } from '../services/audioService';

interface Keyboard3DProps {
  config: KeyboardConfig;
}

// --- CONSTANTS ---
const KEY_SPACING = 1.0; 
const KEY_SIZE_BASE = 0.82; 
const KEY_HEIGHT = 0.5;

// 60% Board Dimensions
const BOARD_WIDTH = 15 * KEY_SPACING; 
const BOARD_DEPTH = 5 * KEY_SPACING;
const BEZEL = 0.35;
const CASE_WIDTH = BOARD_WIDTH + BEZEL * 2;
const CASE_DEPTH = BOARD_DEPTH + BEZEL * 2;
const CASE_HEIGHT = 1.1;

// --- COMPONENTS ---

const RGBUnderglow = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      // Smooth rainbow cycle
      const hue = (time * 0.15) % 1;
      const color = new THREE.Color().setHSL(hue, 1, 0.5);
      (meshRef.current.material as THREE.MeshStandardMaterial).emissive = color;
      (meshRef.current.material as THREE.MeshStandardMaterial).color = color;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -0.6, 0]} rotation={[-Math.PI/2, 0, 0]}>
       <planeGeometry args={[CASE_WIDTH - 0.5, CASE_DEPTH - 0.5]} />
       <meshStandardMaterial 
        transparent 
        opacity={0.4} 
        roughness={0}
        metalness={0.1}
        emissiveIntensity={1.5}
       />
    </mesh>
  );
};

interface KeyProps {
  position: [number, number, number];
  width?: number;
  config: KeyboardConfig;
  label: string;
  isAlpha: boolean;
}

const Key: React.FC<KeyProps> = ({ position, width = 1, config, label, isAlpha }) => {
  const [isPressed, setIsPressed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const movingPartsRef = useRef<THREE.Group>(null);

  const activeOption: KeycapOption = isAlpha ? config.keycapAlpha : config.keycapMod;

  // Materials
  const capMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: activeOption.color,
    roughness: 0.4,
    metalness: 0.05,
  }), [activeOption.color]);

  const textMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: activeOption.textColor,
    roughness: 0.2,
    emissive: activeOption.textColor,
    emissiveIntensity: 0.2
  }), [activeOption.textColor]);

  const switchStemMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: config.switchOption.color,
    roughness: 0.5,
  }), [config.switchOption.color]);
  
  const housingMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#1a1a1a",
    roughness: 0.6,
  }), []);

  // Animation Loop for key press
  useFrame((state, delta) => {
    if (movingPartsRef.current) {
      // If pressed, move down to -0.15, otherwise return to 0
      const targetY = isPressed ? -0.15 : 0;
      // Lerp for smooth mechanical movement
      movingPartsRef.current.position.y = THREE.MathUtils.lerp(
        movingPartsRef.current.position.y,
        targetY,
        0.5 // Snappy response
      );
    }
  });

  const handlePointerDown = (e: any) => {
    e.stopPropagation(); // Prevent camera controls from hijacking the click
    // @ts-ignore
    e.target.setPointerCapture(e.pointerId);
    setIsPressed(true);
    
    // Play sound based on switch type (DOWNSTROKE)
    playSwitchSound(config.switchOption.type, 'down');
  };

  const handlePointerUp = (e: any) => {
    e.stopPropagation();
    // @ts-ignore
    e.target.releasePointerCapture(e.pointerId);
    setIsPressed(false);
    
    // Play sound based on switch type (UPSTROKE)
    playSwitchSound(config.switchOption.type, 'up');
  };

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    setIsHovered(true);
  };

  const handlePointerOut = (e: any) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    setIsHovered(false);
    setIsPressed(false); // Release if dragged out
  };

  return (
    <group position={position}>
      {/* Switch Body (Static) */}
      <mesh position={[0, -0.25, 0]} material={housingMaterial}>
         <boxGeometry args={[0.85, 0.35, 0.85]} />
      </mesh>

      {/* Moving Parts Group (Stem + Cap + Legend) */}
      <group ref={movingPartsRef}>
          {/* Stem */}
          <mesh position={[0, -0.1, 0]} material={switchStemMaterial}>
            <boxGeometry args={[0.3, 0.2, 0.3]} />
          </mesh>

          {/* Keycap (Interaction Target) */}
          <RoundedBox
            args={[KEY_SIZE_BASE * width, KEY_HEIGHT, KEY_SIZE_BASE]} 
            radius={0.06}
            smoothness={4}
            position={[0, 0.25, 0]}
            material={capMaterial}
            castShadow
            receiveShadow
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
          />
          
          {/* Legend */}
          <Text
              position={[0, 0.51, 0.05]}
              fontSize={0.22}
              rotation={[-Math.PI / 2, 0, 0]}
              material={textMaterial}
              anchorX="center"
              anchorY="middle"
              renderOrder={1}
            >
              {label}
            </Text>
      </group>
    </group>
  );
};

const HighProfileCase = ({ config }: { config: KeyboardConfig }) => {
  const material = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: config.caseOption.color,
      roughness: config.caseOption.material === 'aluminum' ? 0.3 : 0.05,
      metalness: config.caseOption.material === 'aluminum' ? 0.7 : 0.0,
      transparent: config.caseOption.material === 'polycarbonate',
      opacity: config.caseOption.material === 'polycarbonate' ? 0.4 : 1.0,
      side: THREE.DoubleSide
    });
  }, [config.caseOption]);

  const plateMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#252525',
    roughness: 0.8,
    metalness: 0.5
  }), []);

  return (
    <group>
      {/* Main Tub */}
      <RoundedBox
        args={[CASE_WIDTH, CASE_HEIGHT, CASE_DEPTH]}
        radius={0.2}
        smoothness={8}
        position={[CASE_WIDTH / 2 - BEZEL, -0.6, CASE_DEPTH / 2 - BEZEL]}
        material={material}
        castShadow
        receiveShadow
      >
        {/* Hollow out the top for the plate (Simple boolean subtraction simulation by placing plate on top) */}
      </RoundedBox>
      
      {/* The Plate (Dark surface behind keys) */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[CASE_WIDTH / 2 - BEZEL, -0.15, CASE_DEPTH / 2 - BEZEL]} 
        receiveShadow
        material={plateMaterial}
      >
        <planeGeometry args={[BOARD_WIDTH - 0.2, BOARD_DEPTH - 0.2]} />
      </mesh>

      {/* RGB Underglow Element */}
      <group position={[CASE_WIDTH / 2 - BEZEL, -0.5, CASE_DEPTH / 2 - BEZEL]}>
        <RGBUnderglow />
      </group>

      {/* Feet */}
      <mesh position={[1, -1.15, 1]} material={plateMaterial}>
         <cylinderGeometry args={[0.3, 0.3, 0.1]} />
      </mesh>
      <mesh position={[CASE_WIDTH - 1.5, -1.15, 1]} material={plateMaterial}>
         <cylinderGeometry args={[0.3, 0.3, 0.1]} />
      </mesh>
       <mesh position={[1, -1.15, CASE_DEPTH - 1]} material={plateMaterial}>
         <cylinderGeometry args={[0.3, 0.3, 0.1]} />
      </mesh>
      <mesh position={[CASE_WIDTH - 1.5, -1.15, CASE_DEPTH - 1]} material={plateMaterial}>
         <cylinderGeometry args={[0.3, 0.3, 0.1]} />
      </mesh>
    </group>
  );
};

const Cable = ({ config }: { config: KeyboardConfig }) => {
  const points = useMemo(() => {
    const p = [];
    // Back left port
    const startX = 2;
    const startZ = -0.6; // Just behind the board
    
    // Initial straight segment coming out
    p.push(new THREE.Vector3(startX, -0.8, startZ)); 
    p.push(new THREE.Vector3(startX, -0.8, startZ - 1.5));
    
    // Coil parameters
    const coilRadius = 0.22;
    const coilLength = 3;
    const loops = 16;
    const coilStartX = startX + 0.5;
    
    // Connector transition
    p.push(new THREE.Vector3(coilStartX, -0.8, startZ - 1.5));

    if (config.cableOption.type === 'Coiled') {
        // Generate coil
        for (let i = 0; i <= loops; i++) {
            const t = i / loops;
            const x = coilStartX + t * coilLength;
            const angle = t * Math.PI * 2 * loops * 0.5; // windings
            const y = -0.8 + Math.cos(angle) * coilRadius;
            const z = (startZ - 1.5) + Math.sin(angle) * coilRadius;
            p.push(new THREE.Vector3(x, y, z));
        }
        // Exit coil to PC
        const coilEndX = coilStartX + coilLength;
        p.push(new THREE.Vector3(coilEndX, -0.8, startZ - 1.5));
        p.push(new THREE.Vector3(coilEndX + 1, -0.8, startZ - 1.5));
        p.push(new THREE.Vector3(coilEndX + 4, -0.8, startZ - 6));
    } else {
        // Simple straight cable to PC
        p.push(new THREE.Vector3(startX + 6, -0.8, startZ - 5));
    }

    return new THREE.CatmullRomCurve3(p);
  }, [config.cableOption.type]);

  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: config.cableOption.color,
    roughness: 0.5,
    metalness: 0.1
  }), [config.cableOption]);

  return (
    <group>
        {/* Aviator Connector / USB Head */}
        <mesh position={[2, -0.8, -0.2]} rotation={[Math.PI/2, 0, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.6]} />
            <meshStandardMaterial color="#888" metalness={0.8} />
        </mesh>
        <Tube args={[points, 128, 0.08, 8, false]} material={material} castShadow />
    </group>
  );
};

export const Keyboard3D: React.FC<Keyboard3DProps> = ({ config }) => {
  
  // Standard 60% Layout
  const rows = [
    ['ESC', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'BKSP'],
    ['TAB', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
    ['CAPS', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'ENTER'],
    ['SHFT', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'SHFT'],
    ['CTRL', 'WIN', 'ALT', 'SPACE', 'ALT', 'WIN', 'MENU', 'CTRL']
  ];

  const keyWidths: Record<string, number> = {
    'BKSP': 2.0, 'TAB': 1.5, '\\': 1.5, 'CAPS': 1.75, 'ENTER': 2.25, 
    'SHFT': 2.25, 'SPACE': 6.25, 'CTRL': 1.25, 'WIN': 1.25, 'ALT': 1.25, 'MENU': 1.25
  };

  const isAlphaKey = (label: string): boolean => {
    return /^[A-Z0-9]$/.test(label) || [',', '.', ';', "'", '[', ']', '-'].includes(label);
  };

  const generatedKeys: React.ReactNode[] = [];

  let zPos = 0;
  rows.forEach((row, rowIndex) => {
    let xPos = 0;
    row.forEach((keyLabel) => {
      const width = keyWidths[keyLabel] || 1;
      const xCenter = xPos + (width * KEY_SPACING) / 2;
      
      generatedKeys.push(
        <Key 
          key={`${rowIndex}-${keyLabel}`} 
          position={[xCenter, 0, zPos]} 
          width={width} 
          config={config} 
          label={keyLabel} 
          isAlpha={isAlphaKey(keyLabel)}
        />
      );
      
      xPos += width * KEY_SPACING;
    });
    zPos += KEY_SPACING;
  });

  // Centering calculations
  const totalW = 15 * KEY_SPACING;
  const totalD = 5 * KEY_SPACING;
  const centerX = -totalW / 2;
  const centerZ = -totalD / 2;
  
  // 6 degrees typing angle
  const TYPING_ANGLE = 0.105; 

  return (
    <group position={[0, 0, 0]}>
        <group rotation={[TYPING_ANGLE, 0, 0]} position={[centerX, 0.5, centerZ]}>
            <HighProfileCase config={config} />
            <Cable config={config} />
            
            <group position={[0, 0, 0]}> 
                {generatedKeys}
            </group>
        </group>
    </group>
  );
};