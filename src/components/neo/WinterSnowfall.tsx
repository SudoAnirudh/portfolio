"use client";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface WinterSnowfallProps {
  enabled?: boolean;
}

export default function WinterSnowfall({ enabled = true }: WinterSnowfallProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const container = containerRef.current;
    if (!container) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 14;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // 1. 3D Depth Pixel Snowfield
    const snowCount = width < 768 ? 220 : 420;
    const positions = new Float32Array(snowCount * 3);
    const velocities = new Float32Array(snowCount * 2);

    for (let i = 0; i < snowCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 16;
      velocities[i * 2] = 0.018 + Math.random() * 0.032; // fall speed
      velocities[i * 2 + 1] = Math.random() * Math.PI * 2; // phase
    }

    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const snowMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.16,
      transparent: true,
      opacity: 0.85,
    });
    const snowPoints = new THREE.Points(snowGeo, snowMat);
    scene.add(snowPoints);

    // Secondary crisp white snow layer
    const whiteCount = Math.floor(snowCount * 0.55);
    const whitePositions = new Float32Array(whiteCount * 3);
    const whiteVelocities = new Float32Array(whiteCount * 2);
    for (let i = 0; i < whiteCount; i++) {
      whitePositions[i * 3] = (Math.random() - 0.5) * 32;
      whitePositions[i * 3 + 1] = (Math.random() - 0.5) * 24;
      whitePositions[i * 3 + 2] = (Math.random() - 0.5) * 12;
      whiteVelocities[i * 2] = 0.012 + Math.random() * 0.025;
      whiteVelocities[i * 2 + 1] = Math.random() * Math.PI * 2;
    }

    const whiteGeo = new THREE.BufferGeometry();
    whiteGeo.setAttribute("position", new THREE.BufferAttribute(whitePositions, 3));
    const whiteMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.13,
      transparent: true,
      opacity: 0.9,
    });
    const whitePoints = new THREE.Points(whiteGeo, whiteMat);
    scene.add(whitePoints);

    // 2. Floating 3D Neo-Brutalist Low-Poly Ice Crystals (with ink edges)
    const crystalGroup = new THREE.Group();
    const crystalBaseGeo = new THREE.OctahedronGeometry(0.45, 0);
    const crystalEdgeGeo = new THREE.EdgesGeometry(crystalBaseGeo);
    const crystalFaceMat = new THREE.MeshBasicMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.55,
    });
    const crystalEdgeMat = new THREE.LineBasicMaterial({
      color: 0x0d0d0d,
      transparent: true,
      opacity: 0.75,
    });

    interface CrystalMeta {
      mesh: THREE.Group;
      rx: number;
      ry: number;
      floatOffset: number;
      baseY: number;
    }

    const crystals: CrystalMeta[] = [];
    const crystalCoords: Array<[number, number, number, number]> = [
      [-11.5, 5.5, -2, 0.9],
      [11.5, 4.5, -3, 1.0],
      [-12.5, -2.5, -1, 0.75],
      [12.2, -3.8, -2, 0.85],
      [-9.5, -6.5, -4, 0.7],
      [9.8, 6.8, -4, 0.8],
    ];

    for (const [cx, cy, cz, scale] of crystalCoords) {
      const crystal = new THREE.Group();
      const mesh = new THREE.Mesh(crystalBaseGeo, crystalFaceMat);
      const edges = new THREE.LineSegments(crystalEdgeGeo, crystalEdgeMat);
      crystal.add(mesh);
      crystal.add(edges);
      crystal.position.set(cx, cy, cz);
      crystal.scale.setScalar(scale);
      crystalGroup.add(crystal);
      crystals.push({
        mesh: crystal,
        rx: 0.004 + Math.random() * 0.006,
        ry: 0.006 + Math.random() * 0.008,
        floatOffset: Math.random() * Math.PI * 2,
        baseY: cy,
      });
    }
    scene.add(crystalGroup);

    // Subtle cursor parallax
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / width - 0.5) * 1.4;
      pointer.targetY = -(e.clientY / height - 0.5) * 0.9;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    let time = 0;
    let frameId = 0;

    const animate = () => {
      time += 0.016;

      // Smooth camera parallax
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;
      camera.position.x = pointer.x;
      camera.position.y = pointer.y;
      camera.lookAt(0, 0, 0);

      // Update cyan snow
      const posAttr = snowGeo.getAttribute("position") as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < snowCount; i++) {
        arr[i * 3 + 1] -= velocities[i * 2];
        arr[i * 3] += Math.sin(time + velocities[i * 2 + 1]) * 0.008;
        if (arr[i * 3 + 1] < -12) {
          arr[i * 3 + 1] = 12;
          arr[i * 3] = (Math.random() - 0.5) * 34;
        }
      }
      posAttr.needsUpdate = true;

      // Update white snow
      const wAttr = whiteGeo.getAttribute("position") as THREE.BufferAttribute;
      const wArr = wAttr.array as Float32Array;
      for (let i = 0; i < whiteCount; i++) {
        wArr[i * 3 + 1] -= whiteVelocities[i * 2];
        wArr[i * 3] += Math.cos(time * 0.8 + whiteVelocities[i * 2 + 1]) * 0.006;
        if (wArr[i * 3 + 1] < -12) {
          wArr[i * 3 + 1] = 12;
          wArr[i * 3] = (Math.random() - 0.5) * 32;
        }
      }
      wAttr.needsUpdate = true;

      // Spin and bob 3D ice crystals
      for (const c of crystals) {
        c.mesh.rotation.x += c.rx;
        c.mesh.rotation.y += c.ry;
        c.mesh.position.y = c.baseY + Math.sin(time * 1.2 + c.floatOffset) * 0.35;
      }

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      snowGeo.dispose();
      snowMat.dispose();
      whiteGeo.dispose();
      whiteMat.dispose();
      crystalBaseGeo.dispose();
      crystalEdgeGeo.dispose();
      crystalFaceMat.dispose();
      crystalEdgeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-20 motion-reduce:hidden"
    />
  );
}
