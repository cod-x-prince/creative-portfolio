import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import * as THREE from "three";

type IntroLoaderProps = {
  onRevealStart: () => void;
  onComplete: () => void;
};

const REVEAL_START_DELAY = 1780;
const INTRO_COMPLETE_DELAY = 2280;

function drawTrackedText(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  tracking: number,
) {
  let cursor = x;

  for (const character of text) {
    context.fillText(character, cursor, y);
    cursor += context.measureText(character).width + tracking;
  }
}

function createTypeTexture(
  phrase: string,
  fontSize: number,
  weight: number,
  tracking: number,
) {
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = 2048;
  textureCanvas.height = 256;

  const context = textureCanvas.getContext("2d");
  if (!context) {
    throw new Error("Canvas text is unavailable.");
  }

  context.clearRect(0, 0, textureCanvas.width, textureCanvas.height);
  context.fillStyle = "#11110f";
  context.font = `${weight} ${fontSize}px Manrope, Arial, sans-serif`;
  context.textBaseline = "middle";

  const repeated = `${phrase}      ${phrase}      ${phrase}      `;
  const singleWidth = Array.from(repeated).reduce(
    (width, character) => width + context.measureText(character).width + tracking,
    0,
  );

  for (
    let start = -singleWidth;
    start < textureCanvas.width + singleWidth;
    start += singleWidth
  ) {
    drawTrackedText(
      context,
      repeated,
      start,
      textureCanvas.height / 2 + 3,
      tracking,
    );
  }

  const texture = new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;

  return texture;
}

function makeOpenOrbit(
  radius: number,
  startAngle: number,
  endAngle: number,
  colour: number,
  opacity: number,
) {
  const points: THREE.Vector3[] = [];
  const steps = 180;

  for (let index = 0; index <= steps; index += 1) {
    const angle = startAngle + ((endAngle - startAngle) * index) / steps;
    points.push(
      new THREE.Vector3(
        Math.cos(angle) * radius,
        0,
        Math.sin(angle) * radius,
      ),
    );
  }

  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({
    color: colour,
    transparent: true,
    opacity,
    depthWrite: false,
  });

  return new THREE.Line(geometry, material);
}

function IntroLoader({ onRevealStart, onComplete }: IntroLoaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const panel = panelRef.current;
    const revealTimer = window.setTimeout(onRevealStart, REVEAL_START_DELAY);
    const completeTimer = window.setTimeout(onComplete, INTRO_COMPLETE_DELAY);

    if (!canvas || !panel) {
      return () => {
        window.clearTimeout(revealTimer);
        window.clearTimeout(completeTimer);
      };
    }

    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      panel.dataset.webglFailed = "true";

      return () => {
        window.clearTimeout(revealTimer);
        window.clearTimeout(completeTimer);
      };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0xfafaf8, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 100);
    camera.position.set(0, 0, 6.5);

    const sculpture = new THREE.Group();
    sculpture.rotation.set(1.12, 0, -0.11);
    scene.add(sculpture);

    const disposeList: Array<THREE.BufferGeometry | THREE.Material | THREE.Texture> = [];

    const makeBand = (
      radius: number,
      height: number,
      phrase: string,
      fontSize: number,
      weight: number,
      tracking: number,
      opacity: number,
    ) => {
      const geometry = new THREE.CylinderGeometry(radius, radius, height, 192, 1, true);
      const texture = createTypeTexture(phrase, fontSize, weight, tracking);
      const material = new THREE.MeshBasicMaterial({
        map: texture,
        color: 0xffffff,
        transparent: true,
        opacity,
        side: THREE.DoubleSide,
        depthWrite: false,
        alphaTest: 0.02,
      });
      const mesh = new THREE.Mesh(geometry, material);

      disposeList.push(geometry, material, texture);
      sculpture.add(mesh);
      return mesh;
    };

    const outerBand = makeBand(
      1.56,
      0.38,
      "PARMBEER  •  REPRESENTATION  •",
      70,
      800,
      2.6,
      1,
    );
    const innerBand = makeBand(
      0.97,
      0.23,
      "HELPING EXPERTS LOOK AS SMART AS THEY SOUND  •",
      32,
      700,
      1.4,
      0.8,
    );
    innerBand.position.y = -0.035;

    const microBand = makeBand(
      1.25,
      0.052,
      "STRATEGY  •  EDITING  •  DIRECTION  •",
      18,
      700,
      1.2,
      0.45,
    );
    microBand.position.y = 0.29;

    const orbitOne = makeOpenOrbit(1.84, 0.22, Math.PI * 1.62, 0x11110f, 0.43);
    orbitOne.position.y = -0.08;
    orbitOne.rotation.x = 0.13;
    sculpture.add(orbitOne);

    const orbitTwo = makeOpenOrbit(1.29, Math.PI * 0.28, Math.PI * 1.92, 0x11110f, 0.24);
    orbitTwo.position.y = 0.16;
    orbitTwo.rotation.x = -0.25;
    sculpture.add(orbitTwo);

    disposeList.push(
      orbitOne.geometry,
      orbitOne.material as THREE.Material,
      orbitTwo.geometry,
      orbitTwo.material as THREE.Material,
    );

    let frame = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;
    const startTime = performance.now();

    const resize = () => {
      const bounds = panel.getBoundingClientRect();
      const width = Math.max(bounds.width, 1);
      const height = Math.max(bounds.height, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = panel.getBoundingClientRect();
      const normalizedX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      const normalizedY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

      targetTiltX = normalizedY * 0.15;
      targetTiltY = normalizedX * 0.24;
    };

    const handlePointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };

    const animate = (time: number) => {
      const elapsed = (time - startTime) / 1000;
      const progress = Math.min(elapsed / (REVEAL_START_DELAY / 1000), 1);
      const entrance = 1 - Math.pow(1 - Math.min(progress / 0.25, 1), 3);
      const exit = Math.max((progress - 0.68) / 0.32, 0);
      const easedExit = exit * exit * (3 - 2 * exit);

      currentTiltX += (targetTiltX - currentTiltX) * 0.06;
      currentTiltY += (targetTiltY - currentTiltY) * 0.06;

      sculpture.rotation.x = 1.12 + currentTiltX;
      sculpture.rotation.y = currentTiltY;
      sculpture.rotation.z = -0.11 + Math.sin(elapsed * 0.8) * 0.024;

      outerBand.rotation.y = elapsed * 0.72;
      innerBand.rotation.y = -elapsed * 0.98 + 0.48;
      microBand.rotation.y = elapsed * 0.39 - 0.75;
      orbitOne.rotation.y = elapsed * -0.19;
      orbitTwo.rotation.y = elapsed * 0.27;

      sculpture.position.set(easedExit * 3.75, -easedExit * 2.7, 0);
      const scale = (0.42 + entrance * 0.58) * (1 - easedExit * 0.14);
      sculpture.scale.setScalar(scale);

      panel.style.setProperty(
        "--three-loader-opacity",
        (Math.min(entrance * 1.5, 1) * (1 - easedExit)).toFixed(3),
      );

      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    panel.addEventListener("pointermove", handlePointerMove);
    panel.addEventListener("pointerleave", handlePointerLeave);
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      panel.removeEventListener("pointermove", handlePointerMove);
      panel.removeEventListener("pointerleave", handlePointerLeave);
      window.clearTimeout(revealTimer);
      window.clearTimeout(completeTimer);
      disposeList.forEach((asset) => asset.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, [onComplete, onRevealStart]);

  return (
    <div className="three-intro" role="status" aria-label="Opening Parmbeer portfolio">
      <motion.div
        ref={panelRef}
        className="three-intro__panel"
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        transition={{
          delay: REVEAL_START_DELAY / 1000,
          duration: 0.5,
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        <canvas ref={canvasRef} className="three-intro__canvas" />
        <p className="three-intro__status" aria-hidden="true">
          PARMBEER / 2026
        </p>
        <p className="three-intro__fallback" aria-hidden="true">
          PARMBEER
        </p>
      </motion.div>
    </div>
  );
}

export default IntroLoader;
