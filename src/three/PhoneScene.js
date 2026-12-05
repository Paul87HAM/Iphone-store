import * as THREE from 'three';
import { gsap } from '../lib/gsap.js';
import { BaseScene } from './BaseScene.js';

// iPhone 16 Pro proportions (mm / 50), so the model is ~3 units tall
const W = 1.43;
const H = 2.95;
const D = 0.165;
const R = 0.24; // corner radius

function roundedRect(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Flat rounded-rect geometry with UVs spanning 0..1 (for the screen texture). */
function roundedPlane(w, h, r) {
  const geo = new THREE.ShapeGeometry(roundedRect(w, h, r), 12);
  const p = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return geo;
}

/** Lock-screen wallpaper: soft graphite-to-champagne waves with the time. */
function wallpaper() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 1056;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, c.height);
  g.addColorStop(0, '#1b1d22');
  g.addColorStop(0.55, '#2c2a2a');
  g.addColorStop(1, '#5a4836');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, c.width, c.height);
  // soft flowing bands
  for (let i = 0; i < 7; i++) {
    const y0 = 520 + i * 70;
    const band = ctx.createLinearGradient(0, y0 - 120, 0, y0 + 160);
    band.addColorStop(0, 'rgba(214,186,150,0)');
    band.addColorStop(0.5, `rgba(214,186,150,${0.06 + i * 0.022})`);
    band.addColorStop(1, 'rgba(214,186,150,0)');
    ctx.fillStyle = band;
    ctx.beginPath();
    ctx.moveTo(0, y0);
    ctx.bezierCurveTo(170, y0 - 140 + i * 12, 340, y0 + 120, 512, y0 - 40 - i * 10);
    ctx.lineTo(512, y0 + 220);
    ctx.lineTo(0, y0 + 220);
    ctx.closePath();
    ctx.fill();
  }
  const glow = ctx.createRadialGradient(380, 260, 10, 380, 260, 360);
  glow.addColorStop(0, 'rgba(230,205,170,0.18)');
  glow.addColorStop(1, 'rgba(230,205,170,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, c.width, c.height);
  // clock
  ctx.fillStyle = 'rgba(245,240,232,0.92)';
  ctx.textAlign = 'center';
  ctx.font = '500 30px Manrope, Helvetica, Arial, sans-serif';
  ctx.fillText('Tuesday 14 October', 256, 210);
  ctx.font = '600 150px Manrope, Helvetica, Arial, sans-serif';
  ctx.fillText('9:41', 256, 360);
  ctx.font = '600 22px Manrope, Helvetica, Arial, sans-serif';
  ctx.fillStyle = 'rgba(245,240,232,0.6)';
  ctx.fillText('APEX MOBILE', 256, 980);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Faint brushed-glass texture for the matte back. */
function backTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) {
    const v = 110 + Math.random() * 40;
    ctx.fillStyle = `rgba(${v},${v},${v},0.25)`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 1, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * A procedural iPhone in desert titanium: extruded rounded body with a bevel, a glass front
 * with an emissive wallpaper and the Dynamic Island, side buttons, and a raised camera
 * plateau with three lenses, flash and LiDAR on the back. Tap flips it to show the back;
 * `pose.yaw` (scroll) also turns it, e.g. toward the cameras in the Camera chapter.
 */
export class PhoneScene extends BaseScene {
  build(aniso) {
    this.camera.position.set(0, 0.2, 10);
    this.camera.lookAt(0, 0, 0);
    // a neutral, slightly cool studio instead of the template's amber cafe
    this.hemi.color.set('#f2f0ec');
    this.hemi.groundColor.set('#1a1b1e');
    this.key.color.set('#fff4e6');
    this.rim.color.set('#dfe6f0');
    this.lamp.color.set('#ffd9a8');

    const titanium = new THREE.MeshPhysicalMaterial({ color: '#c2a68a', metalness: 0.9, roughness: 0.32, clearcoat: 0.3, clearcoatRoughness: 0.4 });
    const bevelDepth = 0.05;
    const bodyGeo = new THREE.ExtrudeGeometry(roundedRect(W - bevelDepth * 2, H - bevelDepth * 2, R - bevelDepth), {
      depth: D - bevelDepth * 2,
      bevelEnabled: true,
      bevelThickness: bevelDepth,
      bevelSize: bevelDepth,
      bevelSegments: 6,
      curveSegments: 24,
    });
    bodyGeo.translate(0, 0, -(D - bevelDepth * 2) / 2);
    const body = new THREE.Mesh(bodyGeo, titanium);

    // front: black glass border + the lit screen + Dynamic Island
    const frontZ = D / 2 + 0.002;
    const glass = new THREE.Mesh(
      roundedPlane(W - 0.03, H - 0.03, R - 0.015),
      new THREE.MeshPhysicalMaterial({ color: '#050506', roughness: 0.05, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03 })
    );
    glass.position.z = frontZ;
    const wall = wallpaper();
    wall.anisotropy = aniso;
    this.screenMat = new THREE.MeshPhysicalMaterial({
      map: wall,
      emissiveMap: wall,
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 0.85,
      roughness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
    });
    const screen = new THREE.Mesh(roundedPlane(W - 0.12, H - 0.12, R - 0.06), this.screenMat);
    screen.position.z = frontZ + 0.001;
    const island = new THREE.Mesh(roundedPlane(0.4, 0.115, 0.0575), new THREE.MeshBasicMaterial({ color: '#000000' }));
    island.position.set(0, H / 2 - 0.2, frontZ + 0.002);

    // back: matte glass in the body colour
    const backGlass = new THREE.Mesh(
      roundedPlane(W - 0.03, H - 0.03, R - 0.015),
      new THREE.MeshPhysicalMaterial({ color: '#b39c84', roughness: 0.55, roughnessMap: backTexture(), metalness: 0.1, clearcoat: 0.4, clearcoatRoughness: 0.6 })
    );
    backGlass.rotation.y = Math.PI;
    backGlass.position.z = -frontZ;

    // camera plateau with three lenses, flash and LiDAR
    const cam = new THREE.Group();
    const plateauGeo = new THREE.ExtrudeGeometry(roundedRect(0.66, 0.66, 0.16), { depth: 0.03, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 16 });
    const plateau = new THREE.Mesh(plateauGeo, new THREE.MeshPhysicalMaterial({ color: '#b8a089', roughness: 0.18, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 }));
    plateau.rotation.y = Math.PI;
    cam.add(plateau);
    const ringMat = new THREE.MeshPhysicalMaterial({ color: '#c9ae92', metalness: 1, roughness: 0.22 });
    const lensMat = new THREE.MeshPhysicalMaterial({ color: '#07080c', roughness: 0.02, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0, iridescence: 0.6, iridescenceIOR: 1.6 });
    const innerMat = new THREE.MeshBasicMaterial({ color: '#1a2233' });
    [
      [-0.15, 0.15],
      [-0.15, -0.15],
      [0.15, 0],
    ].forEach(([x, y]) => {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.125, 0.07, 40), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(x, y, -0.06);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.098, 40), lensMat);
      lens.rotation.y = Math.PI;
      lens.position.set(x, y, -0.0955);
      const inner = new THREE.Mesh(new THREE.CircleGeometry(0.04, 24), innerMat);
      inner.rotation.y = Math.PI;
      inner.position.set(x - 0.015, y + 0.015, -0.0965);
      cam.add(ring, lens, inner);
    });
    const flash = new THREE.Mesh(new THREE.CircleGeometry(0.045, 24), new THREE.MeshStandardMaterial({ color: '#f3ecd8', emissive: '#3a3324', roughness: 0.4 }));
    flash.rotation.y = Math.PI;
    flash.position.set(0.17, 0.2, -0.046);
    const lidar = new THREE.Mesh(new THREE.CircleGeometry(0.035, 24), new THREE.MeshPhysicalMaterial({ color: '#111', roughness: 0.1, clearcoat: 1 }));
    lidar.rotation.y = Math.PI;
    lidar.position.set(0.17, -0.2, -0.046);
    cam.add(flash, lidar);
    // plateau sits top-left when looking at the back (= top-right in model space, since the back faces -z)
    cam.position.set(W / 2 - 0.42, H / 2 - 0.42, -frontZ);

    // side buttons: action + volume on the left, side button + Camera Control on the right
    const btnMat = titanium;
    const button = (len, x, y) => {
      const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, len, 4, 10), btnMat);
      b.position.set(x, y, 0);
      return b;
    };
    const left = -W / 2 - 0.006;
    const right = W / 2 + 0.006;
    const buttons = [button(0.1, left, 0.95), button(0.2, left, 0.66), button(0.2, left, 0.36), button(0.3, right, 0.66)];
    const camCtl = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.2, 0.07), new THREE.MeshPhysicalMaterial({ color: '#2a2724', roughness: 0.15, clearcoat: 1 }));
    camCtl.position.set(right, -0.35, 0);
    // USB-C port
    const port = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.11, 4, 10), new THREE.MeshBasicMaterial({ color: '#0a0a0a' }));
    port.rotation.z = Math.PI / 2;
    port.position.set(0, -H / 2 - 0.001, 0);

    const phone = new THREE.Group();
    phone.add(body, glass, screen, island, backGlass, cam, ...buttons, camCtl, port);
    phone.scale.setScalar(1.05);
    this.phone = phone;
    this.model.add(phone);

    this.shadow.scale.set(2.6, 0.45, 1);
    this.shadow.position.set(0, -1.75, -0.3);
    this.flip = 0; // 0 = front, π = back (added to the base yaw)
    this.wobble = 0;
  }

  onTap() {
    // flip to show the back, or back to the screen
    const to = this.flip > Math.PI / 2 ? 0 : Math.PI;
    gsap.to(this, { flip: to, duration: this.reduced ? 0.01 : 1.2, ease: 'power3.inOut', overwrite: 'auto' });
  }

  frame(dt, t) {
    this.phone.rotation.y = this.flip;
    // a gentle lean like a product shot
    this.phone.rotation.z = this.reduced ? 0 : -0.06 + Math.sin(t * 0.6) * 0.012;
    // screen dims slightly when facing away (saves the bloom on the back view)
    const facing = Math.cos(this.model.rotation.y + this.flip);
    this.screenMat.emissiveIntensity = 0.45 + Math.max(0, facing) * 0.5;
    this.shadow.material.opacity = 0.45 + 0.1 * Math.abs(facing);
  }
}
