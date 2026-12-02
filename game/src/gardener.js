import { box, ellipse, line, polygon, flower } from './draw.js';

export function drawCan(ctx, x, y, pouring = false) {
  ctx.save();
  ctx.translate(x, y);
  if (pouring) ctx.rotate(.36);
  ellipse(ctx, -12, -3, 9, 9, '#267573', -.15, '#174d52');
  ellipse(ctx, -12, -3, 5, 5, '#abcb92');
  line(ctx, [[12, 4], [23, -4], [29, -12]], '#226665', 8);
  line(ctx, [[12, 4], [23, -4], [29, -12]], '#5dd0ca', 5);
  ellipse(ctx, 30, -13, 4.5, 6, '#b0f1dc', -.65, '#236a69');
  box(ctx, -12, -13, 28, 25, 6, '#49aeb0', '#245f63');
  ellipse(ctx, 2, -12, 10, 2.9, '#265d63');
  line(ctx, [[-7, -7], [-7, 5], [-3, 7]], '#97e4cd', 2);
  ctx.restore();
}

export function drawGardener(ctx, x, y, time, pouring) {
  const bob = Math.sin(time / 390) * 1.2;
  ellipse(ctx, x + 7, y + 4, 35, 10, '#48674760');
  ctx.save();
  ctx.translate(x, y + bob);
  box(ctx, -17, -23, 14, 23, 5, '#295b60');
  box(ctx, 4, -23, 14, 23, 5, '#326d72');
  box(ctx, -20, -7, 20, 10, 4, '#544956');
  box(ctx, 3, -7, 24, 10, 4, '#544956');
  line(ctx, [[-15, -45], [-22, -27], [-21, -22]], '#ce765c', 10);
  box(ctx, -19, -53, 37, 34, 10, '#e6906b', '#8c5f53');
  polygon(ctx, [[-12, -52], [-7, -52], [-5, -41], [8, -41], [11, -52], [15, -51], [17, -23], [-15, -23]],
    '#3b8081');
  box(ctx, -6, -36, 15, 11, 3, '#5fa5a1');
  ellipse(ctx, -15, -69, 7, 15, '#6d4745', -.24);
  ellipse(ctx, 1, -68, 18, 19, '#efa878', .04, '#9e6558');
  ellipse(ctx, -16, -65, 3, 4, '#efac80');
  ellipse(ctx, 9, -68, 1.7, 2.4, '#483641');
  ellipse(ctx, 18, -65, 2.7, 2.4, '#e48a66');
  ellipse(ctx, 4, -63, 4, 2, '#ed8c72');
  line(ctx, [[9, -59], [13, -60]], '#a75b56', 1.3);
  ellipse(ctx, 0, -82, 29, 7, '#a87643', -.07);
  box(ctx, -16, -100, 33, 22, 9, '#f0c472', '#b2804d');
  box(ctx, -16, -86, 33, 6, 2, '#b66a66');
  ellipse(ctx, 0, -85, 29, 5, '#edbd6a', -.06);
  flower(ctx, -13, -86, 5, '#f5e2a4', '#d88769', 5);
  line(ctx, [[15, -45], [27, -30], [38, -31]], '#df8969', 9);
  drawCan(ctx, 51, -22, pouring);
  ellipse(ctx, 36, -31, 6, 5, '#f3b383');
  ctx.restore();
}
