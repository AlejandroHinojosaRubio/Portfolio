import * as T from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { marks, svgMark } from './logos';

const TAU = Math.PI * 2;
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const ease = (t) => t * t * (3 - 2 * t);
const loader = new SVGLoader();

function enamel(color, metalness = 0.26, roughness = 0.28) {
  return new T.MeshPhysicalMaterial({
    color,
    metalness,
    roughness,
    clearcoat: 0.48,
    clearcoatRoughness: 0.19,
  });
}

// Work in the outline's native units so counters, curved edges and the
// individual relief levels stay aligned. Normalise only the finished mark.
function sculpt(id) {
  const { depth, bevel, layers, view } = marks[id];
  const [, , w, h] = view.split(' ').map(Number);
  const sculpture = new T.Group();
  sculpture.userData.independent = ['harbiz', 'rbi', 'eisi'].includes(id);
  const { paths } = loader.parse(svgMark(id));
  paths.forEach((path, i) => {
    const { color, side, lift } = layers[i];
    const radius = lift ? Math.min(2, bevel) : bevel;
    const geometry = new T.ExtrudeGeometry(SVGLoader.createShapes(path), {
      depth: lift || depth,
      bevelSegments: 6,
      curveSegments: 18,
      bevelSize: radius * 0.64,
      bevelThickness: radius,
      steps: 1,
    });
    geometry.translate(-w / 2, -h / 2, lift ? depth / 2 : -depth / 2);
    // Keep the bevel the same colour as the face, shading the vertical wall separately.
    const positions = geometry.getAttribute('position');
    const ink = new T.Color(color),
      edge = new T.Color(side);
    const colors = new Float32Array(positions.count * 3);
    const top = lift ? depth / 2 + lift : depth / 2;
    for (let k = 0; k < positions.count; k++) {
      const wall = clamp((top + radius - positions.getZ(k)) / (radius * 1.65), 0, 1);
      const vertical = positions.getY(k) / h;
      ink
        .clone()
        .lerp(edge, wall)
        .multiplyScalar(1 - vertical * 0.25)
        .toArray(colors, k * 3);
    }
    geometry.setAttribute('color', new T.BufferAttribute(colors, 3));
    const material = enamel(0xffffff);
    material.vertexColors = true;
    const part = new T.Mesh(toCreasedNormals(geometry, 0.45), material);
    sculpture.add(part);
  });
  const scale = Math.min(4.33 / w, 2.85 / h);
  sculpture.scale.set(scale, -scale, scale);
  return sculpture;
}

function sparkle() {
  const shape = new T.Shape();
  shape.moveTo(0, 1);
  shape.bezierCurveTo(0.12, 0.32, 0.25, 0.16, 0.9, 0);
  shape.bezierCurveTo(0.25, -0.16, 0.12, -0.32, 0, -1);
  shape.bezierCurveTo(-0.12, -0.32, -0.25, -0.16, -0.9, 0);
  shape.bezierCurveTo(-0.25, 0.16, -0.12, 0.32, 0, 1);
  return new T.ExtrudeGeometry(shape, {
    depth: 0.18,
    bevelThickness: 0.09,
    bevelSize: 0.052,
    bevelSegments: 4,
  });
}

function ornaments() {
  const g = new T.Group();
  const gem = new T.SphereGeometry(1, 36, 24);
  const pieces = [
    [gem, -2.31, 1.61, -0.45, 0.162, enamel('#ffffff', 0.84, 0.17)],
    [sparkle(), 2.29, 1.86, 0.25, 0.235, enamel('#fff6cf', 0.54, 0.18)],
    [gem, 2.43, -0.64, 0.29, 0.114, enamel('#ffffff', 0.25, 0.26)],
    [new T.TorusGeometry(0.23, 0.081, 22, 54), -2.27, -1.47, 0.35, 1, enamel('#ffffff', 0.42, 0.24)],
    [gem, -1.84, 1.94, -0.48, 0.068, enamel('#ffffff', 0.25, 0.26)],
    [gem, 1.96, -1.82, 0.05, 0.065, enamel('#ffffff', 0.65, 0.21)],
  ];
  for (const [geometry, x, y, z, size, material] of pieces) {
    const mesh = new T.Mesh(geometry, material);
    mesh.userData = { x, y, z };
    mesh.scale.setScalar(size);
    g.add(mesh);
  }
  return g;
}

export function startStudio(canvas, initialId, reduce) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  const stage = new T.Scene();
  const camera = new T.PerspectiveCamera(27, 1, 0.1, 80);
  const pmrem = new T.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  stage.environment = pmrem.fromScene(room, 0.025).texture;
  stage.environmentIntensity = 0.83;
  room.dispose();
  pmrem.dispose();
  const light = (x, y, z, tint, power) => {
    const lamp = new T.DirectionalLight(tint, power);
    lamp.position.set(x, y, z);
    stage.add(lamp);
  };
  light(-4, 6, 5, 0xfff6ec, 1.35);
  light(3, 3, -4, 0xe3efff, 2.4);
  light(3, -4, 1, 0xeee7ff, 0.35);
  const collection = new Map();
  const props = ornaments();
  stage.add(props);
  const pointer = new T.Vector2(),
    tilt = new T.Vector2();
  const pick = (id) => {
    if (!collection.has(id)) collection.set(id, sculpt(id));
    return collection.get(id);
  };
  let current = pick(initialId),
    outgoing = null;
  let start = -Infinity,
    direction = 1,
    drag = 0,
    release = 0,
    visible = true;
  let raf = 0,
    previous = 0,
    lastTime = 0,
    progress = 1;
  stage.add(current);
  const from = new T.Color(),
    to = new T.Color();
  to.set(marks[initialId].layers[0].side);
  from.copy(to);
  function depthPulse(pos) {
    return Math.sin(Math.PI * pos);
  }
  function frame(now) {
    raf = 0;
    if (!visible || document.hidden) return;
    const t = reduce.matches ? 0 : now / 1000;
    const dt = clamp(now - previous, 0, 80);
    previous = now;
    progress = reduce.matches ? 1 : clamp((now - start) / 820, 0, 1);
    tilt.lerp(pointer, 1 - Math.exp(-dt / 130));
    const u = ease(progress);
    const radius = Math.max(
      5.1,
      camera.position.z * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect + 2.3,
    );
    const carrier = (pos) => Math.sin(pos * 1.52) * radius;
    const pose = (model, pos) => {
      const angle = pos * 1.52;
      // The letters roll through the gallery in sequence, then settle as one mark.
      if (model.userData.independent)
        model.children.forEach((part, i) => {
          const offset = i - (model.children.length - 1) / 2;
          part.position.z = offset * depthPulse(pos) * 14;
        });
      model.position.set(
        carrier(pos),
        0.04 + 0.073 * Math.sin(t * 1.35) - pos * pos * 0.25,
        4.1 * (Math.cos(angle) - 1),
      );
      model.rotation.set(
        0.145 + tilt.y * 0.16 + 0.043 * Math.sin(t * 0.84),
        -0.38 + angle + tilt.x * 0.29 + 0.105 * Math.sin(t * 0.78),
        0.115 + pos * 0.13 + 0.027 * Math.sin(t * 1.32),
        'YXZ',
      );
    };
    pose(current, direction * (1 - u) + drag);
    if (outgoing) {
      pose(outgoing, -direction * u + release * (1 - u) + drag);
      if (progress === 1) {
        stage.remove(outgoing);
        outgoing = null;
      }
    }
    const tone = from.clone().lerp(to, u).lerp(new T.Color('#ffffff'), 0.29);
    props.children.forEach((o, i) => {
      const { x, y, z } = o.userData;
      const flourish = Math.sin(Math.PI * u);
      const a = i * 1.83;
      const scale = 1 - 0.16 * flourish;
      o.position.set(
        x * scale + 0.073 * Math.cos(t * 1.13 + a) + 0.18 * tilt.x,
        y + 0.094 * Math.sin(t + a) + 0.23 * Math.sin(a) * flourish,
        z + flourish * 0.4,
      );
      o.rotation.set(
        0.44 + 0.25 * Math.sin(t * 0.82),
        0.79 + 0.16 * Math.cos(t * 0.95) + u * TAU * direction,
        -0.4 + 0.12 * Math.sin(t + a),
      );
      if (i >= 2 && i <= 4) o.material.color.copy(tone);
    });
    renderer.render(stage, camera);
    lastTime = now;
    if (!reduce.matches) request();
  }
  function request() {
    if (!raf && visible)
      raf = requestAnimationFrame((now) => {
        if (!outgoing && !reduce.matches && now - lastTime < 29 && tilt.distanceTo(pointer) < 0.005) {
          raf = 0;
          request();
          return;
        }
        frame(now);
      });
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio, 1.25), 1.9));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z =
      Math.max(5.95 / camera.aspect, 5.08) / (2 * Math.tan((camera.fov * Math.PI) / 360));
    camera.updateProjectionMatrix();
    request();
  }
  function select(id, sign = 1) {
    const target = pick(id);
    release = drag;
    drag = 0;
    if (current === target) {
      request();
      return;
    }
    if (outgoing) stage.remove(outgoing);
    outgoing = current;
    current = target;
    direction = sign;
    from.copy(to);
    to.set(marks[id].layers[0].side);
    stage.add(current);
    start = performance.now();
    request();
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    request();
  }).observe(canvas);
  document.addEventListener('visibilitychange', request);
  reduce.addEventListener('change', () => {
    pointer.set(0, 0);
    tilt.set(0, 0);
    request();
  });
  resize();
  frame(performance.now());
  return {
    select,
    move(x, y) {
      if (!reduce.matches) {
        pointer.set(x, y);
        request();
      }
    },
    pull(value) {
      drag = reduce.matches ? 0 : clamp(value, -0.18, 0.18);
      request();
    },
  };
}
