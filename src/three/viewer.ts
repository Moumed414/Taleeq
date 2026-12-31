import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { learningAssets, type LearningAssetId } from './assets';

// Render only while the host is visible. HTML and posters remain available.
export function createViewer(host: HTMLElement, id: LearningAssetId, clip = 'idle') {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const empty = { dispose() {}, play(_name: string) {} };
  if (reduced.matches) return empty;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch { return empty; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, .1, 50);
  camera.position.set(0, .18, 5.2);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xf1e7ff, 0x513274, 2.1));
  const key = new THREE.DirectionalLight(0xfff2ff, 3);
  key.position.set(3, 4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xb67aff, 2.4);
  rim.position.set(-3, 2, -2); scene.add(rim);
  const root = new THREE.Group(); scene.add(root);
  const placeholder = new THREE.Mesh(new THREE.IcosahedronGeometry(.7, 1),
    new THREE.MeshStandardMaterial({ color: 0x9a49d4, wireframe: true }));
  root.add(placeholder);
  host.append(renderer.domElement);
  let disposed = false, visible = false, frame = 0;
  let mixer: THREE.AnimationMixer | undefined;
  let clips: THREE.AnimationClip[] = [];
  let action: THREE.AnimationAction | undefined;
  let requestedClip = clip;
  const pointer = new THREE.Vector2(), follow = new THREE.Vector2();
  const clock = new THREE.Clock();
  function play(name: string) {
    requestedClip = name;
    const next = clips.find(c => c.name === name);
    if (!mixer || !next) return;
    action?.fadeOut(.2);
    action = mixer.clipAction(next);
    action.reset().fadeIn(.2).play();
  }
  function release(object: THREE.Object3D) {
    const geometries = new Set<THREE.BufferGeometry>(), materials = new Set<THREE.Material>();
    object.traverse(item => {
      if (item instanceof THREE.Mesh) {
        geometries.add(item.geometry);
        (Array.isArray(item.material) ? item.material : [item.material]).forEach(m => materials.add(m));
      }
    });
    geometries.forEach(g => g.dispose());
    materials.forEach(m => m.dispose());
  }
  const asset = learningAssets[id];
  new GLTFLoader().load(asset.url, gltf => {
    if (disposed) { release(gltf.scene); return; }
    root.remove(placeholder); release(placeholder);
    const model = gltf.scene;
    model.scale.setScalar(asset.scale);
    model.rotation.set(...asset.rotation);
    model.position.set(...asset.position);
    const bounds = new THREE.Box3().setFromObject(model);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const fit = new THREE.Group();
    fit.add(model);
    model.position.sub(center);
    fit.scale.setScalar(2.12 / Math.max(size.x, size.y, size.z));
    root.add(fit);
    clips = gltf.animations;
    mixer = new THREE.AnimationMixer(model);
    host.classList.add('model-ready');
    play(requestedClip);
  }, undefined, () => {
    host.classList.add('model-failed');
    cancelAnimationFrame(frame);
  });
  function resize() {
    const width = Math.max(host.clientWidth, 1), height = Math.max(host.clientHeight, 1);
    camera.aspect = width / height; camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }
  function move(event: PointerEvent) {
    if (event.pointerType === 'touch') return;
    const rect = host.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width - .5, (event.clientY - rect.top) / rect.height - .5);
  }
  function reset() { pointer.set(0, 0); }
  function draw() {
    if (disposed || !visible || document.hidden) return;
    mixer?.update(Math.min(clock.getDelta(), .05));
    follow.lerp(pointer, .06);
    root.rotation.y = follow.x * .45;
    root.rotation.x = follow.y * .2;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(draw);
  }
  function resume() {
    cancelAnimationFrame(frame); clock.getDelta();
    if (visible && !document.hidden && !host.classList.contains('model-failed')) draw();
  }
  const intersection = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting; resume();
  });
  const observer = new ResizeObserver(resize);
  observer.observe(host); intersection.observe(host); resize();
  host.addEventListener('pointermove', move);
  host.addEventListener('pointerleave', reset);
  document.addEventListener('visibilitychange', resume);
  return {
    play,
    dispose() {
      disposed = true; cancelAnimationFrame(frame);
      intersection.disconnect(); observer.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', reset);
      document.removeEventListener('visibilitychange', resume);
      mixer?.stopAllAction(); release(root);
      renderer.dispose(); renderer.domElement.remove();
      host.classList.remove('model-ready', 'model-failed');
    }
  };
}
