type Point = { x: number; y: number };

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function wobble(rand: () => number, from: Point, to: Point): Point[] {
  const steps = 7;
  const points: Point[] = [from];
  for (let step = 1; step < steps; step += 1) {
    const t = step / steps;
    points.push({
      x: from.x + (to.x - from.x) * t + (rand() - 0.5) * 14,
      y: from.y + (to.y - from.y) * t + (rand() - 0.5) * 10,
    });
  }
  points.push(to);
  return points;
}

function stroke(ctx: CanvasRenderingContext2D, points: Point[], width: number, color: string) {
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (const point of points.slice(1)) ctx.lineTo(point.x, point.y);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

/** Procedural sun-cracked clay. Ochre, terracotta, and sandstone only. */
export function renderClayTexture(width = 2200, height = 520): string {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return "";

  const rand = mulberry32(20261213);
  const ground = ctx.createLinearGradient(0, 0, width, height);
  ground.addColorStop(0, "#ead2b4");
  ground.addColorStop(0.28, "#d9a56c");
  ground.addColorStop(0.55, "#c56d3e");
  ground.addColorStop(0.8, "#b15d34");
  ground.addColorStop(1, "#e2c29a");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 700; i += 1) {
    ctx.fillStyle = `rgba(${150 + Math.floor(rand() * 80)}, ${78 + Math.floor(rand() * 55)}, ${32 + Math.floor(rand() * 28)}, ${0.04 + rand() * 0.08})`;
    ctx.beginPath();
    ctx.ellipse(
      rand() * width,
      rand() * height,
      24 + rand() * 160,
      12 + rand() * 48,
      rand() * Math.PI,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }

  const cols = 11;
  const rows = 4;
  const verts: Point[][] = [];
  for (let row = 0; row <= rows; row += 1) {
    const line: Point[] = [];
    for (let col = 0; col <= cols; col += 1) {
      const edge = row === 0 || row === rows || col === 0 || col === cols;
      const jx = edge ? (rand() - 0.5) * (width / cols) * 0.18 : (rand() - 0.5) * (width / cols) * 0.95;
      const jy = edge ? (rand() - 0.5) * (height / rows) * 0.18 : (rand() - 0.5) * (height / rows) * 0.95;
      line.push({ x: (col / cols) * width + jx, y: (row / rows) * height + jy });
    }
    verts.push(line);
  }

  const plates = ["#f0d8bc", "#e4c39a", "#d7a56e", "#c98452", "#c46238", "#b85632", "#e8cba8", "#a85a36"];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const poly = [verts[row][col], verts[row][col + 1], verts[row + 1][col + 1], verts[row + 1][col]];
      ctx.beginPath();
      ctx.moveTo(poly[0].x, poly[0].y);
      for (const point of poly.slice(1)) ctx.lineTo(point.x, point.y);
      ctx.closePath();
      ctx.globalAlpha = 0.72;
      ctx.fillStyle = plates[Math.floor(rand() * plates.length)];
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  const cracks: { points: Point[]; width: number }[] = [];
  for (let row = 0; row <= rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const boundary = row === 0 || row === rows;
      if (!boundary && rand() < 0.22) continue;
      cracks.push({
        points: wobble(rand, verts[row][col], verts[row][col + 1]),
        width: 6 + rand() * 9,
      });
    }
  }
  for (let col = 0; col <= cols; col += 1) {
    for (let row = 0; row < rows; row += 1) {
      const boundary = col === 0 || col === cols;
      if (!boundary && rand() < 0.22) continue;
      cracks.push({
        points: wobble(rand, verts[row][col], verts[row + 1][col]),
        width: 6 + rand() * 9,
      });
    }
  }

  for (const crack of cracks) {
    stroke(ctx, crack.points, crack.width + 7, "rgba(42, 22, 14, 0.28)");
    stroke(ctx, crack.points, crack.width, "rgba(28, 14, 9, 0.94)");
    stroke(ctx, crack.points, Math.max(1.2, crack.width * 0.18), "rgba(92, 58, 36, 0.45)");
  }

  for (let n = 0; n < 22; n += 1) {
    let x = rand() * width;
    let y = rand() * height;
    let angle = rand() * Math.PI * 2;
    const points: Point[] = [{ x, y }];
    const segments = 3 + Math.floor(rand() * 6);
    for (let s = 0; s < segments; s += 1) {
      angle += (rand() - 0.5) * 1.1;
      x += Math.cos(angle) * (16 + rand() * 36);
      y += Math.sin(angle) * (10 + rand() * 24);
      points.push({ x, y });
    }
    stroke(ctx, points, 0.8 + rand() * 1.4, "rgba(48, 24, 14, 0.55)");
  }

  const image = ctx.getImageData(0, 0, width, height);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    const n = (rand() - 0.5) * 22;
    data[i] = Math.max(0, Math.min(255, data[i] + n));
    data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n * 0.8));
    data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n * 0.42));
  }
  ctx.putImageData(image, 0, 0);

  const webp = canvas.toDataURL("image/webp", 0.92);
  if (webp.startsWith("data:image/webp")) return webp;
  return canvas.toDataURL("image/jpeg", 0.92);
}
