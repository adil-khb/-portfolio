// Artwork coordinates are in the original 808 × 632 illustrations.
// Prepare transparent details once, then composite them over a clean still.
const tau = Math.PI * 2;
const { sin, cos } = Math;
function surface(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  return canvas.getContext("2d");
}
function cut(base, x, y, w, h, match, fillX) {
  const layer = surface(w, h);
  const pixels = base.getImageData(x, y, w, h);
  const copy = base.getImageData(x, y, w, h);
  const sky = base.getImageData(fillX, y, 1, h).data;
  for (let i = 0; i < pixels.data.length; i += 4) {
    const [r, g, b] = pixels.data.subarray(i, i + 3);
    const row = Math.floor(i / (4 * w)) * 4;
    // Refill the entire isolated patch, including its antialiased outline.
    copy.data.set(sky.subarray(row, row + 4), i);
    if (!match(r, g, b, sky[row])) pixels.data[i + 3] = 0;
  }
  base.putImageData(copy, x, y);
  layer.putImageData(pixels, 0, 0);
  return layer.canvas;
}

function honey(base) {
  const cloud = cut(base, 344, 136, 236, 67, (r, g, b) => b > 225, 339);
  const bee = cut(
    base,
    87,
    172,
    18,
    19,
    (r, g, b) => b < 159 || g < 218 || b > 225,
    112,
  );
  return (ctx, t) => {
    const a = t * tau;
    ctx.drawImage(cloud, 344 + 56 * sin(a), 136 + 2 * sin(2 * a));
    // A foraging flight with a low return arc toward the hive.
    const x = 96 + 82 * (1 - cos(a + 0.42)),
      y = 182 + 36 * (1 - cos(a + 0.42)) + 16 * sin(3 * a);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(-Math.tanh(16 * sin(a + 0.42)), 1);
    ctx.drawImage(bee, -9, -10);
    ctx.fillStyle = "rgba(255,255,255,.85)";
    ctx.beginPath();
    ctx.ellipse(2, -4, 4, 1.5 + 1.2 * sin(81 * a), 0.5, 0, tau);
    ctx.fill();
    ctx.restore();
    for (let i = 0; i < 42; i++) {
      const u = (t + i * 0.618034) % 1;
      ctx.globalAlpha = sin(Math.PI * u) ** 2 * 0.86;
      ctx.fillStyle = i % 3 ? "#fff7b3" : "#ffcf48";
      ctx.beginPath();
      ctx.arc(
        ((i * 149) % 808) + 44 * sin(a + i),
        575 - 320 * u + 20 * cos(2 * a + i),
        1 + (i % 4) * 0.55,
        0,
        tau,
      );
      ctx.fill();
    }
    // A few dry leaves lifted from the canopy.
    for (let i = 0; i < 6; i++) {
      const u = (t + i / 6) % 1;
      ctx.save();
      ctx.globalAlpha = sin(Math.PI * u) ** 2;
      ctx.translate(42 + 37 * i + 105 * u + 28 * sin(2 * a + i), 116 + 289 * u);
      ctx.rotate(i + 3 * a);
      ctx.scale(1, 0.64 + 0.34 * cos(5 * a + i));
      ctx.fillStyle = i % 2 ? "#b77338" : "#e5a144";
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.quadraticCurveTo(1, -7, 8, 0);
      ctx.quadraticCurveTo(1, 6, -8, 0);
      ctx.fill();
      ctx.restore();
    }
  };
}
function delta(base) {
  const trails = [
    [5, 71, 36, 39],
    [200, 110, 48, 52],
    [369, 90, 36, 40],
  ].map(([x, y, w, h]) =>
    cut(base, x, y, w, h, (r, g, b, sky) => r > sky + 16, x - 2),
  );
  const stars = [
    [7, 60],
    [121, 86],
    [167, 123],
    [179, 87],
    [203, 79],
    [279, 22],
    [318, 26],
    [346, 101],
    [436, 66],
    [491, 75],
    [558, 22],
    [690, 23],
    [776, 25],
    [232, 233],
    [399, 150],
    [568, 228],
    [250, 271],
  ];
  return (ctx, t) => {
    for (const [i, [x, y]] of stars.entries()) {
      ctx.globalAlpha = 0.4 + 0.4 * sin(t * tau * (3 + (i % 4)) + i);
      ctx.fillStyle = "#d9fff9";
      ctx.beginPath();
      ctx.arc(x, y, 2.4, 0, tau);
      ctx.fill();
    }
    for (let i = 0; i < 7; i++) {
      const u = (t + i / 7) % 1;
      if (u > 0.115) continue;
      const v = u / 0.115;
      ctx.globalAlpha = sin(Math.PI * v) ** 1.4;
      ctx.drawImage(
        trails[i % 3],
        145 + ((i * 293) % 660) - 186 * v,
        8 + ((i * 23) % 67) + 199 * v,
      );
    }
    // Cool mist follows the valley between the two ridgelines.
    ctx.globalAlpha = 0.16 + 0.08 * sin(t * tau);
    ctx.translate(360 + 140 * sin(t * tau), 381);
    ctx.scale(5, 1);
    const mist = ctx.createRadialGradient(0, 0, 0, 0, 0, 69);
    mist.addColorStop(0, "#affff1");
    mist.addColorStop(1, "rgba(175,255,241,0)");
    ctx.fillStyle = mist;
    ctx.fillRect(-70, -70, 140, 140);
  };
}
function fuyu(base) {
  const petals = [
    [402, 297, 22, 22],
    [553, 275, 20, 26],
    [625, 365, 23, 18],
    [489, 300, 17, 23],
  ].map(([x, y, w, h]) => cut(base, x, y, w, h, (r, g, b) => r - g > 9, 680));
  return (ctx, t) => {
    for (let i = 0; i < 28; i++) {
      const u = (t * (1 + (i % 2)) + i * 0.618034) % 1;
      const phase = u * tau + i;
      const depth = 0.48 + (i % 7) * 0.13;
      ctx.save();
      ctx.translate(
        83 + ((i * 137) % 585) + 156 * u + 42 * sin(phase * 2),
        -25 + 688 * u + 11 * cos(3 * phase),
      );
      ctx.rotate(0.9 * sin(phase * 3) + phase);
      ctx.scale(depth, depth * cos(phase * 4));
      ctx.globalAlpha = 0.9 * Math.min(1, u * 9, (1 - u) * 9);
      ctx.drawImage(petals[i % 4], -10, -10);
      ctx.restore();
    }
  };
}
export function prepare(image, scene) {
  const base = surface(808, 632);
  base.drawImage(image, 0, 0);
  const paint = { Honey: honey, Delta: delta, Fuyu: fuyu }[scene](base);
  return (ctx, seconds) => {
    ctx.drawImage(base.canvas, 0, 0);
    ctx.save();
    paint(ctx, (seconds % 14) / 14);
    ctx.restore();
  };
}
