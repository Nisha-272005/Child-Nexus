
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Since we're having issues with OrbitControls import, let's create a simpler scene without it
interface ThreeDSceneProps {
  className?: string;
}

const ThreeDScene = ({ className = 'h-[500px]' }: ThreeDSceneProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const objectsRef = useRef<THREE.Mesh[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color('#f8fafc');

    // Initialize camera
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    cameraRef.current = camera;
    camera.position.z = 5;

    // Initialize renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    rendererRef.current = renderer;
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    containerRef.current.appendChild(renderer.domElement);

    // Add ambient light
    const ambientLight = new THREE.AmbientLight(0x404040, 2);
    scene.add(ambientLight);

    // Add directional light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);

    // Add legal objects (symbols)
    const createLegalSymbols = () => {
      // Gavel / Hammer of Justice
      const hammerGeometry = new THREE.CylinderGeometry(0.1, 0.2, 1.5, 32);
      const hammerMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x4338CA,
        metalness: 0.3,
        roughness: 0.4
      });
      const hammer = new THREE.Mesh(hammerGeometry, hammerMaterial);
      hammer.position.set(-2, 0, 0);
      hammer.rotation.z = Math.PI / 4;
      scene.add(hammer);
      objectsRef.current.push(hammer);

      // Scales of Justice (Base)
      const scalesBaseGeometry = new THREE.BoxGeometry(0.2, 0.2, 2);
      const scalesBaseMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x3B82F6,
        metalness: 0.5,
        roughness: 0.4
      });
      const scalesBase = new THREE.Mesh(scalesBaseGeometry, scalesBaseMaterial);
      scalesBase.position.set(1, 0, 0);
      scene.add(scalesBase);
      objectsRef.current.push(scalesBase);

      // Scales of Justice (Left Scale)
      const scaleGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.05, 32);
      const scaleMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x0EA5E9,
        metalness: 0.6,
        roughness: 0.3
      });
      const leftScale = new THREE.Mesh(scaleGeometry, scaleMaterial);
      leftScale.position.set(0.5, -0.3, 0);
      scene.add(leftScale);
      objectsRef.current.push(leftScale);

      // Scales of Justice (Right Scale)
      const rightScale = new THREE.Mesh(scaleGeometry, scaleMaterial);
      rightScale.position.set(1.5, -0.3, 0);
      scene.add(rightScale);
      objectsRef.current.push(rightScale);

      // Shield of Protection
      const shieldGeometry = new THREE.ConeGeometry(0.8, 1.2, 32, 1, true);
      const shieldMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x7E22CE,
        metalness: 0.4,
        roughness: 0.5,
        side: THREE.DoubleSide
      });
      const shield = new THREE.Mesh(shieldGeometry, shieldMaterial);
      shield.rotation.x = Math.PI;
      shield.position.set(0, 1, 0);
      scene.add(shield);
      objectsRef.current.push(shield);

      // Book of Law
      const bookGeometry = new THREE.BoxGeometry(1, 0.1, 1.5);
      const bookMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x1E40AF,
        metalness: 0.2,
        roughness: 0.8
      });
      const book = new THREE.Mesh(bookGeometry, bookMaterial);
      book.position.set(-0.5, -1, 0);
      scene.add(book);
      objectsRef.current.push(book);

      // Create simple shapes to represent legal symbols
      const heartShape = new THREE.Shape();
      const x = 0, y = 0;
      heartShape.moveTo(x + 0.5, y + 0.3);
      heartShape.bezierCurveTo(x + 0.5, y + 0.5, x + 0.3, y + 0.8, x, y + 0.8);
      heartShape.bezierCurveTo(x - 0.3, y + 0.8, x - 0.5, y + 0.5, x - 0.5, y + 0.3);
      heartShape.bezierCurveTo(x - 0.5, y + 0.1, x - 0.3, y - 0.2, x, y);
      heartShape.bezierCurveTo(x + 0.3, y - 0.2, x + 0.5, y + 0.1, x + 0.5, y + 0.3);

      const heartGeometry = new THREE.ExtrudeGeometry(heartShape, {
        depth: 0.2,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.02,
        bevelSegments: 3
      });
      
      const heartMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x0D9488,
        metalness: 0.2,
        roughness: 0.6
      });
      
      const heart = new THREE.Mesh(heartGeometry, heartMaterial);
      heart.position.set(2.5, -1, 0);
      heart.scale.set(0.8, 0.8, 0.8);
      scene.add(heart);
      objectsRef.current.push(heart);
    };

    createLegalSymbols();

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      
      // Add animations to objects
      objectsRef.current.forEach((obj, index) => {
        // Different animations for different objects
        if (index % 3 === 0) {
          obj.rotation.x += 0.005;
          obj.rotation.y += 0.01;
        } else if (index % 3 === 1) {
          obj.rotation.y += 0.01;
          obj.rotation.z += 0.005;
        } else {
          obj.rotation.x += 0.01;
          obj.rotation.z += 0.005;
        }
      });

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate();

    // Responsive handling
    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current) return;
      
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      
      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (rendererRef.current && rendererRef.current.domElement && containerRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className={`${className} scene-container`}></div>;
};

export default ThreeDScene;
