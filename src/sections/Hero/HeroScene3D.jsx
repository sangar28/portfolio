import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PointMaterial, Points } from '@react-three/drei';
import * as THREE from 'three';

function createParticlePositions(count = 140) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    // Deterministic Fibonacci-sphere distribution with subtle radial variance
    const t = i / count;
    const inclination = Math.acos(1 - 2 * t);
    const azimuth = Math.PI * (1 + Math.sqrt(5)) * i;
    const radius = 2.45 + ((i * 17) % 13) * 0.11;

    positions[i * 3] = radius * Math.sin(inclination) * Math.cos(azimuth);
    positions[i * 3 + 1] = radius * Math.sin(inclination) * Math.sin(azimuth);
    positions[i * 3 + 2] = radius * Math.cos(inclination);
  }
  return positions;
}

function createFilamentGeometry() {
  const anchors = [
    [0, 0, 0],
    [1.72, 0, 0],
    [0, 0, 0],
    [-1.72, 0, 0],
    [0, 0, 0],
    [0, 1.45, 0.95],
    [0, 0, 0],
    [0, -1.45, -0.95],
    [0, 0, 0],
    [1.1, -1.2, 0.9],
    [0, 0, 0],
    [-1.1, 1.2, -0.9],
  ];
  const flat = new Float32Array(anchors.flat());
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(flat, 3));
  return geometry;
}

function SystemCoreMesh({ isDark, pointerRef, scrollProgressRef }) {
  const rootRef = useRef(null);
  const coreRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);

  const particlePositions = useMemo(() => createParticlePositions(140), []);
  const filamentGeometry = useMemo(() => createFilamentGeometry(), []);

  useEffect(() => {
    return () => {
      filamentGeometry.dispose();
    };
  }, [filamentGeometry]);

  const palette = useMemo(
    () =>
      isDark
        ? {
            core: '#2563EB',
            wire: '#3B82F6',
            violet: '#8B5CF6',
            accent: '#06B6D4',
            particle: '#60A5FA',
            ambient: '#A8B3CF',
          }
        : {
            core: '#3B82F6',
            wire: '#2563EB',
            violet: '#7C3AED',
            accent: '#0891B2',
            particle: '#2563EB',
            ambient: '#DCE4F7',
          },
    [isDark]
  );

  useFrame((_, delta) => {
    const safeDelta = Math.min(delta, 0.05);

    if (rootRef.current) {
      const targetRotY = pointerRef.current.x * 0.28 + scrollProgressRef.current * 0.55;
      const targetRotX = -pointerRef.current.y * 0.22;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        safeDelta * 3.5
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        safeDelta * 3.5
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += safeDelta * 0.22;
      coreRef.current.rotation.x += safeDelta * 0.1;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += safeDelta * 0.28;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= safeDelta * 0.21;
    }
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.65 : 1.05} color={palette.ambient} />
      <directionalLight position={[4, 5, 4]} intensity={isDark ? 1.85 : 1.45} color={palette.wire} />
      <pointLight position={[-4, -3, 2]} intensity={isDark ? 1.5 : 1.0} color={palette.violet} />
      <pointLight position={[2.5, -2.5, 3]} intensity={0.75} color={palette.accent} />

      <group ref={rootRef}>
        <Float speed={1.25} rotationIntensity={0.14} floatIntensity={0.22}>
          {/* Faceted Central Polyhedral Core */}
          <group ref={coreRef}>
            <mesh>
              <icosahedronGeometry args={[0.98, 0]} />
              <meshStandardMaterial
                color={palette.core}
                roughness={0.22}
                metalness={0.58}
                flatShading
                transparent
                opacity={isDark ? 0.84 : 0.78}
              />
            </mesh>

            <mesh>
              <icosahedronGeometry args={[1.08, 0]} />
              <meshBasicMaterial
                color={palette.wire}
                wireframe
                transparent
                opacity={isDark ? 0.45 : 0.55}
              />
            </mesh>

            <mesh>
              <octahedronGeometry args={[0.42, 0]} />
              <meshStandardMaterial
                color={palette.violet}
                emissive={palette.violet}
                emissiveIntensity={isDark ? 0.55 : 0.22}
                roughness={0.24}
                metalness={0.65}
                flatShading
              />
            </mesh>
          </group>

          {/* Connected node filaments */}
          <lineSegments geometry={filamentGeometry}>
            <lineBasicMaterial
              color={palette.wire}
              transparent
              opacity={isDark ? 0.24 : 0.28}
            />
          </lineSegments>

          {/* Orbital Ring 1 (Primary Electric Blue + Lime Signal Node) */}
          <group ref={ringOneRef} rotation={[0.58, 0.22, 0]}>
            <mesh>
              <torusGeometry args={[1.72, 0.013, 12, 96]} />
              <meshStandardMaterial
                color={palette.wire}
                emissive={palette.wire}
                emissiveIntensity={isDark ? 0.35 : 0.12}
                roughness={0.3}
                metalness={0.7}
              />
            </mesh>
            <mesh position={[1.72, 0, 0]}>
              <sphereGeometry args={[0.065, 16, 16]} />
              <meshStandardMaterial
                color={palette.accent}
                emissive={palette.accent}
                emissiveIntensity={isDark ? 0.65 : 0.25}
              />
            </mesh>
            <mesh position={[-1.72, 0, 0]}>
              <sphereGeometry args={[0.055, 16, 16]} />
              <meshStandardMaterial color={palette.wire} roughness={0.2} metalness={0.8} />
            </mesh>
          </group>

          {/* Orbital Ring 2 (Counter-rotating Violet) */}
          <group ref={ringTwoRef} rotation={[-0.64, -0.32, 0.4]}>
            <mesh>
              <torusGeometry args={[2.08, 0.011, 12, 96]} />
              <meshStandardMaterial
                color={palette.violet}
                emissive={palette.violet}
                emissiveIntensity={isDark ? 0.32 : 0.12}
                roughness={0.32}
                metalness={0.7}
              />
            </mesh>
            <mesh position={[0, 2.08, 0]}>
              <sphereGeometry args={[0.058, 16, 16]} />
              <meshStandardMaterial color={palette.violet} roughness={0.2} metalness={0.8} />
            </mesh>
            <mesh position={[0, -2.08, 0]}>
              <sphereGeometry args={[0.05, 16, 16]} />
              <meshStandardMaterial color={palette.wire} roughness={0.2} metalness={0.8} />
            </mesh>
          </group>
        </Float>

        {/* Restrained Particle Field */}
        <Points positions={particlePositions} stride={3} frustumCulled={false}>
          <PointMaterial
            transparent
            color={palette.particle}
            size={0.032}
            sizeAttenuation
            depthWrite={false}
            opacity={isDark ? 0.58 : 0.42}
          />
        </Points>
      </group>
    </>
  );
}

export default function HeroScene3D({ isDark, isActive, onContextLost }) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    if (!isActive) {
      return undefined;
    }

    const handlePointerMove = (event) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current = { x: nx, y: ny };
    };

    const handleScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 600);
      scrollProgressRef.current = Math.min(window.scrollY / maxScroll, 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isActive]);

  return (
    <div
      data-scene-mode="3d"
      aria-label="Interactive 3D distributed system core centerpiece"
      className="pointer-events-none relative h-full min-h-[300px] w-full sm:min-h-[380px] lg:min-h-[440px]"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={isActive ? 'always' : 'demand'}
        camera={{ position: [0, 0, 5.5], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ pointerEvents: 'none' }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleLost = (event) => {
            event.preventDefault();
            onContextLost?.();
          };
          canvas.addEventListener('webglcontextlost', handleLost, false);
        }}
      >
        <SystemCoreMesh
          isDark={isDark}
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
        />
      </Canvas>
    </div>
  );
}
