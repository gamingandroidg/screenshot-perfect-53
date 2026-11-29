import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import { CatmullRomCurve3, ExtrudeGeometry, Shape, Vector3, type Group } from "three";
import { useReducedMotion } from "framer-motion";

type Palette = { box: string; lid: string; ribbon: string; heart: string };

function RibbonLoop({ flipped, color }: { flipped?: boolean; color: string }) {
  const curve = useMemo(() => new CatmullRomCurve3([
    new Vector3(0, 0, 0), new Vector3(flipped ? -.62 : .62, .4, -.05),
    new Vector3(flipped ? -.84 : .84, .08, .08), new Vector3(0, -.06, .15),
  ], true), [flipped]);
  return <mesh><tubeGeometry args={[curve, 48, .115, 8, true]} /><meshStandardMaterial color={color} roughness={.3} metalness={.1} /></mesh>;
}

function Heart3D({ color, position, scale = 1 }: { color: string; position: [number, number, number]; scale?: number }) {
  const geometry = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(0, .15);
    shape.bezierCurveTo(.5, .65, .9, .1, 0, -.65);
    shape.bezierCurveTo(-.9, .1, -.5, .65, 0, .15);
    return new ExtrudeGeometry(shape, { depth: .18, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: .09, bevelThickness: .09 });
  }, []);
  return <mesh geometry={geometry} position={position} scale={scale} rotation={[.1, -.4, -.18]}><meshStandardMaterial color={color} roughness={.25} metalness={.08} /></mesh>;
}

function Present({ open, palette, reduced }: { open: boolean; palette: Palette; reduced: boolean }) {
  const group = useRef<Group>(null);
  const lid = useRef<Group>(null);
  useFrame(({ clock }, delta) => {
    if (group.current) {
      group.current.position.y = reduced ? 0 : Math.sin(clock.elapsedTime * 1.3) * .1;
      group.current.rotation.y = -.38 + (reduced ? 0 : Math.sin(clock.elapsedTime * .55) * .12);
    }
    if (lid.current) {
      const target = open ? 2.8 : .94;
      lid.current.position.y += (target - lid.current.position.y) * Math.min(1, delta * 5);
      lid.current.rotation.z += ((open ? -.35 : 0) - lid.current.rotation.z) * Math.min(1, delta * 4);
    }
  });
  return <group ref={group} rotation={[.12, -.38, 0]} scale={1.2}>
    <RoundedBox args={[2.15, 1.65, 1.85]} radius={.09} smoothness={4} castShadow><meshStandardMaterial color={palette.box} roughness={.4} /></RoundedBox>
    <RoundedBox args={[.32, 1.67, 1.88]} radius={.025} smoothness={3} position={[0, 0, 0]}><meshStandardMaterial color={palette.ribbon} roughness={.32} metalness={.1} /></RoundedBox>
    <RoundedBox args={[2.18, 1.67, .32]} radius={.025} smoothness={3}><meshStandardMaterial color={palette.ribbon} roughness={.32} metalness={.1} /></RoundedBox>
    <group ref={lid} position={[0, .94, 0]}>
      <RoundedBox args={[2.31, .35, 2.02]} radius={.065} smoothness={4} castShadow><meshStandardMaterial color={palette.lid} roughness={.32} /></RoundedBox>
      <RoundedBox args={[.34, .37, 2.05]} radius={.025} smoothness={3}><meshStandardMaterial color={palette.ribbon} roughness={.25} metalness={.1} /></RoundedBox>
      <RoundedBox args={[2.33, .37, .34]} radius={.025} smoothness={3}><meshStandardMaterial color={palette.ribbon} roughness={.25} metalness={.1} /></RoundedBox>
      <group position={[0, .34, 0]} rotation={[0, .12, 0]}><RibbonLoop color={palette.ribbon} /><RibbonLoop flipped color={palette.ribbon} /><RoundedBox args={[.38, .25, .33]} radius={.09}><meshStandardMaterial color={palette.ribbon} roughness={.25} /></RoundedBox></group>
    </group>
    <Heart3D color={palette.heart} position={[-1.9, 1.15, .2]} scale={.52} />
    <Heart3D color={palette.lid} position={[1.7, 1.7, -.2]} scale={.37} />
    <Heart3D color={palette.heart} position={[1.85, -.25, .3]} scale={.26} />
    {open && <Heart3D color={palette.heart} position={[0, 1.6, 0]} scale={.65} />}
  </group>;
}

export default function GiftScene({ open }: { open: boolean }) {
  const [palette, setPalette] = useState<Palette | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    const swatch = document.createElement("canvas");
    swatch.width = 1; swatch.height = 1;
    const painter = swatch.getContext("2d", { willReadFrequently: true });
    if (!painter) return;
    const read = (token: string) => {
      painter.clearRect(0, 0, 1, 1);
      painter.fillStyle = styles.getPropertyValue(token).trim();
      painter.fillRect(0, 0, 1, 1);
      const pixel = painter.getImageData(0, 0, 1, 1).data;
      return `rgb(${pixel[0] ?? 0}, ${pixel[1] ?? 0}, ${pixel[2] ?? 0})`;
    };
    setPalette({ box: read("--gift-box"), lid: read("--gift-lid"), ribbon: read("--gift-ribbon"), heart: read("--gift-heart") });
  }, []);
  if (!palette) return null;
  return <Canvas camera={{ position: [0, 2.8, 7.8], fov: 38 }} dpr={[1, 1.7]} gl={{ alpha: true, antialias: true }} shadows>
    <ambientLight intensity={1.2} /><directionalLight position={[3, 6, 4]} intensity={2.3} castShadow /><directionalLight position={[-4, 2, -3]} intensity={.7} />
    <Present open={open} palette={palette} reduced={Boolean(reduced)} />
    <ContactShadows position={[0, -1.35, 0]} opacity={.22} scale={8} blur={3} far={3} color={palette.heart} />
  </Canvas>;
}