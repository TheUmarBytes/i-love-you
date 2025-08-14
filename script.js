const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

function sizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.floor(innerWidth * dpr);
  canvas.height = Math.floor(innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', sizeCanvas);
sizeCanvas();

function heartPoint(t, s, cx, cy) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return { x: cx + x * s, y: cy - y * s };
}

const cx = () => innerWidth / 2;
const cy = () => innerHeight / 2;
const scale = () => Math.min(innerWidth, innerHeight) / 50;

const N = 450;
const particles = Array.from({ length: N }, () => ({
  t: Math.random() * Math.PI * 2,
  speed: 0.015 + Math.random() * 0.02,
  size: 0.8 + Math.random() * 2.2,
  life: 0.5 + Math.random() * 0.5
}));

function animate() {
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.fillRect(0, 0, innerWidth, innerHeight);

  ctx.save();
  ctx.shadowColor = 'rgba(255, 105, 180, 0.9)';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#ff66b3';

  const s = scale();
  for (const p of particles) {
    p.t += p.speed;
    if (p.t > Math.PI * 2) p.t -= Math.PI * 2;

    const { x, y } = heartPoint(p.t, s, cx(), cy());
    const alpha = 0.4 + 0.6 * Math.abs(Math.sin(p.t * 2));
    ctx.globalAlpha = alpha;

    ctx.beginPath();
    ctx.arc(x, y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  requestAnimationFrame(animate);
}
animate();
