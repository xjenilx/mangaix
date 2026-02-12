
import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { MangaPanel } from '../types';

interface ThreeViewerProps {
  panels: MangaPanel[];
}

const ThreeViewer: React.FC<ThreeViewerProps> = ({ panels }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.05);

    // Lore Crystals (Interactive Nodes)
    const crystalGeo = new THREE.IcosahedronGeometry(0.5, 1);
    const crystalMat = new THREE.MeshPhongMaterial({
      color: 0x8800ff,
      emissive: 0x3300aa,
      shininess: 100,
      transparent: true,
      opacity: 0.8
    });

    for (let i = 0; i < 15; i++) {
      const crystal = new THREE.Mesh(crystalGeo, crystalMat);
      crystal.position.set(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        -Math.random() * 100
      );
      scene.add(crystal);
    }

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);

    const textureLoader = new THREE.TextureLoader();
    const planeGroup = new THREE.Group();

    // Add Starfield Background Particles
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 2000;
    const starCoords = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) starCoords[i] = (Math.random() - 0.5) * 100;
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starCoords, 3));
    const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.1, transparent: true, opacity: 0.5 });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    panels.forEach((panel, index) => {
      textureLoader.load(panel.imageUrl, (texture) => {
        const geometry = new THREE.PlaneGeometry(4, 5.5);
        const material = new THREE.MeshBasicMaterial({
          map: texture,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.8,
          // Add a subtle border glow effect (simulated)
          blending: THREE.AdditiveBlending
        });
        const plane = new THREE.Mesh(geometry, material);

        // Tunnel Layout
        plane.position.x = Math.sin(index * 1.5) * 8;
        plane.position.y = (index - panels.length / 2) * 4;
        plane.position.z = -index * 10;

        plane.lookAt(0, 0, -index * 10 - 20);
        planeGroup.add(plane);
      });
    });

    scene.add(planeGroup);
    camera.position.z = 15;

    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);

      // Gentle parallax and floating
      planeGroup.position.x += (mouse.current.x * 2 - planeGroup.position.x) * 0.05;
      planeGroup.position.y += (mouse.current.y * 2 - planeGroup.position.y) * 0.05;

      // Individual panel floating
      planeGroup.children.forEach((child, i) => {
        child.position.y += Math.sin(Date.now() * 0.001 + i) * 0.01;
      });

      stars.rotation.y += 0.0005;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeChild(renderer.domElement);
      scene.clear();
      renderer.dispose();
    };
  }, [panels]);

  return (
    <div ref={containerRef} className="w-full h-full bg-[#050505] overflow-hidden border border-white/5 relative">
      <div className="absolute inset-0 bg-gradient-radial from-red-600/5 to-transparent pointer-events-none" />
      <div className="absolute top-8 left-8 z-10 pointer-events-none">
        <div className="flex flex-col gap-1">
          <span className="bg-red-600/10 text-red-500 border border-red-500/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.4em] backdrop-blur-md">
            Neural Spatial Manifest
          </span>
          <p className="text-[8px] text-gray-600 font-bold uppercase tracking-widest ml-4">Tracking Observer Presence...</p>
        </div>
      </div>
    </div>
  );
};

export default ThreeViewer;
