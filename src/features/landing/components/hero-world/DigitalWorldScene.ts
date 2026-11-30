import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createMobileUITexture } from "./textures";
import { clamp01, lerp, smoothstep } from "./scenes";

interface PhoneUnit {
  group: THREE.Group;
  basePos: THREE.Vector3;
  baseRot: THREE.Euler;
  phase: number;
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

export class DigitalWorldScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private isMobile: boolean;
  private disposables: Array<{ dispose: () => void }> = [];

  // Camera paths
  private camPosCurve: THREE.CatmullRomCurve3;
  private camLookCurve: THREE.CatmullRomCurve3;

  // Scene 4 elements
  private phones: PhoneUnit[] = [];

  // Lighting
  private accentLight!: THREE.PointLight;
  private ecosystemLight!: THREE.PointLight;

  constructor(container: HTMLElement) {
    this.container = container;
    this.isMobile = window.innerWidth < 768;

    // 1. Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setClearColor(0x000000, 0);
    const maxDpr = this.isMobile ? 1.5 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    this.renderer.setSize(container.clientWidth, Math.max(1, container.clientHeight), false);
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.renderer.domElement.style.display = "block";
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    container.appendChild(this.renderer.domElement);

    // 2. Scene & Studio Environment Reflections (gives aluminum & glass realistic specular highlights)
    this.scene = new THREE.Scene();
    this.scene.background = null;
    this.scene.fog = new THREE.FogExp2(0xeef5ff, 0.012);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = this.track(pmrem.fromScene(roomEnv, 0.04));
    this.scene.environment = envTarget.texture;
    this.scene.environmentIntensity = 0.65;
    roomEnv.dispose();
    pmrem.dispose();

    // 3. Camera
    const aspect = container.clientWidth / Math.max(1, container.clientHeight);
    this.camera = new THREE.PerspectiveCamera(this.getBaseFov(aspect), aspect, 0.1, 140);
    this.camera.position.set(0, 1.85, 12.0);

    // Continuous smooth camera journey across all 5 scenes
    this.camPosCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 1.85, 12.0),   // Scene 1 start: calm wide view with bottom perspective grid & vanishing point
        new THREE.Vector3(0, 1.85, 4.0),    // Scene 1 end: entering 3D digital corridor
        new THREE.Vector3(-1.3, 2.25, -5.5), // Scene 2: sweeping through blueprint corridor
        new THREE.Vector3(1.1, 2.35, -13.5), // Scene 2 -> 3 transition
        new THREE.Vector3(1.6, 2.15, -16.8), // Scene 3: admiring desktop from right
        new THREE.Vector3(-1.8, 2.05, -22.8),// Scene 3 -> 4: gliding past desktop
        new THREE.Vector3(0.4, 1.55, -24.2), // Scene 4: grounded device trio
        new THREE.Vector3(0, 2.75, -15.5),   // Scene 5: wide elevated ecosystem view
      ],
      false,
      "catmullrom",
      0.5
    );

    this.camLookCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 1.55, -16),    // Scene 1: distant vanishing point
        new THREE.Vector3(0, 1.55, -12),    // Scene 1 -> 2: corridor depth
        new THREE.Vector3(0, 1.8, -13),     // Scene 2: blueprint core
        new THREE.Vector3(0, 1.6, -21.5),   // Scene 3: transition
        new THREE.Vector3(0, 1.4, -22.0),   // Scene 3 -> 4
        new THREE.Vector3(0, 1.05, -29.0),  // Scene 4: grounded device trio
        new THREE.Vector3(0, 1.05, -29.5),  // Scene 4: focus
        new THREE.Vector3(0, 1.1, -27.5),   // Scene 5: full ecosystem center
      ],
      false,
      "catmullrom",
      0.5
    );

    this.setupLighting();
    this.setupFloorAndGrid();
    this.setupScene4MobilesAndConnections();
  }

  private getBaseFov(aspect = this.camera?.aspect || 1): number {
    if (aspect >= 1) return 44;
    // Expand vertical FOV on narrow portrait viewports so 3D scenes are not horizontally clipped
    const targetHalfHFov = THREE.MathUtils.degToRad(24);
    const vFovRad = 2 * Math.atan(Math.tan(targetHalfHFov) / Math.max(0.4, aspect));
    return THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(vFovRad), 54, 76);
  }

  private track<T extends { dispose: () => void }>(item: T): T {
    this.disposables.push(item);
    return item;
  }

  private setupLighting() {
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    this.scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xffffff, 0xdbeafe, 0.9);
    hemi.position.set(0, 20, 0);
    this.scene.add(hemi);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.25);
    dirLight.position.set(12, 22, 10);
    dirLight.castShadow = true;
    const shadowSize = this.isMobile ? 1024 : 2048;
    dirLight.shadow.mapSize.set(shadowSize, shadowSize);
    dirLight.shadow.camera.near = 1;
    dirLight.shadow.camera.far = 85;
    dirLight.shadow.camera.left = -22;
    dirLight.shadow.camera.right = 22;
    dirLight.shadow.camera.top = 22;
    dirLight.shadow.camera.bottom = -42;
    dirLight.shadow.bias = -0.0005;
    this.scene.add(dirLight);

    // Subtle electric-blue accent lights
    this.accentLight = new THREE.PointLight(0x0ea5e9, 2.2, 24, 1.5);
    this.accentLight.position.set(0, 3.5, -12);
    this.scene.add(this.accentLight);

    this.ecosystemLight = new THREE.PointLight(0x38bdf8, 2.5, 30, 1.4);
    this.ecosystemLight.position.set(0, 4.5, -26);
    this.scene.add(this.ecosystemLight);
  }

  private setupFloorAndGrid() {
    // Transparent shadow-only floor so the white-blue background has zero grid boxes or horizon edge
    const floorGeo = this.track(new THREE.PlaneGeometry(140, 140));
    const floorMat = this.track(
      new THREE.ShadowMaterial({
        color: 0x0f172a,
        opacity: 0.06,
        transparent: true,
      })
    );
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -18);
    floor.receiveShadow = true;
    this.scene.add(floor);
  }

  private createAluminumMaterial(): THREE.MeshPhysicalMaterial {
    return this.track(
      new THREE.MeshPhysicalMaterial({
        color: 0x161b26,
        roughness: 0.28,
        metalness: 0.82,
        clearcoat: 0.35,
        clearcoatRoughness: 0.22,
      })
    );
  }

  private createGlassBezelMaterial(): THREE.MeshPhysicalMaterial {
    return this.track(
      new THREE.MeshPhysicalMaterial({
        color: 0x090d16,
        roughness: 0.08,
        metalness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      })
    );
  }

  private createScreenMaterial(texture: THREE.Texture): THREE.MeshBasicMaterial {
    return this.track(
      new THREE.MeshBasicMaterial({
        map: texture,
        toneMapped: false,
      })
    );
  }

  private createPhoneMesh(variant: 0 | 1 | 2): THREE.Group {
    const phone = new THREE.Group();
    const w = 1.02;
    const h = 2.12;
    const framePad = 0.065;

    // Anodized aluminum unibody frame
    const frameShape = createRoundedRectShape(w + framePad * 2, h + framePad * 2, 0.16);
    const frameGeo = this.track(
      new THREE.ExtrudeGeometry(frameShape, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 4,
      })
    );
    frameGeo.center();

    const frameMat = this.createAluminumMaterial();
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.castShadow = true;
    frameMesh.receiveShadow = true;
    phone.add(frameMesh);

    // Side power & volume buttons
    const btnMat = this.track(
      new THREE.MeshStandardMaterial({ color: 0x2a3140, roughness: 0.26, metalness: 0.85 })
    );
    const powerGeo = this.track(new THREE.BoxGeometry(0.02, 0.22, 0.03));
    const powerBtn = new THREE.Mesh(powerGeo, btnMat);
    powerBtn.position.set(w / 2 + framePad + 0.022, 0.25, 0);
    phone.add(powerBtn);

    const volGeo = this.track(new THREE.BoxGeometry(0.02, 0.16, 0.03));
    [-0.1, 0.12].forEach((yOff) => {
      const volBtn = new THREE.Mesh(volGeo, btnMat);
      volBtn.position.set(-(w / 2 + framePad + 0.022), 0.28 + yOff, 0);
      phone.add(volBtn);
    });

    // Glossy black glass bezel
    const bezelShape = createRoundedRectShape(w + 0.03, h + 0.03, 0.13);
    const bezelGeo = this.track(new THREE.ShapeGeometry(bezelShape));
    const bezelMat = this.createGlassBezelMaterial();
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    bezelMesh.position.z = 0.061;
    phone.add(bezelMesh);

    // Crisp illuminated glass screen
    const screenTex = this.track(createMobileUITexture(variant));
    const screenShape = createRoundedRectShape(w, h, 0.11);
    const screenGeo = this.track(new THREE.ShapeGeometry(screenShape));
    const posAttr = screenGeo.attributes.position;
    const uvs = new Float32Array(posAttr.count * 2);
    for (let i = 0; i < posAttr.count; i++) {
      uvs[i * 2] = (posAttr.getX(i) + w / 2) / w;
      uvs[i * 2 + 1] = (posAttr.getY(i) + h / 2) / h;
    }
    screenGeo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));

    const screenMat = this.createScreenMaterial(screenTex);
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = 0.063;
    phone.add(screenMesh);

    // Dynamic Island pill + subtle camera lens
    const pillGeo = this.track(new THREE.CapsuleGeometry(0.022, 0.14, 4, 8));
    const pillMat = this.track(new THREE.MeshBasicMaterial({ color: 0x020617 }));
    const pillMesh = new THREE.Mesh(pillGeo, pillMat);
    pillMesh.rotation.z = Math.PI / 2;
    pillMesh.position.set(0, h / 2 - 0.08, 0.065);
    phone.add(pillMesh);

    return phone;
  }

  private createLaptopMesh(): THREE.Group {
    const laptop = new THREE.Group();
    const screenW = 2.55;
    const screenH = 1.62;
    const bezelPad = 0.085;

    const frameMat = this.createAluminumMaterial();
    const bezelMat = this.createGlassBezelMaterial();

    // Display lid group hinged near y = 0
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, screenH / 2 + 0.045, -0.78);
    lidGroup.rotation.x = -0.08;
    laptop.add(lidGroup);

    const lidShape = createRoundedRectShape(screenW + bezelPad * 2, screenH + bezelPad * 2, 0.1);
    const lidGeo = this.track(
      new THREE.ExtrudeGeometry(lidShape, {
        depth: 0.036,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.012,
        bevelSegments: 3,
      })
    );
    lidGeo.center();
    const lidMesh = new THREE.Mesh(lidGeo, frameMat);
    lidMesh.castShadow = true;
    lidMesh.receiveShadow = true;
    lidGroup.add(lidMesh);

    const bezelShape = createRoundedRectShape(screenW + 0.04, screenH + 0.04, 0.06);
    const bezelGeo = this.track(new THREE.ShapeGeometry(bezelShape));
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    bezelMesh.position.z = 0.031;
    lidGroup.add(bezelMesh);

    const textureLoader = new THREE.TextureLoader();
    const screenTex = this.track(textureLoader.load("/wyrefy-workspace-preview.jpg"));
    screenTex.colorSpace = THREE.SRGBColorSpace;
    screenTex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    screenTex.minFilter = THREE.LinearMipmapLinearFilter;
    screenTex.magFilter = THREE.LinearFilter;
    const screenGeo = this.track(new THREE.PlaneGeometry(screenW, screenH));
    const screenMat = this.createScreenMaterial(screenTex);
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = 0.033;
    lidGroup.add(screenMesh);

    // Subtle webcam dot in top bezel
    const camGeo = this.track(new THREE.CircleGeometry(0.016, 12));
    const camMat = this.track(new THREE.MeshBasicMaterial({ color: 0x1e293b }));
    const camDot = new THREE.Mesh(camGeo, camMat);
    camDot.position.set(0, screenH / 2 + 0.04, 0.034);
    lidGroup.add(camDot);

    // Dark anodized hinge bar
    const hingeGeo = this.track(new THREE.CylinderGeometry(0.026, 0.026, screenW * 0.72, 12));
    const hingeMat = this.track(
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.6 })
    );
    const hinge = new THREE.Mesh(hingeGeo, hingeMat);
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(0, 0.035, -0.74);
    laptop.add(hinge);

    // Slim aluminum keyboard deck
    const baseShape = createRoundedRectShape(screenW + bezelPad * 2 + 0.06, 1.65, 0.08);
    const baseGeo = this.track(
      new THREE.ExtrudeGeometry(baseShape, {
        depth: 0.045,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.012,
        bevelSegments: 3,
      })
    );
    baseGeo.center();
    const baseMesh = new THREE.Mesh(baseGeo, frameMat);
    baseMesh.rotation.x = Math.PI / 2;
    baseMesh.position.set(0, 0, 0.04);
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    laptop.add(baseMesh);

    // Recessed keyboard well + individual keycaps
    const wellGeo = this.track(new THREE.PlaneGeometry(screenW - 0.18, 0.74));
    const wellMat = this.track(
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.65, metalness: 0.15 })
    );
    const wellMesh = new THREE.Mesh(wellGeo, wellMat);
    wellMesh.rotation.x = -Math.PI / 2;
    wellMesh.position.set(0, 0.035, -0.2);
    laptop.add(wellMesh);

    const keyGeo = this.track(new THREE.BoxGeometry(0.14, 0.012, 0.11));
    const keyMat = this.track(
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.1 })
    );
    const rows = 5;
    const cols = 13;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const key = new THREE.Mesh(keyGeo, keyMat);
        key.position.set(
          (c - (cols - 1) / 2) * 0.168,
          0.041,
          -0.46 + r * 0.132
        );
        laptop.add(key);
      }
    }

    // Glass trackpad + front thumb notch
    const tpGeo = this.track(new THREE.PlaneGeometry(0.82, 0.44));
    const tpMat = this.track(
      new THREE.MeshPhysicalMaterial({
        color: 0x1e2533,
        roughness: 0.22,
        metalness: 0.4,
        clearcoat: 0.55,
      })
    );
    const tpMesh = new THREE.Mesh(tpGeo, tpMat);
    tpMesh.rotation.x = -Math.PI / 2;
    tpMesh.position.set(0, 0.036, 0.48);
    laptop.add(tpMesh);

    const notchGeo = this.track(new THREE.BoxGeometry(0.38, 0.018, 0.04));
    const notchMesh = new THREE.Mesh(notchGeo, hingeMat);
    notchMesh.position.set(0, 0.018, 0.86);
    laptop.add(notchMesh);

    return laptop;
  }

  private createTabletMesh(variant: 0 | 1 | 2): THREE.Group {
    const tablet = new THREE.Group();
    const w = 1.72;
    const h = 2.28;
    const framePad = 0.085;

    const frameShape = createRoundedRectShape(w + framePad * 2, h + framePad * 2, 0.14);
    const frameGeo = this.track(
      new THREE.ExtrudeGeometry(frameShape, {
        depth: 0.055,
        bevelEnabled: true,
        bevelThickness: 0.016,
        bevelSize: 0.016,
        bevelSegments: 4,
      })
    );
    frameGeo.center();

    const frameMat = this.createAluminumMaterial();
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.castShadow = true;
    frameMesh.receiveShadow = true;
    tablet.add(frameMesh);

    // Side buttons
    const btnMat = this.track(
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.85 })
    );
    const volGeo = this.track(new THREE.BoxGeometry(0.02, 0.18, 0.025));
    [-0.12, 0.12].forEach((yOff) => {
      const btn = new THREE.Mesh(volGeo, btnMat);
      btn.position.set(w / 2 + framePad + 0.018, 0.55 + yOff, 0);
      tablet.add(btn);
    });

    const bezelShape = createRoundedRectShape(w + 0.04, h + 0.04, 0.1);
    const bezelGeo = this.track(new THREE.ShapeGeometry(bezelShape));
    const bezelMat = this.createGlassBezelMaterial();
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    bezelMesh.position.z = 0.046;
    tablet.add(bezelMesh);

    const screenTex = this.track(createMobileUITexture(variant));
    const screenShape = createRoundedRectShape(w, h, 0.08);
    const screenGeo = this.track(new THREE.ShapeGeometry(screenShape));
    const posAttr = screenGeo.attributes.position;
    const uvs = new Float32Array(posAttr.count * 2);
    for (let i = 0; i < posAttr.count; i++) {
      uvs[i * 2] = (posAttr.getX(i) + w / 2) / w;
      uvs[i * 2 + 1] = (posAttr.getY(i) + h / 2) / h;
    }
    screenGeo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));

    const screenMat = this.createScreenMaterial(screenTex);
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = 0.048;
    tablet.add(screenMesh);

    // Subtle front camera lens in top bezel
    const camGeo = this.track(new THREE.CircleGeometry(0.018, 12));
    const camMat = this.track(new THREE.MeshBasicMaterial({ color: 0x1e293b }));
    const camDot = new THREE.Mesh(camGeo, camMat);
    camDot.position.set(0, h / 2 + 0.042, 0.049);
    tablet.add(camDot);

    return tablet;
  }

  private setupScene4MobilesAndConnections() {
    const deviceConfigs: Array<{
      group: THREE.Group;
      pos: THREE.Vector3;
      rot: THREE.Euler;
    }> = [
      {
        group: this.createLaptopMesh(),
        pos: new THREE.Vector3(-2.75, 0.06, -28.8),
        rot: new THREE.Euler(0.04, 0.28, 0.0),
      },
      {
        group: this.createPhoneMesh(1),
        pos: new THREE.Vector3(0.2, 1.16, -30.2),
        rot: new THREE.Euler(0.0, 0.0, 0.0),
      },
      {
        group: this.createTabletMesh(2),
        pos: new THREE.Vector3(2.65, 1.24, -28.8),
        rot: new THREE.Euler(0.02, -0.26, 0.0),
      },
    ];

    deviceConfigs.forEach((cfg, idx) => {
      cfg.group.position.copy(cfg.pos);
      cfg.group.rotation.copy(cfg.rot);
      this.scene.add(cfg.group);
      this.phones.push({
        group: cfg.group,
        basePos: cfg.pos,
        baseRot: cfg.rot,
        phase: idx * 1.4,
      });
    });
  }

  public update(
    rawProgress: number,
    elapsed: number,
    pointer: { x: number; y: number }
  ) {
    const p = clamp01(rawProgress);

    // 1. Continuous smooth camera trajectory + subtle pointer parallax
    const camPos = this.camPosCurve.getPointAt(p);
    const lookPos = this.camLookCurve.getPointAt(p);

    const parallaxScale = this.isMobile ? 0.15 : 0.35;
    if (this.isMobile) {
      camPos.x *= 0.45;
    }
    camPos.x += pointer.x * parallaxScale;
    camPos.y += -pointer.y * (parallaxScale * 0.5);

    this.camera.position.copy(camPos);
    this.camera.lookAt(lookPos);

    // Subtle FOV expansion in Scene 5 to reveal the complete ecosystem
    const ecosystemExpand = smoothstep(0.82, 1.0, p);
    const baseFov = this.getBaseFov();
    const targetFov = baseFov + ecosystemExpand * (this.isMobile ? 6 : 5);
    if (Math.abs(this.camera.fov - targetFov) > 0.01) {
      this.camera.fov = targetFov;
      this.camera.updateProjectionMatrix();
    }

    // 1.1 Subtle atmospheric fog
    const fog = this.scene.fog as THREE.FogExp2;
    fog.density = lerp(0.014, 0.01, smoothstep(0.02, 0.22, p));

    // 5. Scene 4 & 5: Grounded Device Trio (no floating animation)
    const mobileEmerge = smoothstep(0.54, 0.72, p);
    this.phones.forEach((phone) => {
      phone.group.visible = mobileEmerge > 0.01;
      phone.group.position.set(
        phone.basePos.x,
        lerp(-1.2, phone.basePos.y, mobileEmerge),
        phone.basePos.z
      );
      phone.group.rotation.copy(phone.baseRot);
      phone.group.scale.setScalar(lerp(0.65, 1.0, mobileEmerge));
    });

    // Ecosystem illumination boost in Scene 5
    this.accentLight.intensity = lerp(1.6, 2.8, smoothstep(0.14, 0.34, p));
    this.ecosystemLight.intensity = lerp(1.4, 3.4, ecosystemExpand);

    // 6. Render
    this.renderer.render(this.scene, this.camera);
  }

  public resize() {
    const w = Math.max(1, this.container.clientWidth);
    const h = Math.max(1, this.container.clientHeight);
    this.isMobile = w < 768;
    const maxDpr = this.isMobile ? 1.5 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = this.getBaseFov(this.camera.aspect);
    this.camera.updateProjectionMatrix();
  }

  public dispose() {
    this.disposables.forEach((item) => item.dispose());
    this.disposables = [];
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
