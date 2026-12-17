import { useRef, useMemo, useEffect, useState, useCallback, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import {
  DEFAULT_CELESTIAL_CATALOG,
  ZenTelemetryHud,
  type CelestialCatalogEntry,
  type ZenTelemetryBridge,
  type ZenTelemetryTargetId,
} from './ZenTelemetryHud';
import { useZenTheme } from '@zen-ui-capri/system';
import {
  createCosmosMaterials,
  createStarfieldGeometry,
} from './cosmosShaders';
import {
  createInitialBodies,
  stepThreeBodyPhysics,
  computePlanetIrradiance,
} from './threeBodyPhysics';

export interface ZenCosmosCanvasProps {
  readonly scrollProgressRef?: React.RefObject<number>;
  readonly lockedTarget?: ZenTelemetryTargetId;
  readonly paused?: boolean;
  readonly timeScale?: number;
  readonly catalog?: readonly CelestialCatalogEntry[];
}

interface CosmosSceneInternalProps {
  readonly scrollProgressRef?: React.RefObject<number>;
  readonly pointerNdcRef: React.RefObject<THREE.Vector2>;
  readonly bridgeRef: React.RefObject<ZenTelemetryBridge | null>;
  readonly reducedMotion: boolean;
  readonly paused: boolean;
  readonly timeScale: number;
  readonly catalog: readonly CelestialCatalogEntry[];
}

function CosmosSceneInternal({
  scrollProgressRef,
  pointerNdcRef,
  bridgeRef,
  reducedMotion,
  paused,
  timeScale,
  catalog,
}: CosmosSceneInternalProps) {
  const systemGroupRef = useRef<THREE.Group>(null);
  const sun0Ref = useRef<THREE.Group>(null);
  const sun1Ref = useRef<THREE.Group>(null);
  const sun2Ref = useRef<THREE.Group>(null);
  const planetGroupRef = useRef<THREE.Group>(null);
  const starfieldRef = useRef<THREE.Points>(null);
  const lastScrollRef = useRef<number>(0);
  const scrollVelRef = useRef<number>(0);
  const hoverSlowdownRef = useRef<number>(1);

  const {
    sun0Geo,
    sun1Geo,
    sun2Geo,
    planetGeo,
    sunShaderMats,
    coronaShaderMats,
    trisolarisShaderMat,
    starfieldMat,
  } = useMemo(() => createCosmosMaterials(), []);

  const { suns, trisolaris } = useMemo(() => createInitialBodies(), []);
  const starfieldGeo = useMemo(() => createStarfieldGeometry(), []);

  useEffect(() => {
    return () => {
      sun0Geo.dispose();
      sun1Geo.dispose();
      sun2Geo.dispose();
      planetGeo.dispose();
      starfieldGeo.dispose();
      starfieldMat.dispose();
      trisolarisShaderMat.dispose();
      sunShaderMats.forEach((m) => m.dispose());
      coronaShaderMats.forEach((m) => m.dispose());
    };
  }, [
    sun0Geo,
    sun1Geo,
    sun2Geo,
    planetGeo,
    starfieldGeo,
    starfieldMat,
    trisolarisShaderMat,
    sunShaderMats,
    coronaShaderMats,
  ]);

  const diff = useMemo(() => new THREE.Vector3(), []);
  const worldSun0 = useMemo(() => new THREE.Vector3(), []);
  const worldSun1 = useMemo(() => new THREE.Vector3(), []);
  const worldSun2 = useMemo(() => new THREE.Vector3(), []);
  const worldPlanet = useMemo(() => new THREE.Vector3(), []);
  const projectedVec = useMemo(() => new THREE.Vector3(), []);
  const raycaster = useMemo(() => new THREE.Raycaster(), []);

  useFrame((state, delta) => {
    const scroll = scrollProgressRef?.current ?? 0;
    const clampedDelta = Math.min(delta, 0.035);

    const rawScrollVel =
      (scroll - lastScrollRef.current) / Math.max(clampedDelta, 0.001);
    lastScrollRef.current = scroll;
    scrollVelRef.current = THREE.MathUtils.lerp(
      scrollVelRef.current,
      rawScrollVel,
      clampedDelta * 12
    );

    const baseRate = 0.62 * timeScale;
    const rawTimeRate =
      scrollVelRef.current < -0.015
        ? THREE.MathUtils.clamp(scrollVelRef.current * 4.5, -3.2, -0.15)
        : THREE.MathUtils.clamp(
            baseRate + Math.max(0, scrollVelRef.current) * 4.2,
            0.15,
            3.5
          );
    const signedTimeRate =
      reducedMotion || paused ? 0 : rawTimeRate * hoverSlowdownRef.current;

    stepThreeBodyPhysics(suns, trisolaris, clampedDelta, signedTimeRate, diff);

    const sunGroups = [sun0Ref.current, sun1Ref.current, sun2Ref.current];
    const baseGains = [1.18, 1.12, 1.05];
    for (let i = 0; i < 3; i++) {
      const g = sunGroups[i];
      if (g) {
        g.position.copy(suns[i].pos);
        g.rotation.y += clampedDelta * signedTimeRate * (0.28 + i * 0.12);
        g.scale.setScalar(1);
      }
      sunShaderMats[i].uniforms.uTime.value +=
        clampedDelta * signedTimeRate * 1.4;
      coronaShaderMats[i].uniforms.uTime.value +=
        clampedDelta * signedTimeRate * 1.4;
      sunShaderMats[i].uniforms.uGlowGain.value = baseGains[i];
    }

    if (planetGroupRef.current) {
      planetGroupRef.current.position.copy(trisolaris.pos);
      planetGroupRef.current.rotation.y +=
        clampedDelta * signedTimeRate * 0.65;
      planetGroupRef.current.rotation.z = 0.41;
    }

    const { bolometricFlux, tidalHeating, dominantSunIdx } =
      computePlanetIrradiance(suns, trisolaris);

    if (systemGroupRef.current) {
      systemGroupRef.current.updateMatrixWorld(true);
    }

    if (
      sun0Ref.current &&
      sun1Ref.current &&
      sun2Ref.current &&
      planetGroupRef.current
    ) {
      sun0Ref.current.getWorldPosition(worldSun0);
      sun1Ref.current.getWorldPosition(worldSun1);
      sun2Ref.current.getWorldPosition(worldSun2);
      planetGroupRef.current.getWorldPosition(worldPlanet);
      trisolarisShaderMat.uniforms.uSun0Pos.value.copy(worldSun0);
      trisolarisShaderMat.uniforms.uSun1Pos.value.copy(worldSun1);
      trisolarisShaderMat.uniforms.uSun2Pos.value.copy(worldSun2);

      const ndc = pointerNdcRef.current;
      const uiBlocked = ndc.x < -10;

      raycaster.setFromCamera(ndc, state.camera);
      const worldCenters = [worldSun0, worldSun1, worldSun2, worldPlanet];
      let hoveredIdx = -1;
      let bestDistSq = 999;

      if (!uiBlocked) {
        for (let i = 0; i < 4; i++) {
          const hitR = catalog[i]?.hitRadius ?? 0.4;
          const distSq = raycaster.ray.distanceSqToPoint(worldCenters[i]);
          if (distSq <= hitR * hitR && distSq < bestDistSq) {
            bestDistSq = distSq;
            hoveredIdx = i;
          }
        }
      }

      hoverSlowdownRef.current = THREE.MathUtils.lerp(
        hoverSlowdownRef.current,
        hoveredIdx !== -1 ? 0.0 : 1.0,
        clampedDelta * 18
      );

      for (let i = 0; i < 3; i++) {
        const g = sunGroups[i];
        if (g && hoveredIdx === i) {
          g.scale.setScalar(1.12);
        }
      }
      if (planetGroupRef.current) {
        planetGroupRef.current.scale.setScalar(hoveredIdx === 3 ? 1.48 : 1.32);
      }

      if (hoveredIdx !== -1 && catalog[hoveredIdx]) {
        const meta = catalog[hoveredIdx];
        projectedVec.copy(worldCenters[hoveredIdx]).project(state.camera);
        const screenX = (projectedVec.x * 0.5 + 0.5) * window.innerWidth;
        const screenY = (-projectedVec.y * 0.5 + 0.5) * window.innerHeight;
        const rawSpeed =
          hoveredIdx < 3
            ? suns[hoveredIdx].vel.length()
            : trisolaris.vel.length();
        const velocityLabel = `${(rawSpeed * 29.8).toFixed(1)} km/s`;

        let statusLabel = 'Inner Binary Primary · Barycentric Core';
        if (hoveredIdx === 3) {
          const hostNames = ['Alpha Cen A', 'Alpha Cen B', 'Proxima C'];
          const era =
            bolometricFlux > 1.35
              ? 'CHAOTIC ERA · SCORCHING'
              : bolometricFlux < 0.55
                ? 'CHAOTIC ERA · FROZEN'
                : 'STABLE ERA · TEMPERATE';
          statusLabel = `${era} (Pull: ${hostNames[dominantSunIdx]})`;
        } else if (hoveredIdx === 1) {
          statusLabel = 'Inner Binary Companion · Eccentric Pair';
        } else if (hoveredIdx === 2) {
          statusLabel = 'Retrograde Outer Perturber · Flare Active';
        }

        bridgeRef.current?.commitFrame({
          badge: meta.badge,
          name: meta.name,
          classification: meta.classification,
          accentHex: meta.accentHex,
          reticleSize: meta.reticleSize,
          screenX,
          screenY,
          massLabel: meta.massLabel,
          tempLumLabel: meta.tempLumLabel,
          velocityLabel,
          statusLabel,
        });
      } else {
        bridgeRef.current?.commitFrame(null);
      }
    }

    trisolarisShaderMat.uniforms.uTime.value +=
      clampedDelta * signedTimeRate * 0.9;
    trisolarisShaderMat.uniforms.uBolometricFlux.value = THREE.MathUtils.lerp(
      trisolarisShaderMat.uniforms.uBolometricFlux.value,
      bolometricFlux,
      clampedDelta * 4
    );
    trisolarisShaderMat.uniforms.uTidalHeat.value = THREE.MathUtils.lerp(
      trisolarisShaderMat.uniforms.uTidalHeat.value,
      THREE.MathUtils.clamp(tidalHeating, 0.05, 2.5),
      clampedDelta * 4
    );

    if (starfieldRef.current) {
      starfieldRef.current.rotation.y +=
        clampedDelta * signedTimeRate * 0.015;
    }
  });

  return (
    <group ref={systemGroupRef}>
      <points
        ref={starfieldRef}
        geometry={starfieldGeo}
        material={starfieldMat}
      />

      <group ref={sun0Ref}>
        <mesh geometry={sun0Geo} material={sunShaderMats[0]} />
        <mesh
          geometry={sun0Geo}
          material={coronaShaderMats[0]}
          scale={1.22}
        />
        <pointLight color="#FFF2D6" intensity={7.5} distance={6} />
      </group>

      <group ref={sun1Ref}>
        <mesh geometry={sun1Geo} material={sunShaderMats[1]} />
        <mesh
          geometry={sun1Geo}
          material={coronaShaderMats[1]}
          scale={1.22}
        />
        <pointLight color="#FFAE52" intensity={5.2} distance={6} />
      </group>

      <group ref={sun2Ref}>
        <mesh geometry={sun2Geo} material={sunShaderMats[2]} />
        <mesh
          geometry={sun2Geo}
          material={coronaShaderMats[2]}
          scale={1.25}
        />
        <pointLight color="#F95738" intensity={3.8} distance={5} />
      </group>

      <group ref={planetGroupRef} scale={1.32}>
        <mesh geometry={planetGeo} material={trisolarisShaderMat} />
      </group>
    </group>
  );
}

export default function ZenCosmosCanvas({
  scrollProgressRef,
  paused = false,
  timeScale = 1,
  catalog = DEFAULT_CELESTIAL_CATALOG,
}: ZenCosmosCanvasProps) {
  const { reducedMotion, polarity } = useZenTheme();
  const pointerNdcRef = useRef<THREE.Vector2>(new THREE.Vector2(-99, -99));
  const bridgeRef = useRef<ZenTelemetryBridge | null>(null);
  const [contextLost, setContextLost] = useState<boolean>(false);
  const contextCleanupRef = useRef<(() => void) | null>(null);

  const handleCanvasCreated = useCallback(
    (state: { readonly gl: THREE.WebGLRenderer }) => {
      contextCleanupRef.current?.();
      const canvas = state.gl.domElement;

      const onLost = (event: Event) => {
        event.preventDefault();
        setContextLost(true);
      };

      const onRestored = () => {
        setContextLost(false);
      };

      canvas.addEventListener('webglcontextlost', onLost);
      canvas.addEventListener('webglcontextrestored', onRestored);

      contextCleanupRef.current = () => {
        canvas.removeEventListener('webglcontextlost', onLost);
        canvas.removeEventListener('webglcontextrestored', onRestored);
      };
    },
    []
  );

  useEffect(() => {
    return () => {
      contextCleanupRef.current?.();
      contextCleanupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (bridgeRef.current?.isOccludedTarget(e.target)) {
        pointerNdcRef.current.set(-99, -99);
        return;
      }
      pointerNdcRef.current.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
    };
    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-500 ${
          contextLost
            ? 'opacity-0'
            : polarity === 'light'
              ? 'opacity-25'
              : 'opacity-100'
        }`}
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.2], fov: 44 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={handleCanvasCreated}
        >
          <ambientLight intensity={0.25} />
          <Suspense fallback={null}>
            <CosmosSceneInternal
              scrollProgressRef={scrollProgressRef}
              pointerNdcRef={pointerNdcRef}
              bridgeRef={bridgeRef}
              reducedMotion={reducedMotion}
              paused={paused || contextLost}
              timeScale={timeScale}
              catalog={catalog}
            />
          </Suspense>
          <EffectComposer>
            <Bloom
              intensity={0.85}
              luminanceThreshold={0.78}
              luminanceSmoothing={0.85}
              mipmapBlur
            />
          </EffectComposer>
        </Canvas>
      </div>

      <ZenTelemetryHud bridgeRef={bridgeRef} />
    </>
  );
}
