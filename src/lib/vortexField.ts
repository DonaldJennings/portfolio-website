/**
 * Point-vortex flow: every vortex is carried by the others, and light particles
 * are carried by all of them. Drawing leaves short fading trails.
 */
const VORTEX_COUNT = 8;
const CORE_RADIUS_SQUARED = 1400; // softens the speed close to a vortex centre
const PARTICLE_STRIDE = 3; // x, y, frames left
const SHADES = 16;

const RAMP = [
  [22, 48, 96],
  [32, 88, 168],
  [56, 140, 226],
  [124, 200, 255],
  [236, 247, 255],
];

const COLOURS = Array.from({ length: SHADES }, (_, shade) => {
  const position = (shade / SHADES) * (RAMP.length - 1);
  const index = Math.floor(position);
  const blend = position - index;
  const channels = RAMP[index].map((from, c) =>
    Math.round(from + (RAMP[index + 1][c] - from) * blend),
  );
  return `rgb(${channels.join(',')})`;
});

type Vortex = { x: number; y: number; strength: number };

export class VortexField {
  private readonly context: CanvasRenderingContext2D;
  private readonly vortices: Vortex[];
  private readonly particles: Float32Array;
  // Reused by velocityAt so the inner loop does not allocate.
  private vx = 0;
  private vy = 0;
  private seed = 11;

  constructor(
    context: CanvasRenderingContext2D,
    private readonly width: number,
    private readonly height: number,
  ) {
    this.context = context;
    this.vortices = Array.from({ length: VORTEX_COUNT }, (_, i) => ({
      x: width * (0.3 + 0.65 * this.random()),
      y: height * (0.5 + 0.4 * this.random()),
      strength: ((i % 2 ? 1 : -1) * (170 + 170 * this.random()) * width) / 1440,
    }));
    const count = width < 700 ? 1600 : 5000;
    this.particles = new Float32Array(count * PARTICLE_STRIDE);
    for (let i = 0; i < this.particles.length; i += PARTICLE_STRIDE) this.respawn(i);
  }

  step() {
    this.moveVortices();
    this.fadeTrails();
    this.moveParticles();
  }

  // Seeded, so the opening frame looks the same for everyone.
  private random() {
    this.seed = (this.seed * 16807) % 2147483647;
    return this.seed / 2147483647;
  }

  private respawn(i: number) {
    this.particles[i] = this.width * this.random();
    this.particles[i + 1] = this.height * this.random();
    this.particles[i + 2] = 40 + 160 * this.random();
  }

  private velocityAt(x: number, y: number, skip?: Vortex) {
    this.vx = 0;
    this.vy = 0;
    for (const vortex of this.vortices) {
      if (vortex === skip) continue;
      const dx = x - vortex.x;
      const dy = y - vortex.y;
      const pull = vortex.strength / (dx * dx + dy * dy + CORE_RADIUS_SQUARED);
      this.vx -= dy * pull;
      this.vy += dx * pull;
    }
  }

  private moveVortices() {
    const moves = this.vortices.map(vortex => {
      this.velocityAt(vortex.x, vortex.y, vortex);
      return { x: this.vx, y: this.vy };
    });
    // The small second term stops the group drifting off the canvas.
    this.vortices.forEach((vortex, i) => {
      vortex.x += moves[i].x * 0.5 + (this.width * 0.62 - vortex.x) * 0.0004;
      vortex.y += moves[i].y * 0.5 + (this.height * 0.72 - vortex.y) * 0.0004;
    });
  }

  private fadeTrails() {
    const { context } = this;
    context.globalCompositeOperation = 'destination-out';
    context.fillStyle = 'rgba(0, 0, 0, 0.03)';
    context.fillRect(0, 0, this.width, this.height);
    context.globalCompositeOperation = 'source-over';
  }

  private moveParticles() {
    const { context, particles } = this;
    const strokes = COLOURS.map(() => new Path2D());

    for (let i = 0; i < particles.length; i += PARTICLE_STRIDE) {
      const x = particles[i];
      const y = particles[i + 1];
      this.velocityAt(x, y);
      const speed = Math.hypot(this.vx, this.vy);
      const stroke = strokes[Math.min(SHADES - 1, Math.floor(speed * 3.75 + 3))];
      stroke.moveTo(x, y);
      stroke.lineTo(x + this.vx, y + this.vy);
      particles[i] += this.vx;
      particles[i + 1] += this.vy;
      particles[i + 2] -= 1;
      if (particles[i + 2] < 0) this.respawn(i);
    }

    context.lineWidth = 1.5;
    strokes.forEach((stroke, shade) => {
      context.strokeStyle = COLOURS[shade];
      context.stroke(stroke);
    });
  }
}
