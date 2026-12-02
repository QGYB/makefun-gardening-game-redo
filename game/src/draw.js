export function ellipse(ctx, x, y, rx, ry, fill, angle = 0, stroke) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

export function box(ctx, x, y, w, h, radius, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

export function polygon(ctx, points, fill) {
  ctx.beginPath();
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, points, color, width = 2) {
  ctx.beginPath();
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

export function label(ctx, text, x, y, size, color, align = 'center') {
  ctx.font = `700 ${size}px system-ui`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

export function leaf(ctx, x, y, length, width, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * .35, -width, length, 0);
  ctx.quadraticCurveTo(length * .52, width, 0, 0);
  ctx.fillStyle = color;
  ctx.fill();
  line(ctx, [[2, 0], [length * .75, 0]], '#eafaa343', 1);
  ctx.restore();
}

export function flower(ctx, x, y, radius, petal, center, count = 6) {
  for (let i = 0; i < count; i++) {
    const angle = i * Math.PI * 2 / count;
    ellipse(ctx, x + Math.cos(angle) * radius * .69, y + Math.sin(angle) * radius * .69,
      radius * .52, radius * .31, petal, angle);
  }
  ellipse(ctx, x, y, radius * .42, radius * .42, center);
}
