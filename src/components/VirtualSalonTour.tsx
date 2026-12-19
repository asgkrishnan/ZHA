import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Box,
  CalendarCheck,
  Lock,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  Unlock,
} from 'lucide-react';
import { TOUR_ZONES, TourZonePreset } from '../data/salonData';
import { buildSalon3DScene } from '../utils/buildSalon3DScene';

interface VirtualSalonTourProps {
  onBookService: (serviceName: string) => void;
}

export const VirtualSalonTour: React.FC<VirtualSalonTourProps> = ({
  onBookService,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const hotspotRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const flightRef = useRef<{
    active: boolean;
    startTime: number;
    duration: number;
    fromCam: THREE.Vector3;
    toCam: THREE.Vector3;
    fromTarget: THREE.Vector3;
    toTarget: THREE.Vector3;
  } | null>(null);

  const [activeZoneId, setActiveZoneId] = useState<string>(TOUR_ZONES[0].id);
  const [zoomDistance, setZoomDistance] = useState<number>(11.9);
  const [interactiveZoomLocked, setInteractiveZoomLocked] = useState<boolean>(false);
  const [webglError, setWebglError] = useState<string>('');

  const activeZone: TourZonePreset =
    TOUR_ZONES.find((z) => z.id === activeZoneId) ?? TOUR_ZONES[0];

  const flyTo = useCallback(
    (cameraPos: [number, number, number], targetPos: [number, number, number]) => {
      const camera = cameraRef.current;
      const controls = controlsRef.current;
      if (!camera || !controls) return;

      controls.enabled = false;

      const destDist = new THREE.Vector3(...cameraPos).distanceTo(
        new THREE.Vector3(...targetPos)
      );
      setZoomDistance(Number(Math.min(16, Math.max(2.2, destDist)).toFixed(1)));

      flightRef.current = {
        active: true,
        startTime: performance.now(),
        duration: 850,
        fromCam: camera.position.clone(),
        toCam: new THREE.Vector3(...cameraPos),
        fromTarget: controls.target.clone(),
        toTarget: new THREE.Vector3(...targetPos),
      };
    },
    []
  );

  const handleSelectZone = useCallback(
    (zone: TourZonePreset) => {
      setActiveZoneId(zone.id);
      flyTo(zone.cameraPos, zone.targetPos);
    },
    [flyTo]
  );

  const applyZoomDistance = useCallback((nextDist: number) => {
    const clamped = Math.min(16, Math.max(2.2, Number(nextDist.toFixed(1))));
    setZoomDistance(clamped);

    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;

    const dir = new THREE.Vector3()
      .subVectors(camera.position, controls.target)
      .normalize();

    if (dir.lengthSq() === 0) {
      dir.set(0, 0.4, 1).normalize();
    }

    camera.position.copy(controls.target).addScaledVector(dir, clamped);
    controls.update();
  }, []);

  // Sync interactive zoom lock with OrbitControls & canvas touch-action
  useEffect(() => {
    const controls = controlsRef.current;
    const renderer = rendererRef.current;
    if (controls) {
      controls.enableZoom = interactiveZoomLocked;
    }
    if (renderer) {
      renderer.domElement.style.touchAction = interactiveZoomLocked ? 'none' : 'pan-y';
    }
  }, [interactiveZoomLocked]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError('3D preview requires WebGL support in your browser.');
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    pmremGenerator.dispose();

    const initialAspect = container.clientWidth / Math.max(1, container.clientHeight);
    const camera = new THREE.PerspectiveCamera(
      initialAspect < 1 ? 58 : 46,
      initialAspect,
      0.1,
      60
    );
    const overview = TOUR_ZONES[0];
    camera.position.set(...overview.cameraPos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...overview.targetPos);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false; // Scroll-safe by default
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minDistance = 2.2;
    controls.maxDistance = 16;
    controls.update();
    controlsRef.current = controls;

    const { scene, dispose: disposeScene } = buildSalon3DScene();
    scene.environment = envRT.texture;

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      const aspect = w / h;
      camera.fov = aspect < 1 ? 58 : 46;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const projVec = new THREE.Vector3();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const flight = flightRef.current;
      if (flight && flight.active) {
        const t = Math.min(1, (performance.now() - flight.startTime) / flight.duration);
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        camera.position.lerpVectors(flight.fromCam, flight.toCam, ease);
        controls.target.lerpVectors(flight.fromTarget, flight.toTarget, ease);
        camera.lookAt(controls.target);
        if (t >= 1) {
          flight.active = false;
          controls.enabled = true;
          controls.update();
        }
      } else {
        controls.update();
      }
      renderer.render(scene, camera);

      const width = container.clientWidth;
      const height = container.clientHeight;

      // Project 3D hotspot positions to 2D overlay coordinates (skip 'overview' pin)
      TOUR_ZONES.filter((zone) => zone.id !== 'overview').forEach((zone) => {
        const el = hotspotRefs.current[zone.id];
        if (!el) return;

        projVec.set(...zone.hotspotPos);
        projVec.project(camera);

        const behindCamera = projVec.z > 1 || projVec.z < -1;
        const outOfBounds =
          projVec.x < -1.16 ||
          projVec.x > 1.16 ||
          projVec.y < -1.12 ||
          projVec.y > 1.12;

        if (behindCamera || outOfBounds) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          return;
        }

        const rawSx = (projVec.x * 0.5 + 0.5) * width;
        const rawSy = (-projVec.y * 0.5 + 0.5) * height;
        const halfPinW = el.offsetWidth / 2 + 6;
        const halfPinH = el.offsetHeight / 2 + 6;
        const sx = Math.min(width - halfPinW, Math.max(halfPinW, rawSx));
        const sy = Math.min(height - halfPinH, Math.max(halfPinH, rawSy));
        el.style.opacity = '1';
        el.style.pointerEvents = 'auto';
        el.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%)`;
      });
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      flightRef.current = null;
      resizeObserver.disconnect();
      controls.dispose();
      disposeScene();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      cameraRef.current = null;
      controlsRef.current = null;
      rendererRef.current = null;
    };
  }, []);

  return (
    <section
      id="tour-3d"
      className="section-pad"
      style={{
        background:
          'linear-gradient(180deg, rgba(7, 36, 27, 0.96) 0%, rgba(5, 25, 19, 1) 100%)',
        borderTop: '1px solid rgba(212, 175, 55, 0.16)',
      }}
    >
      <div className="container">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '18px',
            marginBottom: '26px',
          }}
        >
          <div>
            <span className="eyebrow">
              <Box size={13} />
              Interactive 3D Walkthrough
            </span>
            <h2 className="section-heading">3D Virtual Salon Walkthrough</h2>
            <p className="section-sub">
              Drag to orbit around our Mohanur studio, tap any glowing zone pin or
              preset below to fly inside, and book your preferred station directly.
            </p>
          </div>

          <button
            type="button"
            className="btn-outline"
            onClick={() => handleSelectZone(TOUR_ZONES[0])}
            style={{ padding: '10px 18px', fontSize: '0.84rem' }}
          >
            <RotateCcw size={15} color="var(--gold-light)" />
            <span>Reset View</span>
          </button>
        </div>

        {/* 5 Zone Preset Pills */}
        <div
          role="tablist"
          aria-label="3D salon zone presets"
          className="tour-pills"
          style={{ marginBottom: '18px' }}
        >
          {TOUR_ZONES.map((zone) => {
            const isActive = zone.id === activeZoneId;
            return (
              <button
                key={zone.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectZone(zone)}
                style={{
                  padding: '10px 16px',
                  borderRadius: '999px',
                  border: isActive
                    ? '1px solid rgba(232, 204, 117, 0.85)'
                    : '1px solid rgba(212, 175, 55, 0.24)',
                  background: isActive
                    ? 'linear-gradient(135deg, var(--gold-light), var(--gold-primary))'
                    : 'rgba(13, 59, 46, 0.52)',
                  color: isActive ? '#061c15' : 'var(--ivory)',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'border-color 0.15s ease, transform 0.15s ease',
                }}
              >
                {zone.label}
              </button>
            );
          })}
        </div>

        {/* 3D Viewport + Controls Shell */}
        <div
          className="luxury-card"
          style={{
            padding: '12px',
            display: 'grid',
            gap: '14px',
          }}
        >
          {/* Canvas Container */}
          <div className="tour-canvas-wrap">
            <div
              ref={mountRef}
              aria-label="Interactive 3D model of Zha Aesthetic Salon"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '12px',
                overflow: 'hidden',
                background: '#051b14',
              }}
            />

            {webglError && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'grid',
                  placeItems: 'center',
                  padding: '24px',
                  textAlign: 'center',
                  color: 'var(--ivory-muted)',
                }}
              >
                {webglError}
              </div>
            )}

            {/* Mobile Drag Hint Badge */}
            <div className="tour-drag-badge" aria-hidden="true">
              Drag to rotate 360°
            </div>

            {/* Projected HTML 3D Hotspots */}
            {!webglError &&
              TOUR_ZONES.filter((zone) => zone.id !== 'overview').map((zone) => {
                const isActive = zone.id === activeZoneId;
                return (
                  <button
                    key={zone.id}
                    ref={(el) => {
                      hotspotRefs.current[zone.id] = el;
                    }}
                    type="button"
                    className="tour-hotspot-pin"
                    onClick={() => handleSelectZone(zone)}
                    aria-label={`Fly to ${zone.label}`}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      zIndex: isActive ? 6 : 4,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      borderRadius: '999px',
                      border: isActive
                        ? '1px solid #FFFFFF'
                        : '1px solid rgba(232, 204, 117, 0.7)',
                      background: isActive
                        ? 'linear-gradient(135deg, var(--gold-light), var(--gold-primary))'
                        : 'rgba(7, 36, 27, 0.88)',
                      color: isActive ? '#061c15' : 'var(--ivory)',
                      fontWeight: 700,
                      whiteSpace: 'nowrap',
                      cursor: 'pointer',
                      boxShadow: '0 8px 20px rgba(0, 0, 0, 0.45)',
                      transition: 'opacity 0.15s ease, background 0.2s ease',
                      willChange: 'transform',
                    }}
                  >
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '999px',
                        background: isActive ? '#061c15' : 'var(--gold-light)',
                        flexShrink: 0,
                      }}
                    />
                    <span className="pin-label-desktop">{zone.label}</span>
                    <span className="pin-label-mobile">
                      {zone.mobileLabel ?? zone.label}
                    </span>
                  </button>
                );
              })}
          </div>

          {/* Scroll-Safe Zoom & Lock Controls + Active Zone Info Card */}
          <div className="tour-bottom-bar">
            {/* Zoom Controls */}
            <div className="tour-zoom-controls">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flex: 1,
                  minWidth: '200px',
                }}
              >
                <button
                  type="button"
                  aria-label="Zoom out"
                  onClick={() => applyZoomDistance(zoomDistance + 1.2)}
                  className="tour-icon-btn"
                >
                  <Minus size={15} />
                </button>
                <input
                  type="range"
                  aria-label="3D camera zoom distance"
                  min={2.2}
                  max={16}
                  step={0.1}
                  value={zoomDistance}
                  onChange={(e) => applyZoomDistance(parseFloat(e.target.value))}
                  style={{
                    flex: 1,
                    accentColor: '#d4af37',
                    cursor: 'pointer',
                    direction: 'rtl',
                  }}
                />
                <button
                  type="button"
                  aria-label="Zoom in"
                  onClick={() => applyZoomDistance(zoomDistance - 1.2)}
                  className="tour-icon-btn"
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                type="button"
                aria-pressed={interactiveZoomLocked}
                onClick={() => setInteractiveZoomLocked((prev) => !prev)}
                className="btn-outline"
                style={{
                  padding: '8px 14px',
                  fontSize: '0.78rem',
                  borderColor: interactiveZoomLocked
                    ? 'var(--gold-light)'
                    : 'var(--gold-border)',
                  background: interactiveZoomLocked
                    ? 'rgba(212, 175, 55, 0.18)'
                    : 'rgba(13, 59, 46, 0.45)',
                  whiteSpace: 'nowrap',
                }}
              >
                {interactiveZoomLocked ? (
                  <Lock size={14} color="var(--gold-light)" />
                ) : (
                  <Unlock size={14} color="var(--gold-light)" />
                )}
                <span>
                  {interactiveZoomLocked
                    ? 'Interactive Zoom Locked'
                    : 'Lock Interactive Zoom'}
                </span>
              </button>
            </div>

            {/* Active Zone Info Card */}
            <div className="tour-info-card">
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-light)',
                  }}
                >
                  <Sparkles size={12} />
                  <span>Active 3D Zone</span>
                </div>
                <h3
                  className="font-serif"
                  style={{
                    margin: '2px 0 4px',
                    fontSize: '1.4rem',
                    fontWeight: 600,
                    color: 'var(--ivory)',
                    lineHeight: 1.15,
                  }}
                >
                  {activeZone.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.86rem',
                    color: 'var(--ivory-muted)',
                    lineHeight: 1.5,
                  }}
                >
                  {activeZone.description}
                </p>
              </div>

              <button
                type="button"
                className="btn-gold"
                onClick={() => onBookService(activeZone.serviceToBook)}
                style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
              >
                <CalendarCheck size={16} />
                <span>Book This Zone</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .tour-pills {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 4px;
          scrollbar-width: none;
        }
        .tour-pills::-webkit-scrollbar {
          display: none;
        }
        .tour-canvas-wrap {
          position: relative;
          width: 100%;
          height: 300px;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(212, 175, 55, 0.25);
        }
        .tour-drag-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          z-index: 5;
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(7, 36, 27, 0.84);
          border: 1px solid rgba(232, 204, 117, 0.38);
          color: var(--gold-light);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          pointer-events: none;
        }
        .tour-hotspot-pin {
          padding: 2px 8px;
          font-size: 10px;
          line-height: 1.35;
        }
        .pin-label-desktop {
          display: none;
        }
        .pin-label-mobile {
          display: inline;
        }
        @media (min-width: 640px) {
          .tour-hotspot-pin {
            padding: 5px 11px;
            font-size: 0.72rem;
          }
          .pin-label-desktop {
            display: inline;
          }
          .pin-label-mobile {
            display: none;
          }
        }
        @media (min-width: 768px) {
          .tour-canvas-wrap {
            height: 420px;
          }
          .tour-drag-badge {
            display: none;
          }
        }
        .tour-bottom-bar {
          display: grid;
          gap: 14px;
        }
        .tour-zoom-controls {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 10px 14px;
          border-radius: 12px;
          background: rgba(7, 36, 27, 0.72);
          border: 1px solid rgba(246, 243, 236, 0.1);
        }
        .tour-icon-btn {
          width: 32px;
          height: 32px;
          border-radius: 999px;
          border: 1px solid rgba(212, 175, 55, 0.35);
          background: rgba(13, 59, 46, 0.7);
          color: var(--gold-light);
          display: grid;
          place-items: center;
          cursor: pointer;
          flex-shrink: 0;
        }
        .tour-info-card {
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding: 16px;
          border-radius: 14px;
          background: rgba(7, 36, 27, 0.85);
          border: 1px solid rgba(212, 175, 55, 0.24);
        }
        @media (min-width: 768px) {
          .tour-info-card {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 24px;
          }
        }
      `}</style>
    </section>
  );
};
