import { useEffect, useRef } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize, {
  applyResponsiveCamera,
  getResponsivePixelRatio,
} from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(new THREE.Scene());
  const { setLoading } = useLoading();

  useEffect(() => {
    const mount = canvasDiv.current;
    if (!mount) return;

    let disposed = false;
    const rect = mount.getBoundingClientRect();
    const width = Math.max(rect.width, 1);
    const height = Math.max(rect.height, 1);
    const compactView = width <= 768;
    const scene = sceneRef.current;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !compactView && window.devicePixelRatio < 2,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(getResponsivePixelRatio(width));
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.shadowMap.enabled = false;
    mount.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(14.5, width / height, 0.1, 1000);
    applyResponsiveCamera(camera, width, height);

    let character: THREE.Object3D | null = null;
    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | null = null;
    let introTimeout: ReturnType<typeof setTimeout> | undefined;
    let resizeFrame = 0;
    const clock = new THREE.Clock();

    const light = setLighting(scene, compactView);
    const progress = setProgress((value) => setLoading(value));
    const { loadCharacter } = setCharacter(renderer, scene, camera);

    loadCharacter()
      .then((gltf) => {
        if (!gltf || disposed) return;

        const animations = setAnimations(gltf);
        if (hoverDivRef.current) {
          animations.hover(gltf, hoverDivRef.current);
        }
        mixer = animations.mixer;
        character = gltf.scene;
        scene.add(character);
        headBone = character.getObjectByName("spine006") || null;
        screenLight = character.getObjectByName("screenlight") || null;

        progress.loaded().then(() => {
          if (disposed) return;
          introTimeout = setTimeout(() => {
            if (disposed) return;
            light.turnOnLights();
            animations.startIntro();
          }, 2500);
        });

        handleResize(renderer, camera, canvasDiv, character);
      })
      .catch((error) => console.error("Character scene failed to load:", error));

    const scheduleResize = () => {
      if (disposed) return;
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() =>
        handleResize(renderer, camera, canvasDiv, character)
      );
    };

    window.addEventListener("resize", scheduleResize);
    window.visualViewport?.addEventListener("resize", scheduleResize);
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleResize)
        : null;
    resizeObserver?.observe(mount);

    let mouse = { x: 0, y: 0 };
    const interpolation = { x: 0.1, y: 0.2 };

    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => {
        mouse = { x, y };
      });
    };
    document.addEventListener("mousemove", onMouseMove);

    let touchDebounce: ReturnType<typeof setTimeout> | undefined;
    let touchTarget: HTMLElement | null = null;
    let touchHandler: ((event: TouchEvent) => void) | null = null;
    const removeTouchMove = () => {
      if (touchTarget && touchHandler) {
        touchTarget.removeEventListener("touchmove", touchHandler);
      }
      touchTarget = null;
      touchHandler = null;
    };
    const onTouchStart = (event: TouchEvent) => {
      removeTouchMove();
      clearTimeout(touchDebounce);
      touchTarget = event.target as HTMLElement;
      touchHandler = (moveEvent: TouchEvent) =>
        handleTouchMove(moveEvent, (x, y) => {
          mouse = { x, y };
        });
      touchDebounce = setTimeout(() => {
        if (!disposed && touchTarget && touchHandler) {
          touchTarget.addEventListener("touchmove", touchHandler, {
            passive: true,
          });
        }
      }, 200);
    };
    const onTouchEnd = () => {
      clearTimeout(touchDebounce);
      removeTouchMove();
      handleTouchEnd((x, y, interpolationX, interpolationY) => {
        mouse = { x, y };
        interpolation.x = interpolationX;
        interpolation.y = interpolationY;
      });
    };

    const landingDiv = document.getElementById("landingDiv");
    landingDiv?.addEventListener("touchstart", onTouchStart, { passive: true });
    landingDiv?.addEventListener("touchend", onTouchEnd, { passive: true });

    let isIntersecting = true;
    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isIntersecting = entry?.isIntersecting ?? true;
            },
            { threshold: 0 }
          )
        : null;
    intersectionObserver?.observe(mount);

    let animationFrame = 0;
    const animate = () => {
      animationFrame = requestAnimationFrame(animate);
      const isActive = isIntersecting && !document.hidden;
      const delta = clock.getDelta();
      if (!isActive) return;

      if (headBone) {
        handleHeadRotation(
          headBone,
          mouse.x,
          mouse.y,
          interpolation.x,
          interpolation.y,
          THREE.MathUtils.lerp
        );
        light.setPointLight(screenLight);
      }
      if (mixer) {
        mixer.update(delta);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrame);
      cancelAnimationFrame(resizeFrame);
      clearTimeout(touchDebounce);
      clearTimeout(introTimeout);
      removeTouchMove();

      window.removeEventListener("resize", scheduleResize);
      window.visualViewport?.removeEventListener("resize", scheduleResize);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener("mousemove", onMouseMove);
      landingDiv?.removeEventListener("touchstart", onTouchStart);
      landingDiv?.removeEventListener("touchend", onTouchEnd);

      scene.clear();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="character-container">
      <div className="character-model" ref={canvasDiv}>
        <div className="character-rim"></div>
        <div className="character-hover" ref={hoverDivRef}></div>
      </div>
    </div>
  );
};

export default Scene;
