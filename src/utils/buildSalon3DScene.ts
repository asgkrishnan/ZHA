import * as THREE from 'three';

export interface Salon3DSceneHandle {
  scene: THREE.Scene;
  dispose: () => void;
}

function createMarbleTileTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#DFD8CA';
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle marble veining across tiles
  for (let i = 0; i < 48; i++) {
    ctx.strokeStyle =
      i % 2 === 0 ? 'rgba(176, 165, 144, 0.24)' : 'rgba(246, 243, 236, 0.34)';
    ctx.lineWidth = 1 + (i % 3);
    ctx.beginPath();
    let x = Math.random() * 1024;
    let y = Math.random() * 1024;
    ctx.moveTo(x, y);
    for (let s = 0; s < 5; s++) {
      x += (Math.random() - 0.5) * 260;
      y += (Math.random() - 0.5) * 260;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Glossy tile grid lines
  ctx.strokeStyle = '#C5BCA8';
  ctx.lineWidth = 3;
  const step = 256;
  for (let g = 0; g <= 1024; g += step) {
    ctx.beginPath();
    ctx.moveTo(g, 0);
    ctx.lineTo(g, 1024);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, g);
    ctx.lineTo(1024, g);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createVeinedMarbleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F6F3EC';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 36; i++) {
    ctx.strokeStyle =
      i % 3 === 0 ? 'rgba(145, 140, 132, 0.26)' : 'rgba(204, 186, 138, 0.22)';
    ctx.lineWidth = 1 + (i % 2.5);
    ctx.beginPath();
    let x = Math.random() * 512;
    let y = Math.random() * 512;
    ctx.moveTo(x, y);
    for (let s = 0; s < 4; s++) {
      x += (Math.random() - 0.35) * 160;
      y += (Math.random() - 0.35) * 160;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWallBrandPlaqueTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 180;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#07241B';
  ctx.fillRect(0, 0, 640, 180);

  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 620, 160);

  ctx.fillStyle = '#E8CC75';
  ctx.font = '600 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ZHA AESTHETIC SALON', 320, 78);

  ctx.fillStyle = '#F6F3EC';
  ctx.font = '600 18px sans-serif';
  ctx.fillText('UNISEX  ·  MOHANUR', 320, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

/**
 * Procedurally builds the Zha Aesthetic Salon 3D interior modeled after ZHA1-ZHA4.webp.
 */
export function buildSalon3DScene(): Salon3DSceneHandle {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#051b14');
  scene.fog = new THREE.Fog('#051b14', 16, 32);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  const floorTex = trackTex(createMarbleTileTexture());
  const marbleTex = trackTex(createVeinedMarbleTexture());
  const brandPlaqueTex = trackTex(createWallBrandPlaqueTexture());

  // Materials
  const matFloor = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: floorTex,
      roughness: 0.08,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.25,
    })
  );
  const matEmeraldWall = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#0D3B2E',
      roughness: 0.72,
      metalness: 0.05,
    })
  );
  const matDeepEmerald = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#07241B',
      roughness: 0.68,
      metalness: 0.06,
    })
  );
  const matStoneWall = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#25292B',
      roughness: 0.82,
      metalness: 0.08,
    })
  );
  const matMarble = trackMat(
    new THREE.MeshStandardMaterial({
      map: marbleTex,
      roughness: 0.24,
      metalness: 0.05,
    })
  );
  const matGold = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#D4AF37',
      roughness: 0.24,
      metalness: 0.9,
    })
  );
  const matChrome = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#D8DDE2',
      roughness: 0.18,
      metalness: 0.92,
    })
  );
  const matChairLeather = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#104939',
      roughness: 0.42,
      metalness: 0.1,
    })
  );
  const matMirrorGlass = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#DCE8E5',
      roughness: 0.04,
      metalness: 0.96,
    })
  );
  const matHexLed = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      emissive: new THREE.Color('#FFFFFF'),
      emissiveIntensity: 1.5,
      roughness: 0.15,
    })
  );
  const matCurtainCream = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#EAE2CF',
      roughness: 0.85,
      metalness: 0.02,
      side: THREE.DoubleSide,
    })
  );
  const matCurtainEmerald = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#134738',
      roughness: 0.85,
      metalness: 0.02,
      side: THREE.DoubleSide,
    })
  );
  const matSuvPaint = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#141619',
      roughness: 0.22,
      metalness: 0.35,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    })
  );
  const matTire = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#0D0E10',
      roughness: 0.85,
      metalness: 0.1,
    })
  );
  const matHeadlight = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#FFFBE6',
      emissive: new THREE.Color('#FFF2B2'),
      emissiveIntensity: 1.3,
    })
  );
  const matPlatform = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#2A2E2E',
      roughness: 0.65,
      metalness: 0.08,
    })
  );
  const matSpaTeal = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#175A4C',
      roughness: 0.46,
      metalness: 0.08,
    })
  );
  const matCeramicBlack = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#131616',
      roughness: 0.14,
      metalness: 0.2,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
    })
  );
  const matWhiteClinic = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#F5F6F7',
      roughness: 0.22,
      metalness: 0.08,
      clearcoat: 0.5,
    })
  );
  const matScreenCyan = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#7CEEF2',
      emissive: new THREE.Color('#27B5C2'),
      emissiveIntensity: 0.95,
      roughness: 0.2,
    })
  );
  const matSofaBrown = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#4B3626',
      roughness: 0.78,
      metalness: 0.04,
    })
  );
  const matBrandPlaque = trackMat(
    new THREE.MeshStandardMaterial({
      map: brandPlaqueTex,
      roughness: 0.32,
      metalness: 0.25,
    })
  );
  const matShelfWood = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#C9B382',
      roughness: 0.45,
      metalness: 0.25,
    })
  );
  const matWindowTint = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#091216',
      roughness: 0.08,
      metalness: 0.65,
      clearcoat: 0.9,
    })
  );
  const matSpaWater = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: '#48B5B8',
      roughness: 0.06,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.9,
    })
  );

  // Lighting with Soft Key Shadows + Ceiling Hex Lights
  const ambientLight = new THREE.AmbientLight('#F6F3EC', 0.48);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight('#FFFFFF', '#0D3B2E', 0.42);
  hemiLight.position.set(0, 6, 0);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight('#FFF6E5', 1.25);
  keyLight.position.set(4.5, 8.5, 6.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 26;
  keyLight.shadow.camera.left = -9;
  keyLight.shadow.camera.right = 9;
  keyLight.shadow.camera.top = 7;
  keyLight.shadow.camera.bottom = -7;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const leftHexLight = new THREE.PointLight('#FFF9EE', 0.85, 13);
  leftHexLight.position.set(-3.4, 3.2, -1.6);
  scene.add(leftHexLight);

  const rightHexLight = new THREE.PointLight('#FFF9EE', 0.9, 13);
  rightHexLight.position.set(3.2, 3.2, -1.6);
  scene.add(rightHexLight);

  const spaLight = new THREE.PointLight('#F6F3EC', 0.75, 10);
  spaLight.position.set(5.0, 3.1, 1.7);
  scene.add(spaLight);

  const enableShadows = (obj: THREE.Object3D) => {
    obj.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  };

  // 1. Room Shell
  const floor = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(15.2, 11.4)), matFloor);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const backWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(15.2, 3.6, 0.2)), matEmeraldWall);
  backWall.position.set(0, 1.8, -5.5);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const leftWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 3.6, 11.4)), matEmeraldWall);
  leftWall.position.set(-7.5, 1.8, 0);
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  const rightWall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.2, 3.6, 11.4)), matEmeraldWall);
  rightWall.position.set(7.5, 1.8, 0);
  rightWall.receiveShadow = true;
  scene.add(rightWall);

  const ceiling = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(15.2, 11.4)), matDeepEmerald);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 3.6;
  scene.add(ceiling);

  // Marble Wainscoting Ledge & Base Trim
  const backLedge = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(15.0, 0.42, 0.42)), matMarble);
  backLedge.position.set(0, 0.21, -5.22);
  backLedge.receiveShadow = true;
  scene.add(backLedge);

  const rightBaseTrim = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.22, 11.0)), matMarble);
  rightBaseTrim.position.set(7.35, 0.11, 0);
  scene.add(rightBaseTrim);

  // Dark Stone Accent Panel on Left Wall (Aesthetic Zone)
  const stoneAccent = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 3.3, 4.4)), matStoneWall);
  stoneAccent.position.set(-7.36, 1.65, 0.7);
  stoneAccent.receiveShadow = true;
  scene.add(stoneAccent);

  // Wall Brand Plaque ("ZHA AESTHETIC SALON") mounted high & clear of curtain rod
  const brandPlaque = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.3, 0.64, 0.05)), matBrandPlaque);
  brandPlaque.position.set(-0.35, 3.05, -5.38);
  scene.add(brandPlaque);

  // Wall TV & AC Unit (matching ZHA2 & ZHA4)
  const tvFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.06, 0.72, 1.24)), matSuvPaint);
  tvFrame.position.set(-7.34, 2.45, 3.6);
  scene.add(tvFrame);

  const tvScreen = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.07, 0.62, 1.14)), matScreenCyan);
  tvScreen.position.set(-7.33, 2.45, 3.6);
  scene.add(tvScreen);

  const acUnit = new THREE.Mesh(
    trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(1.15, 0.3, 0.08), {
        depth: 0.22,
        bevelEnabled: true,
        bevelSize: 0.02,
        bevelThickness: 0.02,
        bevelSegments: 2,
      })
    ),
    matWhiteClinic
  );
  acUnit.rotation.y = Math.PI / 2;
  acUnit.position.set(-7.35, 2.95, 3.6);
  scene.add(acUnit);

  // Central Pleated Sheer Curtain Partition Divider (starts forward of wall sign)
  const curtainGroup = new THREE.Group();
  const curtainTrack = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.06, 3.35)), matGold);
  curtainTrack.position.set(-0.35, 3.5, -2.95);
  curtainGroup.add(curtainTrack);

  for (let i = 0; i < 8; i++) {
    const fold = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.085, 0.085, 3.42, 10)),
      i % 2 === 0 ? matCurtainCream : matCurtainEmerald
    );
    fold.position.set(-0.35 + (i % 2 === 0 ? 0.025 : -0.025), 1.72, -4.5 + i * 0.44);
    fold.castShadow = true;
    curtainGroup.add(fold);
  }
  scene.add(curtainGroup);

  // 2. Hexagonal LED Ceiling Clusters
  const buildHexagon = (cx: number, cy: number, cz: number, radius: number) => {
    const hexGroup = new THREE.Group();
    const barGeo = trackGeo(new THREE.BoxGeometry(radius, 0.04, 0.05));
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      const nextAngle = ((i + 1) * Math.PI) / 3;
      const x1 = Math.cos(angle) * radius;
      const z1 = Math.sin(angle) * radius;
      const x2 = Math.cos(nextAngle) * radius;
      const z2 = Math.sin(nextAngle) * radius;
      const bar = new THREE.Mesh(barGeo, matHexLed);
      bar.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2);
      bar.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
      hexGroup.add(bar);
    }
    hexGroup.position.set(cx, cy, cz);
    scene.add(hexGroup);
  };

  const hexOffsets: [number, number][] = [
    [-3.9, -2.3],
    [-2.6, -1.55],
    [-3.9, -0.8],
    [2.5, -2.3],
    [3.8, -1.55],
    [2.5, -0.8],
  ];
  hexOffsets.forEach(([hx, hz]) => buildHexagon(hx, 3.52, hz, 0.84));

  // 3. Back Wall: 6 Arched Marble-Framed Mirrors (3 Left + Curtain + 3 Right)
  const mirrorXs = [-5.4, -3.7, -2.0, 1.2, 2.9, 4.6];

  const createArchedMirror = (x: number) => {
    const mirrorGroup = new THREE.Group();
    const frameW = 1.02;
    const rectH = 1.42;
    const archR = frameW / 2;

    const rectFrame = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(frameW, rectH, 0.08)),
      matMarble
    );
    rectFrame.position.set(0, 0.42 + rectH / 2, 0);
    mirrorGroup.add(rectFrame);

    const archFrame = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(archR, archR, 0.08, 28, 1, false, 0, Math.PI)),
      matMarble
    );
    archFrame.rotation.z = Math.PI / 2;
    archFrame.rotation.y = Math.PI / 2;
    archFrame.position.set(0, 0.42 + rectH, 0);
    mirrorGroup.add(archFrame);

    const glassW = frameW - 0.16;
    const glassH = rectH - 0.06;
    const rectGlass = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(glassW, glassH, 0.09)),
      matMirrorGlass
    );
    rectGlass.position.set(0, 0.45 + glassH / 2, 0.01);
    mirrorGroup.add(rectGlass);

    const archGlass = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(glassW / 2, glassW / 2, 0.09, 28, 1, false, 0, Math.PI)),
      matMirrorGlass
    );
    archGlass.rotation.z = Math.PI / 2;
    archGlass.rotation.y = Math.PI / 2;
    archGlass.position.set(0, 0.45 + glassH, 0.01);
    mirrorGroup.add(archGlass);

    mirrorGroup.position.set(x, 0, -5.34);
    enableShadows(mirrorGroup);
    scene.add(mirrorGroup);
  };

  // Smooth Beveled & Curved Styling Chairs (LatheGeometry + ExtrudeGeometry + TubeGeometry)
  const trumpetPoints = [
    new THREE.Vector2(0.01, 0.0),
    new THREE.Vector2(0.34, 0.0),
    new THREE.Vector2(0.32, 0.03),
    new THREE.Vector2(0.14, 0.07),
    new THREE.Vector2(0.065, 0.15),
    new THREE.Vector2(0.055, 0.46),
  ];
  const trumpetGeo = trackGeo(new THREE.LatheGeometry(trumpetPoints, 28));

  const seatGeo = trackGeo(
    new THREE.ExtrudeGeometry(createRoundedRectShape(0.54, 0.5, 0.1), {
      depth: 0.08,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.025,
      bevelThickness: 0.025,
    })
  );
  seatGeo.rotateX(Math.PI / 2);

  const backGeo = trackGeo(
    new THREE.ExtrudeGeometry(createRoundedRectShape(0.52, 0.5, 0.12), {
      depth: 0.07,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.025,
      bevelThickness: 0.025,
    })
  );

  const armCurveL = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.3, 0.54, -0.18),
    new THREE.Vector3(-0.31, 0.72, -0.18),
    new THREE.Vector3(-0.31, 0.72, 0.18),
    new THREE.Vector3(-0.29, 0.54, 0.2),
  ]);
  const armCurveR = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.3, 0.54, -0.18),
    new THREE.Vector3(0.31, 0.72, -0.18),
    new THREE.Vector3(0.31, 0.72, 0.18),
    new THREE.Vector3(0.29, 0.54, 0.2),
  ]);
  const armGeoL = trackGeo(new THREE.TubeGeometry(armCurveL, 20, 0.024, 10, false));
  const armGeoR = trackGeo(new THREE.TubeGeometry(armCurveR, 20, 0.024, 10, false));

  const footrestCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.22, 0.44, -0.25),
    new THREE.Vector3(-0.22, 0.16, -0.36),
    new THREE.Vector3(0.22, 0.16, -0.36),
    new THREE.Vector3(0.22, 0.44, -0.25),
  ]);
  const footrestGeo = trackGeo(new THREE.TubeGeometry(footrestCurve, 18, 0.016, 8, false));

  const createStylingChair = (x: number, z: number) => {
    const chair = new THREE.Group();

    const base = new THREE.Mesh(trumpetGeo, matGold);
    chair.add(base);

    const seat = new THREE.Mesh(seatGeo, matChairLeather);
    seat.position.y = 0.54;
    chair.add(seat);

    const backrest = new THREE.Mesh(backGeo, matChairLeather);
    backrest.position.set(0, 0.84, 0.22);
    backrest.rotation.x = -0.08;
    chair.add(backrest);

    const backGoldTrim = new THREE.Mesh(backGeo, matGold);
    backGoldTrim.scale.set(1.04, 1.04, 0.55);
    backGoldTrim.position.set(0, 0.84, 0.255);
    backGoldTrim.rotation.x = -0.08;
    chair.add(backGoldTrim);

    chair.add(new THREE.Mesh(armGeoL, matGold));
    chair.add(new THREE.Mesh(armGeoR, matGold));
    chair.add(new THREE.Mesh(footrestGeo, matGold));

    chair.position.set(x, 0, z);
    enableShadows(chair);
    scene.add(chair);
  };

  mirrorXs.forEach((mx) => createArchedMirror(mx));

  // Left 3 chairs (mirrors 1-3) + Right 2 chairs (mirrors 5-6)
  [-5.4, -3.7, -2.0, 2.9, 4.6].forEach((cx) => createStylingChair(cx, -3.45));

  // 4. Zone 2: Kids' Black SUV Car Chair in front of Mirror 4 (x = 1.2)
  const suvGroup = new THREE.Group();
  suvGroup.add(new THREE.Mesh(trumpetGeo, matGold));

  // Sleek curved SUV side profile extruded & beveled
  const suvProfile = new THREE.Shape();
  suvProfile.moveTo(-0.54, 0);
  suvProfile.lineTo(0.54, 0);
  suvProfile.quadraticCurveTo(0.57, 0.14, 0.52, 0.25);
  suvProfile.lineTo(0.32, 0.27);
  suvProfile.quadraticCurveTo(0.22, 0.44, 0.12, 0.45);
  suvProfile.lineTo(-0.24, 0.45);
  suvProfile.quadraticCurveTo(-0.42, 0.42, -0.5, 0.32);
  suvProfile.quadraticCurveTo(-0.56, 0.16, -0.54, 0);

  const suvBodyGeo = trackGeo(
    new THREE.ExtrudeGeometry(suvProfile, {
      depth: 0.58,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: 0.04,
      bevelThickness: 0.04,
    })
  );
  suvBodyGeo.center();
  suvBodyGeo.rotateY(Math.PI / 2);

  const suvBody = new THREE.Mesh(suvBodyGeo, matSuvPaint);
  suvBody.position.set(0, 0.72, 0);
  suvGroup.add(suvBody);

  // Recessed dark-tinted windshield & side windows
  const windshield = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.5, 0.18, 0.04)),
    matWindowTint
  );
  windshield.position.set(0, 0.87, -0.25);
  windshield.rotation.x = 0.55;
  suvGroup.add(windshield);

  [-0.31, 0.31].forEach((sx) => {
    const sideWin = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.03, 0.13, 0.38)),
      matWindowTint
    );
    sideWin.position.set(sx, 0.88, 0.02);
    suvGroup.add(sideWin);
  });

  // Contoured emerald/black seat inside SUV
  const suvSeat = new THREE.Mesh(
    trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(0.42, 0.3, 0.07), {
        depth: 0.08,
        bevelEnabled: true,
        bevelSize: 0.02,
        bevelThickness: 0.02,
      })
    ),
    matChairLeather
  );
  suvSeat.position.set(0, 0.9, 0.16);
  suvGroup.add(suvSeat);

  // Front grille accent & glowing round LED headlights
  const grille = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.28, 0.1, 0.04)),
    matChrome
  );
  grille.position.set(0, 0.65, -0.58);
  suvGroup.add(grille);

  const hlGeo = trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 16));
  [-0.2, 0.2].forEach((hx) => {
    const hl = new THREE.Mesh(hlGeo, matHeadlight);
    hl.rotation.x = Math.PI / 2;
    hl.position.set(hx, 0.67, -0.58);
    suvGroup.add(hl);
  });

  // Rear spare tire on back door
  const spareTire = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.13, 0.13, 0.07, 18)),
    matTire
  );
  spareTire.rotation.x = Math.PI / 2;
  spareTire.position.set(0, 0.72, 0.58);
  suvGroup.add(spareTire);

  const spareRim = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.07, 0.07, 0.08, 14)),
    matChrome
  );
  spareRim.rotation.x = Math.PI / 2;
  spareRim.position.set(0, 0.72, 0.58);
  suvGroup.add(spareRim);

  // 4 Wheels with Chrome Rims
  const tireGeo = trackGeo(new THREE.CylinderGeometry(0.14, 0.14, 0.09, 20));
  const rimGeo = trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.098, 16));
  [
    [-0.33, 0.52, -0.34],
    [0.33, 0.52, -0.34],
    [-0.33, 0.52, 0.34],
    [0.33, 0.52, 0.34],
  ].forEach(([wx, wy, wz]) => {
    const wheel = new THREE.Mesh(tireGeo, matTire);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(wx, wy, wz);
    suvGroup.add(wheel);

    const rim = new THREE.Mesh(rimGeo, matChrome);
    rim.rotation.z = Math.PI / 2;
    rim.position.set(wx, wy, wz);
    suvGroup.add(rim);
  });

  suvGroup.position.set(1.2, 0, -3.35);
  enableShadows(suvGroup);
  scene.add(suvGroup);

  // 5. Zone 3: Right Side Elevated Spa Platform (3 Recliners, Basins, Foot-Spa, Hex Shelves + Bottles)
  const spaGroup = new THREE.Group();
  const platform = new THREE.Mesh(
    trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(3.9, 4.4, 0.12), {
        depth: 0.22,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.02,
        bevelThickness: 0.02,
      })
    ),
    matPlatform
  );
  platform.rotation.x = Math.PI / 2;
  platform.position.set(5.3, 0.24, 1.7);
  spaGroup.add(platform);

  const reclinerSeatGeo = trackGeo(
    new THREE.ExtrudeGeometry(createRoundedRectShape(0.84, 0.76, 0.12), {
      depth: 0.32,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    })
  );
  reclinerSeatGeo.rotateX(Math.PI / 2);

  const reclinerBackGeo = trackGeo(
    new THREE.ExtrudeGeometry(createRoundedRectShape(0.76, 0.66, 0.14), {
      depth: 0.18,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    })
  );

  // LatheGeometry ceramic hair-wash bowl
  const bowlPoints = [
    new THREE.Vector2(0.01, 0.0),
    new THREE.Vector2(0.14, 0.0),
    new THREE.Vector2(0.28, 0.12),
    new THREE.Vector2(0.32, 0.26),
    new THREE.Vector2(0.28, 0.26),
    new THREE.Vector2(0.14, 0.07),
    new THREE.Vector2(0.01, 0.06),
  ];
  const bowlGeo = trackGeo(new THREE.LatheGeometry(bowlPoints, 24));

  // 3 Spa Recliners facing outward (-X)
  [-1.28, 0, 1.28].forEach((oz, idx) => {
    const recliner = new THREE.Group();
    const base = new THREE.Mesh(reclinerSeatGeo, matSpaTeal);
    base.position.y = 0.34;
    recliner.add(base);

    const back = new THREE.Mesh(reclinerBackGeo, matSpaTeal);
    back.position.set(0, 0.68, -0.3);
    back.rotation.x = -0.24;
    recliner.add(back);

    recliner.rotation.y = -Math.PI / 2;
    recliner.position.set(5.45, 0.24, 1.7 + oz);
    spaGroup.add(recliner);

    if (idx !== 1) {
      const ped = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.11, 0.15, 0.66, 16)),
        matCeramicBlack
      );
      ped.position.set(6.28, 0.57, 1.7 + oz);
      spaGroup.add(ped);

      const bowl = new THREE.Mesh(bowlGeo, matCeramicBlack);
      bowl.position.set(6.16, 0.88, 1.7 + oz);
      spaGroup.add(bowl);
    }
  });

  // Open Recessed White Foot-Spa Tub in front of center recliner
  const tubGroup = new THREE.Group();
  const tubOuterShape = createRoundedRectShape(0.62, 0.66, 0.16);
  const tubInnerHole = createRoundedRectShape(0.46, 0.48, 0.11);
  tubOuterShape.holes.push(tubInnerHole);

  const tubRim = new THREE.Mesh(
    trackGeo(
      new THREE.ExtrudeGeometry(tubOuterShape, {
        depth: 0.26,
        bevelEnabled: true,
        bevelSegments: 3,
        bevelSize: 0.025,
        bevelThickness: 0.025,
      })
    ),
    matWhiteClinic
  );
  tubRim.rotation.x = Math.PI / 2;
  tubRim.position.y = 0.28;
  tubGroup.add(tubRim);

  const tubBase = new THREE.Mesh(
    trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(0.58, 0.62, 0.14), {
        depth: 0.08,
        bevelEnabled: true,
        bevelSize: 0.015,
        bevelThickness: 0.015,
      })
    ),
    matWhiteClinic
  );
  tubBase.rotation.x = Math.PI / 2;
  tubBase.position.y = 0.08;
  tubGroup.add(tubBase);

  const waterPlane = new THREE.Mesh(
    trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(0.45, 0.47, 0.1), {
        depth: 0.02,
      })
    ),
    matSpaWater
  );
  waterPlane.rotation.x = Math.PI / 2;
  waterPlane.position.y = 0.2;
  tubGroup.add(waterPlane);

  const faucetCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.24, 0.28, 0),
    new THREE.Vector3(-0.24, 0.42, 0),
    new THREE.Vector3(-0.14, 0.42, 0),
    new THREE.Vector3(-0.12, 0.35, 0),
  ]);
  tubGroup.add(
    new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(faucetCurve, 14, 0.015, 8, false)),
      matChrome
    )
  );

  const footrestPad = new THREE.Mesh(
    trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(0.14, 0.34, 0.05), {
        depth: 0.06,
        bevelEnabled: true,
        bevelSize: 0.015,
        bevelThickness: 0.015,
      })
    ),
    matSpaTeal
  );
  footrestPad.rotation.x = Math.PI / 2;
  footrestPad.position.set(0.24, 0.34, 0);
  tubGroup.add(footrestPad);

  tubGroup.position.set(4.52, 0.24, 1.7);
  spaGroup.add(tubGroup);

  // Open Hollow-Cubby Hexagonal Wall Shelves + Stylized Bottles on Right Wall
  const hexOuter = new THREE.Shape();
  const hexInner = new THREE.Path();
  const rOut = 0.26;
  const rIn = 0.215;
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const ox = Math.cos(a) * rOut;
    const oy = Math.sin(a) * rOut;
    const ix = Math.cos(a) * rIn;
    const iy = Math.sin(a) * rIn;
    if (i === 0) {
      hexOuter.moveTo(ox, oy);
      hexInner.moveTo(ix, iy);
    } else {
      hexOuter.lineTo(ox, oy);
      hexInner.lineTo(ix, iy);
    }
  }
  hexOuter.closePath();
  hexInner.closePath();
  hexOuter.holes.push(hexInner);

  const hexFrameGeo = trackGeo(
    new THREE.ExtrudeGeometry(hexOuter, {
      depth: 0.2,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.012,
      bevelThickness: 0.012,
    })
  );

  const bottleColors = ['#D97724', '#1B6B52', '#F6F3EC', '#D4AF37'];
  const bottleGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.036, 0.16, 14));
  const capGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.02, 0.04, 12));

  for (let i = 0; i < 4; i++) {
    const hz = 0.6 + i * 0.48;
    const hy = 1.55 + (i % 2) * 0.38;
    const hexFrame = new THREE.Mesh(hexFrameGeo, matShelfWood);
    hexFrame.rotation.y = -Math.PI / 2;
    hexFrame.position.set(7.38, hy, hz);
    spaGroup.add(hexFrame);

    // Two bottles standing inside the bottom flat ledge of each open cubby
    [0, 1].forEach((bIdx) => {
      const bMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: bottleColors[(i + bIdx) % bottleColors.length],
          roughness: 0.26,
          metalness: 0.18,
        })
      );
      const bottle = new THREE.Mesh(bottleGeo, bMat);
      bottle.position.set(7.28, hy - 0.1, hz + (bIdx === 0 ? -0.055 : 0.055));
      spaGroup.add(bottle);

      const cap = new THREE.Mesh(capGeo, bIdx === 0 ? matGold : matChrome);
      cap.position.set(7.28, hy, hz + (bIdx === 0 ? -0.055 : 0.055));
      spaGroup.add(cap);
    });
  }

  enableShadows(spaGroup);
  scene.add(spaGroup);

  // 6. Zone 4: Aesthetic Skin Equipment Towers + Plush Beveled Espresso Sofas
  const aestheticGroup = new THREE.Group();
  const towerGeo = trackGeo(
    new THREE.ExtrudeGeometry(createRoundedRectShape(0.42, 0.42, 0.09), {
      depth: 1.24,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    })
  );
  towerGeo.rotateX(Math.PI / 2);

  [-0.35, 0.7, 1.75].forEach((tz) => {
    const tower = new THREE.Group();
    const body = new THREE.Mesh(towerGeo, matWhiteClinic);
    body.position.y = 1.28;
    tower.add(body);

    const screen = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.04, 0.22, 0.3)),
      matScreenCyan
    );
    screen.position.set(0.14, 1.38, 0);
    screen.rotation.z = -0.35;
    tower.add(screen);

    const hoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.2, 1.15, 0.14),
      new THREE.Vector3(0.32, 0.8, 0.22),
      new THREE.Vector3(0.22, 0.65, 0.18),
    ]);
    const hose = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(hoseCurve, 12, 0.018, 8, false)),
      matChrome
    );
    tower.add(hose);

    tower.position.set(-6.35, 0, tz);
    aestheticGroup.add(tower);
  });

  // Plump Beveled Espresso-Brown Waiting Sofas
  const createSofa = (x: number, z: number, rotY: number, width: number) => {
    const sofa = new THREE.Group();
    const baseGeo = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(width, 0.82, 0.14), {
        depth: 0.38,
        bevelEnabled: true,
        bevelSegments: 3,
        bevelSize: 0.04,
        bevelThickness: 0.04,
      })
    );
    baseGeo.rotateX(Math.PI / 2);
    const base = new THREE.Mesh(baseGeo, matSofaBrown);
    base.position.y = 0.42;
    sofa.add(base);

    const backGeoSofa = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(width, 0.56, 0.14), {
        depth: 0.2,
        bevelEnabled: true,
        bevelSegments: 3,
        bevelSize: 0.04,
        bevelThickness: 0.04,
      })
    );
    const back = new THREE.Mesh(backGeoSofa, matSofaBrown);
    back.position.set(0, 0.66, -0.32);
    sofa.add(back);

    const armGeoSofa = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(0.2, 0.82, 0.08), {
        depth: 0.44,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.03,
        bevelThickness: 0.03,
      })
    );
    armGeoSofa.rotateX(Math.PI / 2);

    [-width / 2 + 0.1, width / 2 - 0.1].forEach((ax) => {
      const arm = new THREE.Mesh(armGeoSofa, matSofaBrown);
      arm.position.set(ax, 0.54, 0);
      sofa.add(arm);
    });

    sofa.position.set(x, 0, z);
    sofa.rotation.y = rotY;
    aestheticGroup.add(sofa);
  };

  createSofa(-5.7, 3.6, Math.PI / 2, 2.3);
  createSofa(-2.7, 4.45, Math.PI, 2.2);

  enableShadows(aestheticGroup);
  scene.add(aestheticGroup);

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  return { scene, dispose };
}
