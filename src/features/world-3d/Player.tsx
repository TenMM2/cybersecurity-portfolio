import { useFrame } from '@react-three/fiber'
import { memo, useMemo, useRef } from 'react'
import { MathUtils, Object3D, type Group, type InstancedMesh, type Mesh } from 'three'
import { useMovementKeys } from './controls'
import { player, useGameStore, view } from './gameStore'
import { frameTime } from './smoothing'
import { inputDirection, MAX_SPEED, stepPlayer, zoneAt } from './movement'

const TRAIL_LENGTH = 28
const TRAIL_LIFE = 0.8

/** Fading puffs left behind while moving, drawn as one instanced mesh. */
function Trail() {
  const mesh = useRef<InstancedMesh>(null)
  const puffs = useRef(Array.from({ length: TRAIL_LENGTH }, () => ({ x: 0, z: 0, age: TRAIL_LIFE })))
  const next = useRef(0)
  const cooldown = useRef(0)
  const dummy = useMemo(() => new Object3D(), [])

  useFrame((_, rawDelta) => {
    if (!mesh.current) return
    const delta = frameTime(rawDelta)
    cooldown.current -= delta
    if (cooldown.current <= 0 && Math.hypot(player.vx, player.vz) > 1.5) {
      const puff = puffs.current[next.current]
      puff.x = player.x - Math.sin(player.heading) * 0.45 + (Math.random() - 0.5) * 0.25
      puff.z = player.z - Math.cos(player.heading) * 0.45 + (Math.random() - 0.5) * 0.25
      puff.age = 0
      next.current = (next.current + 1) % TRAIL_LENGTH
      cooldown.current = 0.035
    }
    for (let index = 0; index < TRAIL_LENGTH; index++) {
      const puff = puffs.current[index]
      puff.age = Math.min(TRAIL_LIFE, puff.age + delta)
      const left = 1 - puff.age / TRAIL_LIFE
      dummy.position.set(puff.x, 0.25 + puff.age * 0.4, puff.z)
      dummy.scale.setScalar(left * 0.13)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(index, dummy.matrix)
    }
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, TRAIL_LENGTH]} frustumCulled={false}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#22d3ee" transparent opacity={0.65} depthWrite={false} />
    </instancedMesh>
  )
}

/** The explorer bot: it reads the controls, moves, and reports which zone it is standing in. */
export const Player = memo(function Player({ reducedMotion }: { reducedMotion: boolean }) {
  const keys = useMovementKeys()
  const root = useRef<Group>(null)
  const body = useRef<Group>(null)
  const ring = useRef<Mesh>(null)
  const eyes = useRef<Group>(null)
  const time = useRef(0)

  useFrame((_, delta) => {
    // A long frame (tab switch) must not teleport the bot.
    const dt = frameTime(delta)
    time.current += dt
    stepPlayer(player, inputDirection(keys.current, view.yaw), dt)

    const { nearZone, enterZone } = useGameStore.getState()
    const zone = zoneAt(player.x, player.z, nearZone)
    if (zone !== nearZone) enterZone(zone)

    const pace = Math.min(1, Math.hypot(player.vx, player.vz) / MAX_SPEED)
    if (root.current) {
      root.current.position.set(player.x, 0, player.z)
      root.current.rotation.y = player.heading
    }
    if (body.current) {
      const bob = reducedMotion ? 0 : Math.sin(time.current * (3 + pace * 6)) * (0.08 - pace * 0.04)
      body.current.position.y = 0.95 + bob
      body.current.rotation.x = MathUtils.damp(body.current.rotation.x, pace * 0.32, 8, dt)
    }
    if (ring.current && !reducedMotion) {
      ring.current.rotation.z += dt * (1.5 + pace * 6)
      ring.current.scale.setScalar(1 + Math.sin(time.current * 6) * 0.04)
    }
    // A quick blink every few seconds.
    if (eyes.current) eyes.current.scale.y = time.current % 3.6 > 3.45 ? 0.15 : 1
  })

  return (
    <>
      <group ref={root}>
        {/* soft contact shadow, since the shadow map is not redrawn as the bot moves */}
        <mesh position={[0, 0.07, 0]} rotation-x={-Math.PI / 2} raycast={() => null}>
          <circleGeometry args={[0.55, 24]} />
          <meshBasicMaterial color="#0f172a" transparent opacity={0.18} depthWrite={false} />
        </mesh>
        <group ref={body}>
          {/* torso */}
          <mesh>
            <capsuleGeometry args={[0.34, 0.22, 8, 24]} />
            <meshLambertMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, -0.05, 0]} rotation-x={Math.PI / 2}>
            <torusGeometry args={[0.345, 0.045, 12, 40]} />
            <meshLambertMaterial color="#6366f1" />
          </mesh>
          {/* head, visor and eyes */}
          <group position={[0, 0.68, 0]}>
            <mesh scale={[1.1, 0.92, 1]}>
              <sphereGeometry args={[0.38, 32, 24]} />
              <meshLambertMaterial color="#ffffff" />
            </mesh>
            <mesh position={[0, 0.01, 0.15]} scale={[1.25, 0.72, 0.95]}>
              <sphereGeometry args={[0.27, 32, 24]} />
              <meshLambertMaterial color="#0f172a" />
            </mesh>
            <group ref={eyes} position={[0, 0.02, 0.41]}>
              {[-0.11, 0.11].map((x) => (
                <mesh key={x} position={[x, 0, 0]} scale={[1, 1.35, 0.5]}>
                  <sphereGeometry args={[0.045, 16, 16]} />
                  <meshBasicMaterial color="#67e8f9" toneMapped={false} />
                </mesh>
              ))}
            </group>
            {[-0.42, 0.42].map((x) => (
              <mesh key={x} position={[x, 0, 0]} rotation-z={Math.PI / 2}>
                <cylinderGeometry args={[0.11, 0.11, 0.08, 20]} />
                <meshLambertMaterial color="#14b8a6" />
              </mesh>
            ))}
            <mesh position={[0, 0.43, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.2, 8]} />
              <meshLambertMaterial color="#94a3b8" />
            </mesh>
            <mesh position={[0, 0.56, 0]}>
              <sphereGeometry args={[0.065, 16, 16]} />
              <meshBasicMaterial color="#f59e0b" toneMapped={false} />
            </mesh>
          </group>
          {/* floating hands */}
          {[-0.52, 0.52].map((x) => (
            <mesh key={x} position={[x, -0.05, 0.02]}>
              <sphereGeometry args={[0.11, 20, 16]} />
              <meshLambertMaterial color="#6366f1" />
            </mesh>
          ))}
          {/* back pack, so the bot also reads well from behind */}
          <mesh position={[0, 0.08, -0.34]}>
            <boxGeometry args={[0.34, 0.36, 0.14]} />
            <meshLambertMaterial color="#6366f1" />
          </mesh>
          <mesh position={[0, 0.08, -0.42]} rotation-y={Math.PI}>
            <circleGeometry args={[0.08, 24]} />
            <meshBasicMaterial color="#67e8f9" toneMapped={false} />
          </mesh>
          {/* thruster */}
          <mesh position={[0, -0.55, 0]} rotation-x={Math.PI}>
            <coneGeometry args={[0.17, 0.3, 20, 1, true]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.6} depthWrite={false} />
          </mesh>
          <mesh ref={ring} position={[0, -0.5, 0]} rotation-x={Math.PI / 2}>
            <torusGeometry args={[0.36, 0.03, 10, 6]} />
            <meshBasicMaterial color="#06b6d4" toneMapped={false} />
          </mesh>
        </group>
      </group>
      {!reducedMotion && <Trail />}
    </>
  )
})
