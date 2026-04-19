// Canvas-based orthographic globe — geometric low-poly continent style
// HCI: Visceral Reactions, Dual-Coding, S7 Locus of Control, Fitts' Law (city dots)
import { useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { CITIES } from '../../data/cities';

// Sharp, geometric low-poly continent polygons [lat, lon]
// More angular vertices give the distinctive geometric look
const CONTINENTS: [number, number][][] = [
  // North America — angular, geometric
  [
    [72,-100],[70,-140],[65,-168],[60,-145],[56,-134],
    [48,-124],[45,-122],[40,-74],[34,-76],[30,-80],
    [24,-90],[18,-88],[10,-85],[8,-77],[14,-83],
    [18,-100],[22,-104],[30,-116],[32,-117],[38,-122],
    [48,-123],[58,-135],[64,-140],[68,-130],[72,-100],
  ],
  // Greenland
  [
    [83,-40],[79,-18],[72,-22],[70,-28],[66,-38],
    [66,-52],[70,-58],[76,-65],[80,-58],[83,-40],
  ],
  // South America — clean angular shape
  [
    [12,-72],[10,-63],[6,-52],[4,-50],[2,-48],
    [-5,-34],[-10,-37],[-20,-40],[-22,-43],
    [-30,-50],[-33,-52],[-38,-58],[-42,-64],
    [-46,-66],[-55,-68],[-54,-64],[-50,-70],
    [-42,-65],[-34,-58],[-22,-44],[-15,-75],
    [-5,-81],[5,-78],[10,-75],[12,-72],
  ],
  // Europe — compact geometric
  [
    [71,28],[70,-8],[60,-8],[55,-8],[50,-5],[44,-2],
    [36,-6],[36,10],[40,18],[44,12],[44,28],
    [38,26],[38,40],[44,40],[48,38],[55,22],
    [60,26],[65,28],[71,28],
  ],
  // Africa — bold angular shape
  [
    [37,-5],[37,36],[30,33],[22,37],[12,44],[10,51],
    [2,42],[-5,40],[-16,36],[-26,33],
    [-34,26],[-34,18],[-22,14],[-8,8],
    [4,0],[4,-5],[15,-18],[22,-18],[30,-9],[37,-5],
  ],
  // Asia — large geometric polygon
  [
    [70,30],[70,90],[70,140],[68,180],[55,165],
    [46,142],[36,140],[22,120],[18,110],[10,104],
    [4,103],[1,104],[6,100],[10,80],[8,77],[22,68],
    [22,58],[22,44],[12,44],[22,37],[30,33],[37,36],
    [44,40],[48,55],[55,60],[65,60],[70,30],
  ],
  // Australia — angular minimal
  [
    [-15,130],[-12,136],[-12,142],[-16,146],
    [-20,150],[-28,154],[-35,150],[-38,147],
    [-38,140],[-32,134],[-30,115],[-22,114],
    [-16,122],[-15,130],
  ],
  // Japan (angular blob)
  [[43,141],[38,141],[34,130],[32,130],[34,136],[43,141]],
  // UK
  [[58,-5],[51,-5],[50,1],[53,2],[55,-2],[58,0],[60,-2],[58,-5]],
  // Scandinavia
  [[71,28],[67,14],[58,5],[58,8],[63,6],[70,25],[71,28]],
  // Iberian peninsula
  [[44,-10],[36,-8],[36,-5],[44,-1],[44,-10]],
  // Indonesian / Malay region simplified
  [[-6,107],[-8,115],[0,108],[-6,107]],
  // New Zealand (rough)
  [[-36,174],[-38,176],[-46,168],[-44,168],[-36,174]],
];

function toRad(d: number) { return d * Math.PI / 180; }

function project(
  lat: number, lon: number, ry: number,
  cx: number, cy: number, r: number,
): { x: number; y: number; depth: number } | null {
  const phi    = toRad(lat);
  const lambda = toRad(lon) + ry;
  const depth  = Math.cos(phi) * Math.cos(lambda);
  if (depth <= 0.04) return null;
  return {
    x: cx + r * Math.cos(phi) * Math.sin(lambda),
    y: cy - r * Math.sin(phi),
    depth,
  };
}

interface GlobeVisualizationProps {
  onCityClick?: (cityName: string) => void;
}

export function GlobeVisualization({ onCityClick }: GlobeVisualizationProps) {
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const rotY        = useRef(0.6);
  const animId      = useRef(0);
  const dragging    = useRef(false);
  const lastX       = useRef(0);
  const autoSpin    = useRef(true);
  const resumeTimer = useRef<ReturnType<typeof setTimeout>>();
  const hoveredCity = useRef<string | null>(null);
  const navigate    = useNavigate();

  const getCityAtPoint = useCallback((canvasX: number, canvasY: number, w: number, h: number) => {
    const cx = w / 2;
    const cy = h / 2;
    const r  = Math.min(w, h) * 0.44;
    const ry = rotY.current;
    for (const city of CITIES) {
      const p = project(city.lat, city.lon, ry, cx, cy, r);
      if (!p) continue;
      const dx = canvasX - p.x;
      const dy = canvasY - p.y;
      if (Math.sqrt(dx * dx + dy * dy) < 14) return city;
    }
    return null;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      canvas.width  = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const r  = Math.min(w, h) * 0.44;
      const ry = rotY.current;

      // Ocean — elegant gradient
      const ocean = ctx.createRadialGradient(
        cx - r * 0.3, cy - r * 0.28, r * 0.04,
        cx, cy, r,
      );
      ocean.addColorStop(0, '#F0F5FA');
      ocean.addColorStop(0.55, '#E4EDF6');
      ocean.addColorStop(1, '#C5D5E5');
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = ocean;
      ctx.fill();

      // Longitude lines — very subtle gold tint
      ctx.strokeStyle = 'rgba(195,169,121,0.12)';
      ctx.lineWidth   = 0.6;
      for (let lon = -180; lon < 180; lon += 30) {
        const pts: { x: number; y: number }[] = [];
        for (let lat = -85; lat <= 85; lat += 3) {
          const p = project(lat, lon, ry, cx, cy, r);
          if (p) pts.push(p);
        }
        if (pts.length > 1) {
          ctx.beginPath();
          pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
          ctx.stroke();
        }
      }
      // Latitude lines
      for (let lat = -60; lat <= 60; lat += 30) {
        const pts: { x: number; y: number }[] = [];
        for (let lon = -180; lon <= 180; lon += 3) {
          const p = project(lat, lon, ry, cx, cy, r);
          if (p) pts.push(p);
        }
        if (pts.length > 1) {
          ctx.beginPath();
          pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
          ctx.stroke();
        }
      }

      // Equator — slightly more visible
      ctx.strokeStyle = 'rgba(195,169,121,0.22)';
      ctx.lineWidth = 0.9;
      {
        const pts: { x: number; y: number }[] = [];
        for (let lon = -180; lon <= 180; lon += 2) {
          const p = project(0, lon, ry, cx, cy, r);
          if (p) pts.push(p);
        }
        if (pts.length > 1) {
          ctx.beginPath();
          pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
          ctx.stroke();
        }
      }

      // ── Geometric continent fill — two-tone with inner shadow ──
      for (const poly of CONTINENTS) {
        const pts = poly
          .map(([lat, lon]) => project(lat, lon, ry, cx, cy, r))
          .filter((p): p is { x: number; y: number; depth: number } => p !== null);
        if (pts.length < 3) continue;

        ctx.beginPath();
        pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.closePath();

        // Main fill — warm parchment/khaki
        ctx.fillStyle = 'rgba(205,185,145,0.30)';
        ctx.fill();

        // Edge highlight — brighter top-left edge
        ctx.strokeStyle = 'rgba(160,125,60,0.65)';
        ctx.lineWidth   = 1.1;
        ctx.lineJoin    = 'miter';
        ctx.stroke();
      }

      // Sphere border — glowing gold ring
      const ringGrad = ctx.createRadialGradient(cx, cy, r * 0.96, cx, cy, r * 1.01);
      ringGrad.addColorStop(0, 'rgba(195,169,121,0.0)');
      ringGrad.addColorStop(1, 'rgba(195,169,121,0.5)');
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(195,169,121,0.45)';
      ctx.lineWidth   = 1.5;
      ctx.stroke();

      // Specular highlight — adds dimension
      const specGrad = ctx.createRadialGradient(
        cx - r * 0.38, cy - r * 0.34, 0,
        cx - r * 0.18, cy - r * 0.14, r * 0.55,
      );
      specGrad.addColorStop(0, 'rgba(255,255,255,0.18)');
      specGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = specGrad;
      ctx.fill();

      // ── City dots ──
      for (const city of CITIES) {
        const p = project(city.lat, city.lon, ry, cx, cy, r);
        if (!p) continue;
        const isHovered = hoveredCity.current === city.name;

        // Outer glow — larger when hovered
        const glowR = isHovered ? 14 : 9;
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
        glow.addColorStop(0, isHovered ? 'rgba(195,169,121,0.75)' : 'rgba(195,169,121,0.45)');
        glow.addColorStop(1, 'rgba(195,169,121,0)');
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Core dot
        const dotR = isHovered ? 4 : 2.8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, dotR, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? '#8B6914' : '#A08B5B';
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth   = isHovered ? 1.2 : 0.9;
        ctx.stroke();

        // City label — only when hovered
        if (isHovered) {
          const label = city.name;
          ctx.font = '500 11px "Cormorant Garamond", Georgia, serif';
          const tw = ctx.measureText(label).width;
          const lx = p.x + 8;
          const ly = p.y - 8;

          // Label pill background
          ctx.fillStyle = 'rgba(26,18,9,0.82)';
          const pad = 5;
          ctx.beginPath();
          ctx.roundRect(lx - pad, ly - 12, tw + pad * 2, 18, 2);
          ctx.fill();

          // Label text
          ctx.fillStyle = '#F5F0E8';
          ctx.fillText(label, lx, ly);
        }
      }
    };

    const loop = () => {
      if (autoSpin.current) rotY.current += 0.0020;
      draw();
      animId.current = requestAnimationFrame(loop);
    };
    loop();

    // ── Mouse drag ──
    const onDown = (e: MouseEvent) => {
      dragging.current = true;
      autoSpin.current = false;
      lastX.current    = e.clientX;
      clearTimeout(resumeTimer.current);
    };
    const onMove = (e: MouseEvent) => {
      if (dragging.current) {
        rotY.current  += (e.clientX - lastX.current) * 0.005;
        lastX.current  = e.clientX;
        hoveredCity.current = null;
      } else {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const city = getCityAtPoint(mx, my, canvas.offsetWidth, canvas.offsetHeight);
        const newHover = city ? city.name : null;
        if (newHover !== hoveredCity.current) {
          hoveredCity.current = newHover;
          canvas.style.cursor = city ? 'pointer' : 'grab';
        }
      }
    };
    const onUp = (e: MouseEvent) => {
      if (!dragging.current) return;
      dragging.current = false;
      // If the drag was tiny, treat as click
      const dx = Math.abs(e.clientX - lastX.current);
      if (dx < 4) {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const city = getCityAtPoint(mx, my, canvas.offsetWidth, canvas.offsetHeight);
        if (city && onCityClick) onCityClick(city.name);
      }
      resumeTimer.current = setTimeout(() => { autoSpin.current = true; }, 2500);
    };

    // ── Click (separate from drag) ──
    const onClick = (e: MouseEvent) => {
      if (dragging.current) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const city = getCityAtPoint(mx, my, canvas.offsetWidth, canvas.offsetHeight);
      if (city && onCityClick) onCityClick(city.name);
    };

    // ── Touch ──
    const onTouchStart = (e: TouchEvent) => {
      dragging.current = true;
      autoSpin.current = false;
      lastX.current    = e.touches[0].clientX;
      clearTimeout(resumeTimer.current);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!dragging.current) return;
      rotY.current  += (e.touches[0].clientX - lastX.current) * 0.005;
      lastX.current  = e.touches[0].clientX;
    };
    const onTouchEnd = () => {
      dragging.current = false;
      resumeTimer.current = setTimeout(() => { autoSpin.current = true; }, 2500);
    };

    canvas.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    canvas.addEventListener('click', onClick);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd);

    return () => {
      cancelAnimationFrame(animId.current);
      clearTimeout(resumeTimer.current);
      ro.disconnect();
      canvas.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      canvas.removeEventListener('click', onClick);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
    };
  }, [getCityAtPoint, navigate, onCityClick]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive globe showing Epicure restaurant locations worldwide. Drag to rotate, click a city to explore."
    />
  );
}
