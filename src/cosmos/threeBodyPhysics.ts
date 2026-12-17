import * as THREE from 'three';

export interface CelestialBodyState {
  readonly pos: THREE.Vector3;
  readonly vel: THREE.Vector3;
  readonly acc: THREE.Vector3;
  readonly mass: number;
  readonly luminosity: number;
  readonly radius: number;
}

export function seedThreeBodyEpoch(
  suns: readonly CelestialBodyState[],
  trisolaris: CelestialBodyState
): void {
  const G = 1.5;
  const m0 = suns[0].mass;
  const m1 = suns[1].mass;
  const m2 = suns[2].mass;
  const m01 = m0 + m1;
  const mTot = m01 + m2;

  const aIn = 0.96;
  const aOut = 1.76;
  const vRelIn = Math.sqrt((G * m01) / (aIn + 0.02));
  const vRelOut = -Math.sqrt((G * mTot) / (aOut + 0.05));

  suns[0].pos.set((-m1 / m01) * aIn, (-m2 / mTot) * -aOut, 0);
  suns[0].vel.set((-m2 / mTot) * vRelOut, (-m1 / m01) * vRelIn, 0.08);
  suns[0].acc.set(0, 0, 0);

  suns[1].pos.set((m0 / m01) * aIn, (-m2 / mTot) * -aOut, 0);
  suns[1].vel.set((-m2 / mTot) * vRelOut, (m0 / m01) * vRelIn, -0.08);
  suns[1].acc.set(0, 0, 0);

  suns[2].pos.set(0, (m01 / mTot) * -aOut, 0);
  suns[2].vel.set((m01 / mTot) * vRelOut, 0, 0);
  suns[2].acc.set(0, 0, 0);

  trisolaris.pos.set(-1.2, -0.6, 0.08);
  trisolaris.vel.set(-1.5, 0.3, 0.05);
  trisolaris.acc.set(0, 0, 0);
}

export function createInitialBodies(): {
  readonly suns: readonly CelestialBodyState[];
  readonly trisolaris: CelestialBodyState;
} {
  const suns: readonly CelestialBodyState[] = [
    {
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      acc: new THREE.Vector3(),
      mass: 1.1,
      luminosity: 1.52,
      radius: 0.43,
    },
    {
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      acc: new THREE.Vector3(),
      mass: 0.91,
      luminosity: 0.5,
      radius: 0.33,
    },
    {
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      acc: new THREE.Vector3(),
      mass: 0.54,
      luminosity: 0.08,
      radius: 0.24,
    },
  ];
  const trisolaris: CelestialBodyState = {
    pos: new THREE.Vector3(),
    vel: new THREE.Vector3(),
    acc: new THREE.Vector3(),
    mass: 0.000003,
    luminosity: 0,
    radius: 0.19,
  };
  seedThreeBodyEpoch(suns, trisolaris);
  return { suns, trisolaris };
}

export function stepThreeBodyPhysics(
  suns: readonly CelestialBodyState[],
  trisolaris: CelestialBodyState,
  clampedDelta: number,
  signedTimeRate: number,
  diffScratch: THREE.Vector3
): void {
  if (signedTimeRate === 0) return;

  const subSteps = 12;
  const dt = (clampedDelta * signedTimeRate) / subSteps;
  const G = 1.5;
  const starSofteningSq = 0.04;
  const planetSofteningSq = 0.05;

  const computeAccelerations = () => {
    for (let i = 0; i < 3; i++) {
      suns[i].acc.set(0, 0, 0);
      for (let j = 0; j < 3; j++) {
        if (i === j) continue;
        diffScratch.subVectors(suns[j].pos, suns[i].pos);
        const distSq = diffScratch.lengthSq() + starSofteningSq;
        const invDistCube = 1.0 / Math.pow(distSq, 1.5);
        suns[i].acc.addScaledVector(diffScratch, G * suns[j].mass * invDistCube);
      }
    }

    trisolaris.acc.set(0, 0, 0);
    for (let j = 0; j < 3; j++) {
      diffScratch.subVectors(suns[j].pos, trisolaris.pos);
      const distSq = diffScratch.lengthSq() + planetSofteningSq;
      const invDistCube = 1.0 / Math.pow(distSq, 1.5);
      trisolaris.acc.addScaledVector(diffScratch, G * suns[j].mass * invDistCube);
    }
  };

  computeAccelerations();
  for (let step = 0; step < subSteps; step++) {
    for (let i = 0; i < 3; i++) {
      suns[i].vel.addScaledVector(suns[i].acc, 0.5 * dt);
      suns[i].pos.addScaledVector(suns[i].vel, dt);
    }
    trisolaris.vel.addScaledVector(trisolaris.acc, 0.5 * dt);
    trisolaris.pos.addScaledVector(trisolaris.vel, dt);

    computeAccelerations();

    for (let i = 0; i < 3; i++) {
      suns[i].vel.addScaledVector(suns[i].acc, 0.5 * dt);
    }
    trisolaris.vel.addScaledVector(trisolaris.acc, 0.5 * dt);
  }

  const escapeRadiusSq = 17.64;
  let bodyEjected =
    trisolaris.pos.lengthSq() > escapeRadiusSq &&
    trisolaris.pos.dot(trisolaris.vel) > 0;
  for (let i = 0; i < 3; i++) {
    if (
      suns[i].pos.lengthSq() > escapeRadiusSq &&
      suns[i].pos.dot(suns[i].vel) > 0
    ) {
      bodyEjected = true;
    }
  }
  if (bodyEjected) {
    seedThreeBodyEpoch(suns, trisolaris);
  }
}

export function computePlanetIrradiance(
  suns: readonly CelestialBodyState[],
  trisolaris: CelestialBodyState
): {
  readonly bolometricFlux: number;
  readonly tidalHeating: number;
  readonly dominantSunIdx: number;
} {
  let bolometricFlux = 0;
  let tidalHeating = 0;
  let dominantSunIdx = 0;
  let maxPull = -1;
  for (let i = 0; i < 3; i++) {
    const dSq = Math.max(0.22, trisolaris.pos.distanceToSquared(suns[i].pos));
    bolometricFlux += suns[i].luminosity / dSq;
    const d6 = dSq * dSq * dSq;
    tidalHeating += (suns[i].mass * suns[i].mass) / (d6 * 4.5);
    const pull = suns[i].mass / dSq;
    if (pull > maxPull) {
      maxPull = pull;
      dominantSunIdx = i;
    }
  }
  return { bolometricFlux, tidalHeating, dominantSunIdx };
}
