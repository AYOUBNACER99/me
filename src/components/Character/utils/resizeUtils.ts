import * as THREE from "three";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";

const managedTriggerIds = [
  "charLanding",
  "charAbout",
  "charWhat",
  "charWhatMobile",
  "career",
];

export const getResponsivePixelRatio = (width: number) =>
  Math.min(window.devicePixelRatio || 1, width <= 768 ? 1.5 : 2);

export const applyResponsiveCamera = (
  camera: THREE.PerspectiveCamera,
  width: number,
  height: number
) => {
  const safeWidth = Math.max(width, 1);
  const safeHeight = Math.max(height, 1);
  camera.aspect = safeWidth / safeHeight;

  if (safeWidth > 1024) {
    // Original desktop framing is preserved exactly.
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
  } else {
    // Narrow canvases need the whole character pulled into frame. This keeps
    // the same GLTF model and animations, only the camera is reframed.
    const zoom = 1.05;
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distanceForHeight = (17.5 * zoom) / (2 * tanHalfFov);
    const distanceForWidth = (16.5 * zoom) / (2 * tanHalfFov * camera.aspect);
    const distance = THREE.MathUtils.clamp(
      Math.max(distanceForHeight, distanceForWidth),
      65,
      150
    );

    camera.position.set(0, 7.4, 2 + distance);
    camera.zoom = zoom;
  }

  camera.updateProjectionMatrix();
};

export default function handleResize(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  canvasDiv: React.RefObject<HTMLDivElement>,
  character: THREE.Object3D | null = null
) {
  if (!canvasDiv.current) return;

  const rect = canvasDiv.current.getBoundingClientRect();
  const width = Math.max(rect.width, 1);
  const height = Math.max(rect.height, 1);

  renderer.setPixelRatio(getResponsivePixelRatio(width));
  renderer.setSize(width, height, false);
  applyResponsiveCamera(camera, width, height);

  if (character) {
    // Only rebuild the character/career triggers managed here. Killing every
    // trigger also killed Contact's own reveal animation before it could play.
    managedTriggerIds.forEach((id) => ScrollTrigger.getById(id)?.kill());
    setCharTimeline(character, camera);
    setAllTimeline();
  }
}
